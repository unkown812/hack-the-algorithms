# 23 — Module Documentation

## Purpose

To document the internal modules of the repository by capability.

## Overview

Modules are organized under `src/core/<domain>/`, `src/webview/<layer>/`,
`src/extension/<layer>/`, `src/shared/<layer>/`.

## Detailed Sections

### 23.1 Module inventory

| Module | Files | Exports / purpose |
|---|---|---|
| algorithms | `index.ts`, `registry.ts`, `types.ts`, `sorting/*`, `searching/*` | Registry + metadata |
| visualization | `engine/*`, `generators/*`, `types/*` | Traces & playback |
| complexity | `analyzer/**`, `counters/**`, `benchmarking/**`, `comparison/**`, `reports/**`, `learning/**`, `space/**`, `explanations/**`, `input/**`, `types/**` | Full analysis suite |
| execution | `**` | Local execution |
| compiler | `**` | GCC integration & diagnostics |
| debugging | `**` | GDB adapter |
| playground | `**` | Programs/templates/tests |
| practice | `**` | Assessments facade |
| questions | `**` | Question bank |
| quizzes | `**` | Quiz engine |
| challenges | `**` | Challenge bank/evaluator |
| practicals | `**` | Practicals/mock/viva |
| progress | `**` | Progress analytics |
| achievements | `**` | Achievements |
| bookmarks | `**` | Bookmarks |
| storage | `**` | Persistence |
| ai | `**` | Assistant |
| testing | `**` | Test runner |
| tracing | `**` | Source mapping |

(Module list is abridged; full tree in `./25-Folder-Structure.md`.)

## Code References

- `src/core/**`.

## Related Files

- [24-Codebase-Structure.md](./24-Codebase-Structure.md),
  [25-Folder-Structure.md](./25-Folder-Structure.md).

## Dependencies

- Internal module imports.

## Recommendations

- Enforce module boundary rules (no cross-layer imports).

## Future Improvements

- Module federation.

---

**Evidence used:** `src/core/**` directory tree.

**Unable to determine from repository:** formal module interface contracts beyond
exported symbols.
