# Livrable 2 — Contrats d’intégration

Module Demandes de service. Date : 29 novembre 2026. Ces contrats décrivent le comportement observable de l’API. Les exemples reprennent les messages réels du code.

Deux formes de corps d’erreur coexistent. L’adaptateur HTTP, avant d’appeler un cas d’utilisation, répond avec une chaîne : { "error": "Unauthorized" }, { "error": "Invalid JSON" }, { "error": "Invalid category" }, { "error": "Invalid status" } ou { "error": "idempotency_key required" }. Le cas d’utilisation répond avec un objet : { "error": { "code": "...", "message": "..." } }. Les codes métier et les statuts HTTP sont : VALIDATION 400, FORBIDDEN 403, NOT_FOUND 404, INVALID_TRANSITION 409, CONFLICT 409, PERSISTENCE 503.

En-têtes d’acteur, sur chaque opération : x-actor-id et x-actor-role. Pour employee-1, agent-17 et supervisor-3, le rôle catalogué prime. Un identifiant inconnu n’est accepté que si x-actor-role vaut EMPLOYEE, AGENT ou SUPERVISOR.

## Machine d’états

![Machine d’états](diagrammes/machine-etats.png)

_Figure 1. NEW, ASSIGNED, IN_PROGRESS, RESOLVED, CLOSED, et les deux gardes._

Garde 1 : le passage à IN_PROGRESS exige assignedAgentId. Le chemin normal est PATCH /assign, qui renseigne l’agent et fait passer NEW à ASSIGNED. Un changeStatus vers IN_PROGRESS sans agent, ou un saut d’état, produit INVALID_TRANSITION. Garde 2 : new_status CLOSED exige le rôle SUPERVISOR. Le domaine n’accepte cette flèche que depuis RESOLVED. CLOSED ne se modifie plus.

## Opération 1 — CreateServiceRequest

Commande : POST /api/requests. Cas d’utilisation : createServiceRequest. Le serveur choisit l’identifiant, de la forme REQ- suivi de huit caractères hexadécimaux. Le demandeur est l’acteur. L’état initial est NEW. L’agent affecté est null. Les notes sont vides. createdAt et updatedAt sont l’instant du serveur, en ISO 8601.

Champs. title : obligatoire, non vide après trim. description : obligatoire, non vide après trim. category : optionnelle. Valeurs : KEY_CONTAINMENT, BLACK_BOX_ACCESS, ARCHIVE_DISCREPANCY, HARDWARE_VAULT, COMMS_INCIDENT, GENERAL_INQUIRY, LONE_SURVIVOR_REVIEW. Défaut : GENERAL_INQUIRY. Un champ supplémentaire est ignoré. Il n’est ni persisté ni rejeté. Il ne franchit pas le cas d’utilisation.

Validation d’interface, dans la route : JSON illisible ; catégorie hors énumération. Validation de domaine : titre ou description vide, code VALIDATION, message « Title and description cannot be empty ». Autorisation : CREATE_REQUEST. Les trois rôles peuvent créer. Un refus du port donnerait 403, message « Not allowed to create requests ». Ressource absente : sans objet, pas de 404. Répétition : la création n’a pas de clé d’idempotence. Deux corps identiques créent deux demandes. Dépôt indisponible : 503, code PERSISTENCE, message « Persistence adapter is unavailable ». Aucune demande n’est enregistrée.

Exemple de requête.

```json
{
  "title": "Accès salle d’archives",
  "description": "Badge manquant pour la transcription du support.",
  "category": "BLACK_BOX_ACCESS"
}
```

Exemple de réponse 200.

```json
{
  "id": "REQ-A1B2C3D4",
  "title": "Accès salle d’archives",
  "description": "Badge manquant pour la transcription du support.",
  "category": "BLACK_BOX_ACCESS",
  "requesterId": "employee-1",
  "status": "NEW",
  "assignedAgentId": null,
  "internalNotes": [],
  "createdAt": "2026-11-29T16:00:00.000Z",
  "updatedAt": "2026-11-29T16:00:00.000Z"
}
```

Titre vide, 400.

```json
{
  "error": {
    "code": "VALIDATION",
    "message": "Title and description cannot be empty"
  }
}
```

Acteur absent, 401 : { "error": "Unauthorized" }. Catégorie inconnue, 400 : { "error": "Invalid category" }. JSON illisible, 400 : { "error": "Invalid JSON" }.

## Opération 2 — ChangeRequestStatus

Commande : PATCH /api/requests/{id}/status. Cas d’utilisation : changeRequestStatus. L’exemple du sujet place request_id et actor_id dans le corps. L’implémentation lit l’identifiant dans l’URL et l’acteur dans les en-têtes. actor_id, s’il est envoyé, est ignoré.

Corps réel.

```json
{
  "new_status": "IN_PROGRESS",
  "idempotency_key": "change-REQ-1042-03"
}
```

