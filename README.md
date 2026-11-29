# Bureau d’intake Jupiter 2011

Portail de **demandes de service** (TP Architecture et gouvernance). L’interface, en anglais, traite un corpus fictionnel de novembre 2026 dont les versions se contredisent. La documentation d’architecture est en français dans [`docs/fr/`](docs/fr/). Les sources du corpus sont dans [`docs/fr/annexe-sources-fiction.md`](docs/fr/annexe-sources-fiction.md).

Ce n’est pas une mission NASA. Le seul lancement vers Jupiter en août 2011 est la sonde automatique Juno.

## Exécution locale

```bash
npm ci
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Changer de rôle via le sélecteur en-tête (`EMPLOYEE`, `AGENT`, `SUPERVISOR`).

## Vérifications (alignées CI)

```bash
npm run format:check
npm run lint
npm test
npm run build
```

## Structure hexagonale

- `src/domain` — règles métier (sans Next/SQL/React)
- `src/application` — cas d’utilisation et ports
- `src/infrastructure` — adaptateurs et composition
- `app/` — UI + API (adaptateur HTTP)

## Livrables

| Document           | Chemin                                      |
| ------------------ | ------------------------------------------- |
| Fiche conception   | `docs/fr/livrable-1-fiche-conception.md`    |
| Contrats           | `docs/fr/livrable-2-contrats.md`            |
| ADR idempotence    | `docs/fr/livrable-5-adr-001-idempotence.md` |
| Pipeline CI        | `docs/fr/ci-pipeline.md`                    |
| Diagrammes Mermaid | `docs/fr/diagrammes/`                       |

## Images équipage

Placer des JPEG dans `public/crew/` (`ishowspeed.jpg`, `caseoh.jpg`, etc.) ou laisser le repli `unavatar.io` configuré dans `components/CrewImage.tsx`.
