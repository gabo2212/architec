# Livrable 4 — Vérification

Date d’exécution : 29 novembre 2026. Commande : npm test, qui lance Vitest (vitest run). Répertoire : racine du projet. Code de sortie : 0.

Les tests décrivent une entrée, une action et un résultat. Ils n’assertent pas la forme interne des classes au-delà de l’état observable et du code d’erreur. Le domaine est testé sans HTTP. Les cas d’utilisation sont testés avec les vrais adaptateurs en mémoire, réinitialisés avant chaque cas.

## Correspondance avec les cas exigés

| Cas exigé                            | Test                                                       | Fichier                              |
| ------------------------------------ | ---------------------------------------------------------- | ------------------------------------ |
| Création valide                      | valid create                                               | tests/application/use-cases.test.ts  |
| Création invalide (titre vide)       | invalid create                                             | tests/application/use-cases.test.ts  |
| Création invalide (titre blanc)      | rejects empty title                                        | tests/domain/service-request.test.ts |
| Transition interdite                 | forbidden transition via change status                     | tests/application/use-cases.test.ts  |
| IN_PROGRESS sans affectation         | requires assign before IN_PROGRESS                         | tests/domain/service-request.test.ts |
| CLOSED sans RESOLVED                 | requires RESOLVED before CLOSED                            | tests/domain/service-request.test.ts |
| Fermeture par un non-superviseur     | supervisor only close                                      | tests/application/use-cases.test.ts  |
| Lecture d’une demande inexistante    | read not found                                             | tests/application/use-cases.test.ts  |
| Répétition de la même commande       | idempotent replay                                          | tests/application/use-cases.test.ts  |
| Échec de l’adaptateur de persistance | persistence failure                                        | tests/application/use-cases.test.ts  |
| Erreur d’interface, 503              | maps persistence to 503 for dependency unavailable display | tests/ui/error-mapping.test.ts       |
| Erreur d’interface, 403              | maps forbidden to 403                                      | tests/ui/error-mapping.test.ts       |

## Cas supplémentaires déjà couverts

| Règle                                | Test                                     | Fichier                              |
| ------------------------------------ | ---------------------------------------- | ------------------------------------ |
| Création : état initial NEW          | creates valid request                    | tests/domain/service-request.test.ts |
| Affectation puis IN_PROGRESS accepté | forbids NEW to IN_PROGRESS transition    | tests/domain/service-request.test.ts |
| CLOSED non modifiable                | forbids agent edits when CLOSED          | tests/domain/service-request.test.ts |
| Note ajoutée sur un dossier ouvert   | adds internal note when open             | tests/domain/service-request.test.ts |
| Lecture CLOSED réservée à Cole       | only a supervisor can open a sealed file | tests/application/use-cases.test.ts  |
| Notes masquées pour l’employé        | hides internal notes from employee       | tests/application/use-cases.test.ts  |

Le test de domaine dont le nom contient « forbids NEW to IN_PROGRESS » vérifie en réalité le chemin autorisé : après assign, le passage à IN_PROGRESS réussit. Le refus NEW vers IN_PROGRESS est porté par « forbidden transition via change status », qui attend INVALID_TRANSITION.

Le rejeu couvert par « idempotent replay » est le cas même clé et même empreinte. Le conflit même clé et empreinte différente est implémenté dans change-request-status.ts. Il n’a pas de test dédié. Le contrat du livrable 2 le décrit. Une évolution de cette règle ajouterait un cas dans tests/application/use-cases.test.ts.

## Affichage de l’erreur

Le test d’interface vérifie le mapping, pas un rendu de navigateur. statusForError("PERSISTENCE") vaut 503 et statusForError("FORBIDDEN") vaut 403, dans src/infrastructure/http/map-result-to-response.ts. L’écran du bureau, app/desk/page.tsx, traite une réponse 503 de la liste comme un dépôt indisponible et retire les cartes. La fiche, app/requests/[id]/request-detail-client.tsx, affiche un message explicite lorsqu’un changement d’état reçoit 503, et ne met pas à jour le dossier affiché.

## Sortie de npm test

```text
RUN  v2.1.9

 ✓ tests/ui/error-mapping.test.ts (2 tests)
 ✓ tests/domain/service-request.test.ts (7 tests)
 ✓ tests/application/use-cases.test.ts (9 tests)

 Test Files  3 passed (3)
      Tests  18 passed (18)
   Duration  624ms
   Start at  11:04:40
```

Bilan : 3 fichiers, 18 tests, tous passants. L’exécution affiche aussi un avertissement de Vite sur l’API CommonJS de Node. Ce n’est pas un échec de test.
