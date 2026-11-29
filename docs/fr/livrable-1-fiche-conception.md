# Livrable 1 — Fiche de conception

Module Demandes de service. Portail de demandes, bureau d’intake présenté sous le thème Odyssey 9 / Jupiter 2011. Date : 29 novembre 2026. Cadre : TP Architecture et gouvernance.

Le comportement décrit est celui du code. L’interface raconte un corpus fictionnel. Ce corpus n’est pas une règle métier. L’annexe annexe-sources-fiction.md borne ce que l’écran peut affirmer.

## 1. Contexte et utilisateurs

Les employés envoient des demandes : accès, matériel, incident, question générale, écart entre deux versions d’archive. Le suivi par courriel ne conserve ni l’état ni le responsable. Le module centralise la création, la consultation, la liste filtrée, l’affectation, le changement d’état et la note interne.

En développement, l’acteur arrive par les en-têtes x-actor-id et x-actor-role. Le nom d’affichage x-actor-name est optionnel. Trois identifiants sont catalogués dans actor-from-headers.ts. Pour ces identifiants, le rôle du catalogue l’emporte sur l’en-tête de rôle. Sans acteur identifiable, l’API répond 401.

| Rôle       | Personne à l’écran | Identifiant  | Capacités                                                                                                                             |
| ---------- | ------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| EMPLOYEE   | Reeves, commis     | employee-1   | Crée. Liste et lit ses demandes non closes. Notes masquées. Ni affectation, ni changement d’état, ni lecture d’un dossier clos.       |
| AGENT      | Hale, analyste     | agent-17     | Liste et lit les demandes non closes. Affecte. Avance jusqu’à RESOLVED. Ajoute une note. Ne clôture pas. N’ouvre pas un dossier clos. |
| SUPERVISOR | Cole, superviseur  | supervisor-3 | Mêmes droits que l’agent, plus la transition vers CLOSED et la lecture d’une demande close.                                           |

## 2. Cas d’utilisation

- CreateServiceRequest — POST /api/requests.
- GetServiceRequest — GET /api/requests/{id}.
- ListServiceRequests — GET /api/requests, filtres status et category. Un employé est forcé sur ses propres demandes.
- AssignServiceRequest — PATCH /api/requests/{id}/assign.
- ChangeRequestStatus — PATCH /api/requests/{id}/status.
- AddInternalNote — POST /api/requests/{id}/notes.
- Refus d’une action non autorisée, dans le cas d’utilisation, avant toute mutation.
- Réponse 503 si le dépôt est indisponible, sans écriture.

## 3. Invariants métier

- Le titre et la description ne sont pas vides après suppression des espaces.
- États autorisés : NEW, ASSIGNED, IN_PROGRESS, RESOLVED, CLOSED.
- Transitions : NEW vers ASSIGNED ; ASSIGNED vers IN_PROGRESS ; IN_PROGRESS vers RESOLVED ; RESOLVED vers CLOSED. Le même état est accepté. Tout autre saut est INVALID_TRANSITION, HTTP 409.
- Garde 1 : IN_PROGRESS exige assignedAgentId. L’affectation pose l’agent et, depuis NEW, passe à ASSIGNED.
- Garde 2 : seul SUPERVISOR peut passer à CLOSED, et seulement depuis RESOLVED.
- CLOSED est terminal. Plus aucune modification, y compris par le superviseur. Le domaine répond FORBIDDEN.
- Seul SUPERVISOR peut lire une demande CLOSED (canRead). Les autres reçoivent 403. La liste peut encore montrer la carte scellée.
- Un EMPLOYEE ne liste que ses demandes : le cas d’utilisation impose requesterId, l’écran ne suffit pas.
- Les notes internes sont masquées à l’employé : null à la lecture unitaire, tableau vide dans la liste.
- La même commande ChangeRequestStatus, même clé et même empreinte, ne produit pas un second changement.
- Les demandes et les notes appartiennent au module Demandes.

## 4. Propriétaire des données

Le domaine, dans src/domain, possède l’agrégat ServiceRequest et les InternalNote : structure, transitions, conditions de modification. Aucun autre module n’écrit le stockage. L’interface passe par le contrat HTTP public. La persistance est un adaptateur derrière le port RequestRepository. Le domaine n’importe ni Next.js, ni React, ni un client SQL.

## 5. Diagramme de frontières

![Frontières du module Demandes](diagrammes/frontieres.png)

_Figure 1. Frontières du module Demandes. La machine d’états est au livrable 2. La séquence est au livrable 6._

Le propriétaire est le domaine. Le contrat public est l’ensemble des handlers app/api/requests. L’adaptateur de persistance est InMemoryRequestRepository. L’autorisation est appliquée dans le cas d’utilisation, qui appelle AuthorizationService.can avant la mutation ou la lecture sensible. La frontière de transaction est logique, pas SQL : charger (getById), appliquer les règles du domaine, enregistrer (save). La clé d’idempotence n’est écrite qu’après un save réussi. Si get ou save échoue, le Map n’est pas modifié, la clé n’est pas posée, et l’API répond 503 avec le code PERSISTENCE.

## 6. Ports et adaptateurs

| Port                 | Besoin                              | Adaptateur v1                  |
| -------------------- | ----------------------------------- | ------------------------------ |
| RequestRepository    | getById, save, list, setUnavailable | InMemoryRequestRepository      |
| AuthorizationService | can(acteur, action, ressource)      | StaticRoleAuthorizationAdapter |
| IdempotencyStore     | get et put par clé                  | InMemoryIdempotencyStore       |

