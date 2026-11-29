# Livrable 2 — Contrats d’intégration

## Opération 1 — `CreateServiceRequest`

**Transport :** `POST /api/requests`  
**Authentification (dev) :** en-têtes `x-actor-id`, `x-actor-role`, `x-actor-name`

### Requête

| Champ         | Obligatoire | Description                               |
| ------------- | ----------- | ----------------------------------------- |
| `title`       | oui         | Titre non vide                            |
| `description` | oui         | Description non vide                      |
| `category`    | non         | Enum catégorie (défaut `GENERAL_INQUIRY`) |

### Réponses

| Code | Signification                                      |
| ---- | -------------------------------------------------- |
| 200  | Demande créée (corps = agrégat)                    |
| 400  | Validation (titre/description vide, JSON invalide) |
| 401  | Acteur absent                                      |
| 403  | Rôle non autorisé                                  |
| 503  | Persistance indisponible                           |

### Exemple

```json
{
  "title": "Fragment black box #7",
  "description": "Demande d'accès salle vault pour transcription audio",
  "category": "BLACK_BOX_ACCESS"
}
```

```json
{
  "id": "REQ-A1B2C3D4",
  "title": "Fragment black box #7",
  "description": "Demande d'accès salle vault pour transcription audio",
  "category": "BLACK_BOX_ACCESS",
  "requesterId": "employee-1",
  "status": "NEW",
  "assignedAgentId": null,
  "internalNotes": [],
  "createdAt": "2026-11-29T12:00:00.000Z",
  "updatedAt": "2026-11-29T12:00:00.000Z"
}
```

Erreur validation :

```json
{
  "error": {
    "code": "VALIDATION",
    "message": "Title and description cannot be empty"
  }
}
```

---

## Opération 2 — `ChangeRequestStatus`

**Transport :** `PATCH /api/requests/{id}/status`

### Requête

| Champ             | Obligatoire | Description                                                    |
| ----------------- | ----------- | -------------------------------------------------------------- |
| `new_status`      | oui         | `NEW` \| `ASSIGNED` \| `IN_PROGRESS` \| `RESOLVED` \| `CLOSED` |
| `idempotency_key` | oui         | Clé unique par tentative logique                               |

### Réponses

| Code | Signification                                                         |
| ---- | --------------------------------------------------------------------- |
| 200  | État mis à jour (ou rejoué idempotent)                                |
| 403  | Fermeture par non-superviseur, etc.                                   |
| 404  | Demande absente                                                       |
| 409  | Transition interdite ou clé idempotence réutilisée avec autre payload |
| 503  | Persistance indisponible                                              |

### Répétition

Même `idempotency_key` + même empreinte → **200** avec le corps précédemment enregistré, sans second changement métier.

### Exemple (TP)

```json
{
  "request_id": "REQ-1042",
  "new_status": "IN_PROGRESS",
  "idempotency_key": "change-REQ-1042-03"
}
```

Corps réel API :

```json
{
  "new_status": "IN_PROGRESS",
  "idempotency_key": "change-REQ-1042-03"
}
```
