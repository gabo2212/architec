# Livrable 1 — Fiche de conception

**Projet :** Portail de demandes de service — bureau d’intake « Jupiter 2011 »  
**Contexte pédagogique :** TP Architecture et gouvernance (domaine imposé : demandes de service).  
**Présentation métier :** Bureau qui enregistre, affecte et clôt des demandes sur un corpus fictionnel dont les versions se contredisent. Le corpus n’est pas une mission réelle. L’annexe [`annexe-sources-fiction.md`](annexe-sources-fiction.md) fixe ce que l’interface a le droit d’affirmer.

## 1. Contexte et utilisateurs

Les demandes (accès à un enregistrement, conflit entre deux versions, attribution d’un appel, matériel, étiquette de la créature) étaient suivies par courriel. Le module les centralise. L’interface peut raconter le corpus. Elle ne choisit pas une version gagnante : une demande de type conflit reste ouverte tant qu’un agent ne l’a pas traitée selon le workflow imposé.

| Rôle        | Dans l’interface | Capacités                                        |
| ----------- | ---------------- | ------------------------------------------------ |
| Employé     | Commis Reeves    | Créer, lire ses demandes, pas les notes internes |
| Agent       | Analyste Hale    | Lister, affecter, faire avancer, noter           |
| Superviseur | Superviseur Cole | Idem agent, seul rôle qui peut fermer            |

## 2. Cas d’utilisation

1. Créer une demande
2. Consulter une demande par identifiant
3. Lister avec filtres (statut, catégorie ; employé limité à ses demandes)
4. Affecter à un agent
5. Changer l’état (workflow imposé)
6. Ajouter une note interne (agents/superviseurs)
7. Refuser une action non autorisée (côté application)
8. Répondre proprement si la persistance est indisponible (503)

## 3. Invariants métier

- Titre et description non vides
- `CLOSED` : plus de modification agent
- Fermeture : superviseur seulement
- `IN_PROGRESS` : après affectation
- `CLOSED` : après `RESOLVED`
- Notes internes : masquées pour employé à la lecture
- Commande dupliquée (même clé d’idempotence) : pas de double effet
- Module **Demandes** = propriétaire des données demandes et notes

## 4. Propriétaire des données

Le module **Domaine Demandes** (`src/domain`, persistance via `RequestRepository`) détient l’agrégat `ServiceRequest` et les `InternalNote`. Aucun autre module n’écrit directement le stockage ; l’UI consomme l’API publique.

## 5. Diagramme de frontières

Voir `docs/fr/diagrammes/frontieres.mmd` (export PNG pour Word).

```
[UI Next.js] → [Route Handlers HTTP] → [Cas d’utilisation] → [Domaine]
                                                      ↓
                                            [Ports : Repository, Authz, Idempotency]
                                                      ↓
                                            [Adaptateurs in-memory, en-têtes rôles]
```

Autorisation : cas d’utilisation + `StaticRoleAuthorizationAdapter`.  
Transaction logique : load → règles domaine → save (échec save → 503, pas de changement persisté).  
Idempotence : `ChangeRequestStatus` + `InMemoryIdempotencyStore`.

## 6. Ports et adaptateurs

| Port                   | Adaptateur v1                    |
| ---------------------- | -------------------------------- |
| `RequestRepository`    | `InMemoryRequestRepository`      |
| `AuthorizationService` | `StaticRoleAuthorizationAdapter` |
| `IdempotencyStore`     | `InMemoryIdempotencyStore`       |
| Transport              | Handlers `app/api/**`            |

Composition : `src/infrastructure/composition.ts`.

## 7. Contrats (aperçu)

Détail Livrable 2 : `CreateServiceRequest`, `ChangeRequestStatus` (JSON + erreurs).

## 8. Stratégie d’autorisation

L’UI masque des actions selon le rôle ; **chaque** cas d’utilisation vérifie `AuthorizationService.can()`. Fermeture mappée sur l’action `CLOSE_REQUEST` (superviseur).

## 9. Reprise et doublons

- **Doublons :** clé `idempotency_key` sur changement d’état ; empreinte `requestId|newStatus|actorId` ; rejouer la même commande renvoie le résultat stocké.
- **Persistance indisponible :** adaptateur retourne erreur `PERSISTENCE` → API 503 ; UI affiche message explicite (démo via `POST /api/dev/persistence`).

## 10. Risques architecturaux

| Risque                                    | Mitigation                                                    |
| ----------------------------------------- | ------------------------------------------------------------- |
| Stockage in-memory (perte au redémarrage) | Port prêt pour SQL ; ADR                                      |
| Auth par en-têtes (dev)                   | Documenter remplacement OAuth/JWT                             |
| Assets personnalités publiques (UI)       | Usage pédagogique, images locales/remotes, disclaimer fiction |
| Idempotence volatile                      | ADR ; extension store durable                                 |
