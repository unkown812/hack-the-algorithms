# 24 — Codebase Structure

## Purpose

Provide a quantitative and navigational map of the codebase: area sizes, largest files,
entry points, naming conventions, generated artefacts and dead/unused code observations.

## Overview

| Metric | Value |
|---|---|
| Files under `src/` | 252 |
| Source files (TS/TSX) | 233 (158 core, 11 extension, 80 webview, 3 shared, plus entries) |
| Source LOC | 41,858 |
| Core LOC | 24,701 (59%) |
| Webview LOC | 14,723 (35%) |
| Extension LOC | 2,093 (5%) |
| Shared LOC | 341 (1%) |
| Unit test files | 38 |
| Static test call sites | 528 |
| Test LOC | not separately measured |
| Runtime dependencies | 6 declared |
| Dev dependencies | 11 declared |

## Detailed sections

### 1. Area breakdown

```mermaid
pie showData
  title Source lines by area
  "core" : 24701
  "webview" : 14723
  "extension" : 2093
  "shared" : 341
```

### 2. Largest source files

| Lines | File | Concern |
|---:|---|---|
| 1,523 | `src/core/challenges/challenges.ts` | 23 challenge definitions |
| 1,170 | `src/core/practicals/practicals.ts` | 10 practical papers |
| 954 | `src/webview/pages/CodePlaygroundPage.tsx` | Playground UI |
| 745 | `src/webview/pages/AIAssistant.tsx` | Assistant UI |
| 695 | `src/webview/pages/PerformanceLabPage.tsx` | Benchmark UI |
| 588 | `src/core/questions/code-exercises.ts` | Code-output/find-error bank |
| 538 | `src/core/practice/PracticeService.ts` | Practice facade |
| 501 | `src/extension/ai/message-handler.ts` | AI protocol |
| 481 | `src/core/questions/algorithms.ts` | Algorithm questions |
| 443 | `src/core/playground/PlaygroundService.ts` | Playground orchestration |
| 424 | `src/webview/pages/ComplexityAnalyzerPage.tsx` | Analyzer UI |
| 421 | `src/core/practice/types.ts` | Domain types |
| 405 | `src/webview/components/ai/AIMarkdown.tsx` | Markdown renderer |
| 397 | `src/webview/App.tsx` | Shell/routing |
| 390 | `src/core/debugging/GDBAdapter.ts` | MI client |
| 382 | `src/extension/commands/index.ts` | Commands/CSP/router |
| 375 | `src/core/ai/AIService.ts` | AI orchestration |
| 369 | `src/webview/pages/AlgorithmDetail.tsx` | Detail UI |
| 362 | `src/core/tracing/SourceMapper.ts` | Source mapping |
| 358 | `src/webview/components/ai/AIProviderSettings.tsx` | Settings |

Data-heavy files (challenges, practicals, questions) dominate raw line counts but are
low-complexity content. The complexity hotspots are the pages and facades.

### 3. Entry points

| Bundle | Source | Output | Format |
|---|---|---|---|
| Extension host | `src/extension/extension.ts` | `dist/extension.js` | CJS, Node 18, `vscode` external |
| Webview | `src/webview/App.tsx` | `dist/webview.js` | IIFE, browser ES2020 |
| Tests | `tests/unit/**/*.test.{ts,tsx}` | vitest | ESM |
| Extension test scaffold | `test/extension.test.js` | `@vscode/test-cli` | CJS |

### 4. Naming and organisation conventions

| Convention | Examples |
|---|---|
| PascalCase components/pages | `AlgorithmDetail.tsx`, `PracticeDashboard.tsx` |
| camelCase modules/services | `LearningDataStore.ts`, `PracticeService.ts` (class files are PascalCase) |
| kebab-case data files | `binary-search.ts`, `bubble-sort.ts` |
| SCREAMING constants | `PLAYGROUND_MESSAGES`, `DEFAULT_AI_CONFIGURATION` |
| `*.test.ts` / `*.test.tsx` | `tests/unit/**` |
| One concept per folder | `complexity/{analyzer,benchmarking,...}` |
| Barrel exports | `index.ts` in major folders |

### 5. Import graph rules

- `webview → core → shared` (allowed).
- `extension → core → shared` (allowed).
- `core` must not import `vscode`, React or `webview`.
- Node built-ins appear in `core/compiler`, `core/execution`, `core/debugging` and
  `extension/*`; those modules must not enter the webview bundle.
