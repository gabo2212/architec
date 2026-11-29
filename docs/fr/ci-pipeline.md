# Livrable 7 — Pipeline CI

## Fichier

`.github/workflows/ci.yml`

## Déclencheurs

- Push sur `main` / `master`
- Pull request vers `main` / `master`

## Étapes (ordre)

1. `npm ci` — installation reproductible
2. `npm run format:check` — Prettier
3. `npm run lint` — ESLint (Next)
4. `npm test` — Vitest (domaine + cas d’utilisation + mapping erreurs UI)
5. `npm run build` — compilation Next.js

Une étape en échec **fait échouer** le job.

## Exécution locale

```bash
npm ci
npm run format:check
npm run lint
npm test
npm run build
```

## Git vs CI

- **Git** : historique des versions, branches, revues.
- **CI** : exécute les contrôles automatiques sur chaque push/PR ; empêche d’intégrer un commit qui casse tests, lint ou build.
