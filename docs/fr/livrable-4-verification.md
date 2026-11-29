# Livrable 4 — Vérification

Exécution : `npm test` (Vitest).

| Scénario TP                       | Fichier de test                                             |
| --------------------------------- | ----------------------------------------------------------- |
| Création valide                   | `tests/application/use-cases.test.ts`                       |
| Création invalide                 | idem                                                        |
| Transition interdite              | idem                                                        |
| Fermeture non autorisée           | idem                                                        |
| Lecture inexistante               | idem                                                        |
| Répétition commande (idempotence) | idem                                                        |
| Échec adaptateur persistance      | idem                                                        |
| Erreur UI (503)                   | `tests/ui/error-mapping.test.ts` + affichage page d’accueil |

Tests domaine : `tests/domain/service-request.test.ts` (invariants, `CLOSED`, affectation).