- `shared` imports nothing from `core`.

### 6. Generated and excluded directories

| Path | Type | Included in repo | Included in VSIX |
|---|---|---|---|
| `dist/` | Build output | Present locally (gitignored?) | Yes |
| `node_modules/` | Dependencies | No | No (bundled output only) |
| `test/` | VS Code scaffold | Yes | No |
| `tests/` | Vitest suite | Yes | No |
| `src/` | Source | Yes | No |
| `media/` | Icon assets | Yes | Yes |
| `resources/` | Bundled markdown | Yes | Yes |
| `.github/` | Workflows | Yes | No |
| `documents/` | This documentation | Yes | No |

`.gitignore` content was not exhaustively inspected for `dist`; the build script writes
there and `.vscodeignore` excludes sources.

### 7. Dead, unused or suspicious code

| Observation | Evidence | Assessment |
|---|---|---|
| `d3`, `recharts`, `lucide-react`, `tailwindcss` not imported | `grep` across `src/` | Unused runtime dependencies |
| `.eslintrc.json` and `eslint.config.mjs` both present | root files | One is likely legacy; scripts rely on flat config by ESLint 9 default |
| `AlgorithmExplorerItem` passes `arguments: [algorithm.id]` to `openDashboard`, which ignores arguments | `providers/index.ts`, `commands/index.ts` | Tree clicks open dashboard, not detail |
| `OPEN_VIEW` allow-list omits `onboarding` | `App.tsx` | Onboarding deep link dropped |
| `docs/ROADMAP.md` phase numbering conflicts | docs | Documentation drift, not code |
| Duplicate `VariableInspector` component names | `visualization/`, `debugging/` | Ambiguous imports |
| Two question stores (`ApprovedQuestionService`, `QuestionDraftService`) | host/AI | Ownership ambiguity |
| `test/extension.test.js` is a sample scaffold | `test/extension.test.js` | No real integration coverage |
| `PROBLEM` `status_result` field in `PracticalSession` | `practice/types.ts` | Odd naming/serialisation field |

No unused exported module was conclusively identified beyond these observations.

### 8. File counts by folder

| Folder | Files |
|---|---|
| `src/core/ai` | 27 |
| `src/core/complexity` | 35 |
| `src/core/algorithms` | 10 |
| `src/core/code-data` | 14 |
| `src/core/visualization` | 17 |
| `src/core/practice` + assessment domains | ~25 |
| `src/core/compiler` + `execution` + `debugging` + `tracing` + `testing` | ~18 |
| `src/extension` | 11 |
| `src/webview/pages` | 15 |
| `src/webview/components` | 55 |
| `src/webview/hooks` | 5 |
| `src/shared` | 3 |
| `tests/unit` | 38 |

(Exact per-folder totals may differ by one where barrel files exist.)

### 9. Complexity hotspots

| File | Reason |
|---|---|
| `CodePlaygroundPage.tsx` | Editor, compile, run, debug, tests, history, templates |
| `AIAssistant.tsx` | Chat, settings, drafts, tools, context, streaming |
| `PerformanceLabPage.tsx` | Config, trials, charts, export |
| `PracticeService.ts` | Facade over seven subdomains |
| `extension/ai/message-handler.ts` | 20 message types |
| `commands/index.ts` | Commands, CSP, routing, export |

## Code References

- `find src -type f`, `wc -l` results (see README snapshot).
- `package.json` scripts and dependencies.
- `esbuild.js`.
- `.vscodeignore`.

## Related Files

- `documents/25-Folder-Structure.md`
- `documents/23-Module-Documentation.md`
- `documents/42-Technical-Debt.md`

## Dependencies

Build: esbuild, TypeScript, ESLint, Prettier, Vitest, vsce. Runtime: React only
(effectively).

## Recommendations

1. Delete unused dependencies after confirming no future plan.
2. Split the top five hotspot files.
3. Add a dependency-boundary check.
4. Fix the explorer click target and the onboarding deep link.
5. Remove the scaffold test or replace it with a real activation test.

## Future Improvements

- Automated metrics in CI (LOC, dependency count, bundle size).
- Per-module complexity budgets.
- Dead-export detection (ts-prune or equivalent).

## See also

- [24-Codebase-Structure.md](./24-Codebase-Structure.md)
- [42-Technical-Debt.md](./42-Technical-Debt.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
