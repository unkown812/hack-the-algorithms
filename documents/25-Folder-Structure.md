# 25 — Folder Structure

## Purpose

To document the folder hierarchy of the repository.

## Overview

```
documents/          ← this documentation suite
src/
  core/             domain modules (~30 areas)
  extension/         host layer
  shared/           cross-cutting
  webview/          UI layer
docs/               phase-level design docs
test/, tests/       test suites
resources/          bundled learning content
media/              icon assets
dist/               build output (generated)
```

## Detailed Sections

### 25.1 Source tree

- `src/core/algorithms/` — registry, types, sorting, searching.
- `src/core/visualization/` — engine, generators, types.
- `src/core/complexity/` — analyzer, counters, benchmarking, comparison, reports, learning, space, explanations, input, types.
- `src/core/ai/` — providers, features, prompts, retrieval, context, conversation, validation, config, types.
- `src/core/practice/` — practice facade and shared types; plus questions, quizzes, challenges, practicals, progress, achievements, bookmarks, assessments, storage, debugging, execution, compiler, playground, testing, tracing domains.
- `src/webview/` — pages, components (by domain), hooks, services, types, utils, Theme.
- `src/extension/` — entry, commands, services, ai, playground, practice, providers.
- `src/shared/` — constants, types, utils.

### 25.2 Supporting folders

- `docs/` — phase design documents (ARCHITECTURE, VISUALIZATION_ENGINE, PHASE4–8, PRD, TRD, ROADMAP, SECURITY, TESTING, USER_GUIDE, DEVELOPMENT, INSTALLATION, RELEASE_GUIDE, TROUBLESHOOTING).
- `test/` — VS Code extension test harness (`extension.test.js`, @vscode/test-cli).
- `tests/unit/` — Vitest unit tests organized by domain.
- `resources/algorithms/` — bundled algorithm markdown content.
- `media/` — icon assets (`icon.png`, `icon.svg`).

```mermaid
graph TD
    ROOT["hack-the-algorithms"] --> SRC["src"]
    SRC --> CORE["core"]
    SRC --> EXT["extension"]
    SRC --> WEB["webview"]
    SRC --> SH["shared"]
```

## Code References

- Repository tree, `tsconfig.json`.

## Related Files

- [24-Codebase-Structure.md](./24-Codebase-Structure.md), [25-Folder-Structure.md](./25-Folder-Structure.md) (this file).

## Dependencies

- None.

## Recommendations

- Keep new domains under `src/core/<domain>/`.

## Future Improvements

- Automated folder-structure linting.

---

**Evidence used:** `find src -type f`, `ls` of supporting folders.

**Unable to determine from repository:** exhaustive folder list beyond above.

---
