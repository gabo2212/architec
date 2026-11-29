# ADR-001 — Idempotence des changements d’état

| Champ       | Valeur               |
| ----------- | -------------------- |
| Statut      | Accepté              |
| Responsable | Équipe TP / étudiant |
| Date        | 2026-11-29           |

## Contexte

Les changements d’état peuvent être réémis (réseau, double clic, relais HTTP). Le TP exige qu’une même commande reçue deux fois n’applique pas deux fois le changement métier.

## Décision

Stocker les résultats des commandes `ChangeRequestStatus` dans un port `IdempotencyStore` (implémentation in-memory `InMemoryIdempotencyStore`), indexé par `idempotency_key`. Chaque enregistrement contient une empreinte `requestId|newStatus|actorId` et le snapshot `ServiceRequest` après succès.

## Alternatives considérées

1. **Contrainte unique en base** sur `(idempotency_key)` — robuste en production, nécessite SQL.
2. **En-tête HTTP seul** sans domaine — rejeté : la règle doit vivre dans le cas d’utilisation.
3. **Absence d’idempotence** — rejeté (non conforme au TP).

## Conséquences positives

- Comportement déterministe pour la démo « commande reçue deux fois ».
- Frontière claire : le cas d’utilisation orchestre lecture/écriture du store.

## Conséquences négatives

- Store volatile (perdu au redémarrage du processus Node).
- Clé réutilisée avec payload différent → erreur `CONFLICT` (client doit générer une nouvelle clé).
