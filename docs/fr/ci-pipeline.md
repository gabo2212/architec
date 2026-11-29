# Livrable 7 — Versionnement et pipeline CI

Fichier : .github/workflows/ci.yml. Job : verify. Environnement : ubuntu-latest, Node.js 20, cache npm. Le déploiement vers une infrastructure réelle n’est pas dans ce workflow. Il pourrait, plus tard, publier l’artefact de npm run build une fois verify au vert. Cette étape n’est pas requise pour le TP et elle n’est pas configurée.

## Ce qui déclenche le pipeline

- Un push sur la branche main ou master.
- Une pull request dont la branche cible est main ou master.

Un push sur une autre branche, sans pull request vers main ou master, ne lance pas ce workflow.

## Contrôles et ordre

| Ordre | Étape            | Commande              | Rôle                                                   |
| ----- | ---------------- | --------------------- | ------------------------------------------------------ |
| 1     | Checkout         | actions/checkout@v4   | Récupère le commit                                     |
| 2     | Node.js          | actions/setup-node@v4 | Node 20 et cache npm                                   |
| 3     | Dépendances      | npm ci                | Installation reproductible depuis le lockfile          |
| 4     | Format           | npm run format:check  | Prettier                                               |
| 5     | Analyse statique | npm run lint          | ESLint, configuration Next.js                          |
| 6     | Tests            | npm test              | Vitest : domaine, cas d’utilisation, mapping d’erreurs |
| 7     | Build            | npm run build         | Compilation Next.js                                    |

Aucune étape n’a continue-on-error. GitHub Actions arrête le job à la première étape en échec. Les suivantes ne masquent pas cet échec. Le job verify est alors rouge.

## Ce qui empêche d’intégrer une modification défectueuse

Le workflow lui-même fait échouer le contrôle verify. Il ne déclare pas de règle de protection de branche : ce réglage vit dans GitHub, pas dans le fichier YAML. Lorsque la branche exige que verify réussisse, une pull request rouge ne peut pas être fusionnée. Sans cette protection, le pipeline signale quand même la régression sur le commit et sur la pull request. Le signal d’échec est le job. Le blocage du bouton de fusion est la protection de branche qui s’appuie sur ce job.

## Git et service CI

Git conserve les versions : commits, branches, historique, revue des différences. Il accepte un commit qui ne compile pas, qui échoue aux tests ou qui n’est pas formaté. Le service CI exécute les contrôles définis dans le dépôt, sur les événements ci-dessus. Il ne remplace pas l’historique. Il dit si ce commit respecte le format, le lint, les tests et la compilation avant qu’on l’intègre à la branche principale.

## Les mêmes contrôles en local

```bash
npm ci
npm run format:check
npm run lint
npm test
npm run build
```

Preuve locale des tests, le 29 novembre 2026 : npm test, code de sortie 0, 3 fichiers, 18 tests passants (détail au livrable 4). Le fichier de workflow est la définition exécutée par GitHub. Ce document ne prétend pas qu’une exécution hébergée a déjà été consultée.

## Lien avec l’architecture

Les tests lancés par la CI couvrent les invariants du domaine et les cas d’utilisation, y compris l’autorisation de clôture, le rejeu idempotent, le dossier clos et l’échec du dépôt. Le build vérifie que l’adaptateur Next.js compile contre ce cœur. Une règle métier déplacée seulement dans un composant d’écran ne serait pas vue par tests/domain ni par tests/application : c’est une raison de garder ces tests dans le pipeline, dans cet ordre, avant le build.
