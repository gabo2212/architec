# Livrable 5 — ADR-001 Idempotence des changements d’état

| Champ                        | Valeur                                                                              |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| Identifiant                  | ADR-001                                                                             |
| Titre                        | Idempotence des changements d’état                                                  |
| Statut                       | Accepté                                                                             |
| Date                         | 29 novembre 2026                                                                    |
| Responsable de l’approbation | Étudiant responsable du module Demandes. Validation pédagogique : enseignant du TP. |

## Contexte

Changer l’état d’une demande est une commande. Elle peut arriver deux fois : délai réseau, nouvel essai du client, double envoi. Le TP exige qu’une même commande ne produise pas deux changements métier. La création de demande n’est pas dans le périmètre de cette décision : le client ne fournit pas de clé, et deux POST créent deux identifiants.

Le module n’a pas de base SQL dans cette version. Il a un port de persistance remplaçable. La décision d’idempotence doit survivre au remplacement de l’adaptateur mémoire, et elle doit rester dans le cas d’utilisation, pas seulement dans un bouton.

## Décision

Le cas d’utilisation changeRequestStatus est le seul point d’idempotence. Il reçoit une idempotency_key. Il calcule l’empreinte requestId|newStatus|actorId. Il interroge le port IdempotencyStore avant de toucher au dépôt.

- Clé inconnue : charger la demande, autoriser, appliquer la transition, save, puis put de la clé, de l’empreinte et du snapshot.
- Clé connue et même empreinte : renvoyer le snapshot stocké. Pas de second save.
- Clé connue et empreinte différente : CONFLICT. L’état déjà enregistré ne change pas.
- Commande refusée ou save en échec : ne pas appeler put. La clé reste réutilisable.

L’adaptateur actuel est InMemoryIdempotencyStore, une Map dans le processus Node, composée dans src/infrastructure/composition.ts. Le handler PATCH /api/requests/{id}/status refuse une clé absente par un 400, avant le cas d’utilisation.

## Alternatives considérées

Contrainte unique SQL. Une table des clés porterait une contrainte d’unicité sur idempotency_key, et l’empreinte à côté du résultat. L’insertion de la clé et la mise à jour de la demande tiendraient dans une seule transaction. Une seconde livraison lirait la ligne : même empreinte, on renvoie le résultat ; empreinte différente, conflit. Cette option est la cible de production. Elle est écartée comme implémentation immédiate parce que le TP autorise un dépôt en mémoire et qu’aucune base n’est branchée. Elle reste possible sans réécrire le domaine : on remplace IdempotencyStore et, si l’atomicité l’exige, on regroupe save et put derrière un port transactionnel. Le cas d’utilisation garderait la même règle de comparaison d’empreinte.

En-tête HTTP seul, sans le cas d’utilisation. Écarté. Un intermédiaire pourrait oublier l’en-tête, et la règle métier ne serait plus testable sans le transport.

Aucune idempotence. Écarté. Une commande livrée deux fois avancerait l’état deux fois, ou échouerait de façon accidentelle sur la seconde transition. Ce n’est pas le contrat demandé.

Étendre l’idempotence à la création. Non retenu maintenant. Le contrat de création ne publie pas de clé. Le même port pourra servir plus tard si ce contrat change. Les autres commandes (affectation, note) ne sont pas idempotentes dans cette version.

## Conséquences positives

- Le rejeu est déterministe : même corps, même acteur, même clé, même réponse, sans second effet.
- La règle est dans le cas d’utilisation. Les tests « idempotent replay » l’exercent sans HTTP.
- Le domaine ignore les clés. Il continue de protéger les transitions.
- Le port isole le choix mémoire. Le passage à une contrainte unique SQL ne déplace pas la règle de comparaison.

## Conséquences négatives

- Le store mémoire est perdu au redémarrage du processus. Une commande rejouée après redémarrage est traitée comme nouvelle.
- Le store n’est pas partagé entre plusieurs processus. Deux instances accepteraient deux fois la même clé.
- save puis put ne sont pas atomiques. Un arrêt entre les deux peut laisser l’état écrit sans la clé. Une contrainte unique dans la même transaction SQL fermerait cette fenêtre. Ce n’est pas le cas de la Map.
- Le rejeu court-circuite le dépôt. Un succès déjà mémorisé répond 200 même si le dépôt est coupé ensuite. Le premier passage, lui, répond 503 et n’écrit pas la clé.
- Réutiliser une clé avec un autre new_status ou un autre acteur produit CONFLICT. Le client doit générer une nouvelle clé pour une nouvelle intention.
- Le bureau génère une clé neuve à chaque clic (horodatage dans la clé). Le double clic de l’écran n’est donc pas un rejeu. La démonstration du doublon se fait sur l’API, avec une clé stable.

## Statut et responsable

Statut : accepté pour la remise du TP. Responsable de la décision et de sa mise en œuvre : l’étudiant du module Demandes. L’enseignant du TP est le responsable de l’approbation pédagogique. Une révision future, si une base SQL est branchée, devra remplacer cet ADR ou en écrire un suivant qui adopte la contrainte unique et la transaction commune.