L’adaptateur entrant est le groupe de handlers app/api. Il traduit HTTP en appel de cas d’utilisation et le Result en code HTTP. Il ne décide pas des transitions. La composition est explicite dans src/infrastructure/composition.ts (getApplicationDeps). Une instance est conservée sur globalThis pour la durée du processus. Les tests passent par resetApplicationDepsForTests. Les dépendances pointent vers le cœur : les cas d’utilisation et les adaptateurs connaissent les ports. Le domaine ne connaît pas les adaptateurs.

## 7. Aperçu de deux contrats

CreateServiceRequest, POST /api/requests. Champs obligatoires : title et description. category est optionnelle, défaut GENERAL_INQUIRY. Succès : 200, état NEW, identifiant produit par le serveur. Erreurs prévues : 400 (JSON, catégorie, titre ou description), 401 (acteur absent), 403 (autorisation), 503 (dépôt). La création n’est pas idempotente : deux POST créent deux demandes.

ChangeRequestStatus, PATCH /api/requests/{id}/status. Champs obligatoires : new_status et idempotency_key. L’identifiant est dans l’URL. L’acteur est dans les en-têtes. Le champ actor_id de l’exemple du sujet n’est pas lu. Succès : 200. Même clé et même empreinte requestId|newStatus|actorId : 200, résultat déjà stocké, sans second save. Même clé et empreinte différente : 409 CONFLICT. Introuvable : 404. Transition illégale : 409. Clôture par un non-superviseur : 403. Dépôt indisponible lors du premier passage : 503. Une commande refusée n’enregistre pas la clé.

GET /api/requests/{id} sur une demande CLOSED retourne 403 pour EMPLOYEE et pour AGENT, et 200 pour SUPERVISOR. Le détail JSON est dans le livrable 2.

## 8. Stratégie d’autorisation

L’écran masque des actions : Reeves ne voit pas la prise d’un dossier, seul Cole voit le scellement, et un dossier clos n’offre un lien d’ouverture qu’à Cole. La protection est l’appel à AuthorizationService.can, dans chaque cas d’utilisation, avant de modifier ou de rendre la ressource.

| Action                    | Employé      | Agent         | Superviseur   |
| ------------------------- | ------------ | ------------- | ------------- |
| CREATE_REQUEST            | oui          | oui           | oui           |
| LIST_REQUESTS             | ses demandes | toute la file | toute la file |
| READ_REQUEST ouvert       | les siennes  | oui           | oui           |
| READ_REQUEST CLOSED       | non          | non           | oui           |
| ASSIGN_REQUEST            | non          | oui           | oui           |
| CHANGE_STATUS hors CLOSED | non          | oui           | oui           |
| CLOSE_REQUEST             | non          | non           | oui           |
| ADD_INTERNAL_NOTE         | non          | oui           | oui           |

La garde de rôle sur CLOSED s’exécute avant la garde de transition. Un agent qui envoie CLOSED reçoit 403, même si le saut d’état serait aussi illégal. Un superviseur qui saute un état, par exemple IN_PROGRESS vers CLOSED, reçoit 409. Une demande déjà close refuse ensuite toute modification par FORBIDDEN, y compris pour Cole.

## 9. Reprise et gestion des doublons

Doublons. ChangeRequestStatus calcule l’empreinte requestId|newStatus|actorId et l’enregistre, avec le snapshot réussi, dans InMemoryIdempotencyStore, indexé par idempotency_key. Même clé et même empreinte : le snapshot est renvoyé, le dépôt n’est pas réécrit. Ce rejeu a lieu avant la lecture du dépôt : il répond encore 200 si le dépôt est coupé ensuite. Même clé et autre empreinte : CONFLICT. La clé n’est écrite qu’après un save réussi. Un échec 403, 404, 409 ou 503 ne consomme pas la clé.

Reprise. InMemoryRequestRepository.setUnavailable(true) fait échouer get, save et list avec l’erreur PERSISTENCE. Le cas d’utilisation la propage. L’API répond 503. Rien n’est écrit. Le client peut renvoyer la même commande quand le dépôt revient. Il n’y a pas de file d’attente ni de compensation : l’appel est synchrone et abandonné. La bascule de démonstration est POST /api/dev/persistence, corps { "unavailable": true }.

Limite assumée : le dépôt et le store vivent dans la mémoire du processus. Un redémarrage perd les demandes et les clés. L’ADR-001 compare ce choix à une contrainte unique SQL.

## 10. Risques architecturaux

| Risque                     | Effet                                                   | Décision à faire approuver                                                                                            |
| -------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Mémoire volatile           | Perte au redémarrage                                    | Garder le port. Remplacer l’adaptateur par SQL sans réécrire le domaine.                                              |
| Idempotence non atomique   | Un arrêt entre save et put peut réappliquer la commande | En SQL, une transaction unique couvre la ligne de clé et la mise à jour.                                              |
| Store mono-processus       | Deux instances ne partagent pas les clés                | Même contrainte unique, visible de tous les processus.                                                                |
| Acteur par en-têtes        | Un client peut annoncer un rôle                         | Accepté pour le TP. Cible : session signée devant le même port. Les trois identifiants catalogués imposent leur rôle. |
| Champ JSON inconnu ignoré  | Le client peut croire qu’il a été enregistré            | Le rejet, s’il est exigé, se fait dans le handler HTTP, pas dans le domaine.                                          |
| Route /api/dev/persistence | Coupe le dépôt sans authentification                    | Réservée au développement. À retirer avant un déploiement.                                                            |
| Corpus affiché par l’UI    | Une version du récit pourrait passer pour une règle     | L’annexe borne l’écran. Le domaine ignore ce corpus.                                                                  |
