# 12 — Database Design

## Purpose

To document the persistence strategy and data model of the Hack The Algorithms
extension.

## Overview

The product performs **local-first persistence**. No external database, ORM or
server-side data store is used at runtime.

## Detailed Sections

### 12.1 Persistent stores

| Store | VS Code API | Contents |
|---|---|---|
| Global state | `context.globalState` | Extension-wide state |
| Workspace state | `context.workspaceState` | Workspace-scoped state |
| Secret storage | `context.secrets` | AI provider API keys (never persisted elsewhere) |
| Workspace files | `.c` files in workspace | Saved playground programs and workspace test cases |

### 12.2 Learning data model

- `src/core/storage/LearningDataStore.ts` — `LEARNING_DATA_VERSION = 1` and the
  versioned `LearningData` type.
- `src/core/storage/DataMigrationService.ts` — ordered migrations applied to
  bring older data forward.

### 12.3 Persistence consumers

- Learning progress and statistics: `src/core/progress/**`
- Achievements: `src/core/achievements/**`
- Bookmarks/revision lists: `src/core/bookmarks/**`
- AI conversations: `src/core/ai/AIConversationManager.ts` (local)

### 12.4 Conceptual model

```mermaid
erDiagram
    LEARNING_DATA ||--o{ TOPIC_STATISTICS : contains
    LEARNING_DATA ||--o{ QUIZ_ATTEMPTS : contains
    LEARNING_DATA ||--o{ CHALLENGE_RESULTS : contains
```

> **Unable to determine from repository:** the full relational ER diagram; the
> authoritative schema is the TypeScript `LearningData` model.

## Code References

- `src/core/storage/LearningDataStore.ts`, `src/core/storage/DataMigrationService.ts`.

## Related Files

- [18-Data-Flows.md](./18-Data-Flows.md), [26-Environment-Configuration.md](./26-Environment-Configuration.md).

## Dependencies

- VS Code State / SecretStorage APIs.

## Recommendations

- Centralize storage key names in `src/shared/constants`.

## Future Improvements

- Typed storage layer abstraction.

---

**Evidence used:** `src/core/storage/*`.

**Unable to determine from repository:** exhaustive entity relationship diagram.
