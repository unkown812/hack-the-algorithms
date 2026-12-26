# 24 — Codebase Structure

## Purpose

To describe the top-level and logical codebase structure.

## Overview

The repository is organized by layer:

```
src/
  core/       ~24.7k LOC — domain logic
  extension/  ~2.1k LOC — VS Code host layer
  shared/     ~341 LOC — cross-cutting contracts
  webview/    ~14.7k LOC — React UI
docs/, test files, config files at root
```

## Detailed Sections

### 24.1 Layer responsibilities

| Layer | Path | Responsibility |
|---|---|---|
| Core | `src/core/` | Algorithms, visualization, complexity, execution, compiler, debugging, AI, practice content, progress, storage |
| Host | `src/extension/` | Commands, panels, services, AI/playground/practice message handlers, provider glue |
| Shared | `src/shared/` | Constants, types, utils |
| Webview | `src/webview/` | Pages, components, hooks, services, types, utils, design tokens |

### 24.2 Logical grouping within core

- `algorithms/`, `visualization/`, `complexity/`, `execution/`, `compiler/`,
  `debugging/`, `playground/`, `practice/`, `questions/`, `quizzes/`,
  `challenges/`, `practicals/`, `assessments/`, `progress/`, `achievements/`,
  `bookmarks/`, `storage/`, `ai/`, `testing/`, `tracing/`, `code-data/`, `types/`.

## Code References

- `src/` tree, `package.json`.

## Related Files

- [25-Folder-Structure.md](./25-Folder-Structure.md), [24-Codebase-Structure.md](./24-Codebase-Structure.md) (this file).

## Dependencies

- Internal cross-layer imports.

## Recommendations

- Keep layer boundaries strict.

## Future Improvements

- Enforce via lint/CI rules.

---

**Evidence used:** `find src -type f`, `wc -l` analysis.

**Unable to determine from repository:** formal package management boundaries.

---