Champs. new_status : obligatoire, l’une des cinq valeurs d’état. idempotency_key : obligatoire, chaîne non vide. L’empreinte stockée est requestId|newStatus|actorId. Elle ne contient pas l’horodatage. Un rejeu renvoie donc le snapshot du premier succès, y compris son updatedAt.

Réponses.

| Code | Situation                                                       | Corps                          |
| ---- | --------------------------------------------------------------- | ------------------------------ |
| 200  | Transition appliquée, ou rejeu de la même empreinte             | Agrégat ServiceRequest         |
| 400  | JSON illisible, état inconnu, clé absente                       | error chaîne                   |
| 401  | Acteur absent                                                   | error: Unauthorized            |
| 403  | Rôle refusé, ou dossier déjà clos                               | error.code FORBIDDEN           |
| 404  | Identifiant inconnu                                             | error.code NOT_FOUND           |
| 409  | Transition illégale, ou clé réutilisée avec une autre empreinte | INVALID_TRANSITION ou CONFLICT |
| 503  | Dépôt indisponible au premier passage                           | error.code PERSISTENCE         |

Autorisation. CLOSED sélectionne l’action CLOSE_REQUEST, réservée à SUPERVISOR. Les autres états cibles sélectionnent CHANGE_STATUS, réservée à AGENT et SUPERVISOR. Le message de refus est « Not allowed to change status ». Ensuite seulement, le domaine applique la table de transition et la garde d’affectation.

Ressource absente : 404, message « Request {id} not found ». Transition interdite, par exemple IN_PROGRESS vers CLOSED même pour Cole : 409, message « Cannot transition from IN_PROGRESS to CLOSED ». IN_PROGRESS sans agent : 409, message « Request must be assigned before IN_PROGRESS ». Dossier déjà CLOSED : si l’autorisation d’action passe, le domaine répond 403, message « A closed request cannot be modified by an agent ». Cette garde porte sur l’état, pas sur le rôle. Cole est refusé aussi.

Répétition. Le store est consulté avant le dépôt. Même clé et même empreinte : 200 et le résultat stocké, sans second save, sans nouvel appel d’autorisation. Même clé et empreinte différente, y compris un autre acteur : 409, message « Idempotency key already used with different payload ». L’état issu du premier succès reste en place. Une commande refusée n’écrit pas la clé : le client peut la réutiliser après correction, ou après le retour du dépôt. Le rejeu d’un succès déjà mémorisé ne relit pas le dépôt. Il reste 200 même si le dépôt est coupé ensuite. Le premier passage, lui, échoue en 503 et ne mémorise rien.

Exemple de réponse 200 après affectation, puis passage à IN_PROGRESS. Pour le reproduire sur les dossiers chargés au démarrage, utiliser REQ-1048, déjà ASSIGNED à agent-17. REQ-1042 est encore NEW : un PATCH direct vers IN_PROGRESS y répond 409.

```json
{
  "id": "REQ-A1B2C3D4",
  "title": "Accès salle d’archives",
  "description": "Badge manquant pour la transcription du support.",
  "category": "BLACK_BOX_ACCESS",
  "requesterId": "employee-1",
  "status": "IN_PROGRESS",
  "assignedAgentId": "agent-17",
  "internalNotes": [],
  "createdAt": "2026-11-29T16:00:00.000Z",
  "updatedAt": "2026-11-29T16:05:00.000Z"
}
```

Le second PATCH, même URL, même corps, même acteur, renvoie ce même JSON, avec le même updatedAt. Un troisième appel avec la même clé et new_status RESOLVED renvoie 409.

```json
{
  "error": {
    "code": "CONFLICT",
    "message": "Idempotency key already used with different payload"
  }
}
```

Hale envoie CLOSED sur une demande IN_PROGRESS, 403.

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Not allowed to change status"
  }
}
```

Dépôt coupé au premier passage, 503.

```json
{
  "error": {
    "code": "PERSISTENCE",
    "message": "Persistence adapter is unavailable"
  }
}
```

## Lecture d’une demande close

Commande : GET /api/requests/{id}. Ce n’est pas une troisième commande d’écriture. Elle fait partie du contrat de lecture, parce que CLOSED change qui peut ouvrir le dossier. La liste peut encore renvoyer la carte. L’ouverture unitaire est une autre décision.

Reeves ou Hale, demande CLOSED, 403.

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "Not allowed to read this request"
  }
}
```

Cole reçoit 200 et voit les notes. Une demande ouverte lue par son employé demandeur revient en 200 avec internalNotes à null. La liste, pour le même employé, renvoie internalNotes comme un tableau vide. Introuvable : 404. Dépôt indisponible : 503. Acteur absent : 401. Il n’y a pas de 409 sur cette lecture.

Les dossiers de démonstration déjà en mémoire suivent le même contrat. REQ-0991 est CLOSED et appartient à employee-1. REQ-1055 est IN_PROGRESS et porte une note : Hale la voit, Reeves reçoit null.
