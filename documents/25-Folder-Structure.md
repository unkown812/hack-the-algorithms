# 25 — Folder Structure

## Purpose

Provide an annotated directory tree for the repository, including build, test,
documentation, media and resource folders, and explain the convention behind each
top-level directory.

## Overview

```
hack-the-algorithms/
├── .freebuff/                 # Agent workspace metadata (not product code)
├── .github/
│   └── workflows/             # ci.yml, test.yml, release.yml
├── .vscode/                   # Editor launch/task configuration
├── dist/                      # esbuild output (extension.js, webview.js, maps)
├── documents/                 # Generated documentation suite (this set)
├── docs/                      # Historical project documentation
├── media/                     # Extension icon (png/svg)
├── node_modules/              # Installed dependencies (not committed)
├── resources/
│   └── algorithms/searching/  # Bundled markdown resources
├── src/
│   ├── core/                  # Domain logic (platform-free)
│   ├── extension/             # VS Code host adapters
│   ├── shared/                # Cross-cutting types/constants/utils
│   └── webview/               # React UI
├── test/                      # VS Code extension test scaffold
├── tests/
│   └── unit/                  # Vitest suites
├── CHANGELOG.md
├── LICENSE
├── README.md
├── esbuild.js
├── eslint.config.mjs
├── .eslintrc.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── vitest.config.ts
├── .vscode-test.mjs
├── .vscodeignore
└── .prettierrc
```

## Detailed sections

### 1. Top-level responsibilities

| Path | Purpose | Committed | Packaged |
|---|---|---|---|
| `.github/workflows/` | CI, test validation, release publication | Yes | No |
| `.vscode/` | Recommended launch/tasks | Yes | No |
| `dist/` | Bundled extension and webview | Build artifact | Yes |
| `documents/` | Reverse-engineered documentation | Yes | No |
| `docs/` | Original phase/design documents | Yes | No |
| `media/` | Marketplace icon | Yes | Yes |
| `resources/` | Runtime-readable markdown resources | Yes | Yes |
| `src/core/` | Domain engines | Yes | No (bundled) |
| `src/extension/` | Host adapters | Yes | No (bundled) |
| `src/shared/` | Shared types/constants | Yes | No (bundled) |
| `src/webview/` | React UI | Yes | No (bundled) |
| `test/` | VS Code test runner scaffold | Yes | No |
| `tests/unit/` | Vitest unit tests | Yes | No |

### 2. `src/core` tree

```
src/core/
├── achievements/          # AchievementRegistry, AchievementService
├── ai/
│   ├── features/          # 8 tutor/assistant feature builders
│   ├── prompts/system/    # tutor.prompt.ts
│   ├── providers/         # LocalKnowledge, LocalLLM, OpenAI, Gemini, streamUtils
│   ├── types/             # AI types
│   └── *.ts               # AIService, AIProvider, context, retrieval, validation, drafts
├── algorithms/
│   ├── searching/         # binary-search.ts, linear-search.ts
│   ├── sorting/           # bubble, selection, insertion, merge, quick
│   ├── registry.ts
│   └── types.ts
├── assessments/           # AssessmentEngine
├── bookmarks/             # BookmarkService
├── challenges/            # ChallengeRegistry, ChallengeEvaluator, challenges.ts
├── code-data/             # 7 C sources + 7 TS explanation modules
├── compiler/              # CompilerDetector, GCCCompiler, CompilerDiagnostics
├── complexity/
│   ├── analyzer/
│   ├── benchmarking/
│   ├── comparison/
│   ├── counters/engine/   # instrumented algorithms + conventions
│   ├── explanations/
│   ├── input/
│   ├── learning/
│   ├── reports/
│   ├── space/
│   └── types/
├── debugging/             # GDBAdapter, DebuggerService, VariableInspector
├── execution/             # ExecutionConfig, ProcessManager, ExecutionService, session
├── playground/            # PlaygroundService, templates, reference implementations
├── practicals/            # practicals, exam service, mock engine, viva
├── practice/              # PracticeService + types
├── progress/              # topic tracker, performance, recommendations
├── questions/             # registry, evaluator, 4 content banks
├── quizzes/               # QuizEngine, QuizScoringService
├── storage/               # LearningDataStore, DataMigrationService
├── testing/               # TestCaseRegistry, TestRunner, OutputComparator
├── tracing/               # ExecutionTracer, SourceMapper
├── types/                 # shared core types
└── visualization/         # engine, generators, types
```

### 3. `src/extension` tree

```
src/extension/
├── ai/message-handler.ts
├── commands/index.ts
├── extension.ts
├── playground/message-handler.ts
├── practice/message-handler.ts
├── providers/index.ts
└── services/
    ├── AIProviderManager.ts
    ├── AISecretStorage.ts
    ├── ApprovedQuestionService.ts
    ├── algorithm-service.ts
    └── program-storage.ts
```

### 4. `src/webview` tree

```
src/webview/
├── components/
│   ├── ai/                # 7 assistant components
│   ├── challenges/        # ChallengeExplorer
│   ├── complexity/        # 12 chart/metric components
│   ├── debugging/         # 3 debugger components
│   ├── execution/         # ExecutionTracePanel
│   ├── playground/        # 9 editor/console/test components
│   ├── practicals/        # PracticalPreparation
│   ├── practice/          # PracticeDashboard
│   ├── progress/          # LearningDashboard
│   ├── quizzes/           # QuizWorkspace, QuizResult
│   ├── testing/           # TestCaseManager, TestResultsPanel
│   ├── visualization/     # 7 visualisation components
│   ├── AppHeader.tsx
│   ├── AlgorithmCard.tsx
│   ├── CategoryCard.tsx
│   ├── Layout.tsx
│   ├── SearchBox.tsx
│   ├── StatCard.tsx
│   ├── Theme.ts
│   ├── primitives.tsx
│   └── utils.ts
├── hooks/                 # useAI, usePlayback, usePractice, useVisualization
├── pages/                 # 15 pages
├── services/              # aiContextRegistry
├── types/                 # webview types
├── utils/                 # postMessage wrapper
├── App.tsx
└── Theme.ts               # re-export of tokens
```

### 5. `tests/unit` tree

```
tests/unit/
├── ai/                    # 9 suites (providers, streaming, features, UI)
├── algorithms.test.ts
├── challenges/            # evaluator, verification
├── compiler/compiler.test.ts
├── complexity/            # analysis, benchmarking, comparison, counters, input, pages, reports
├── debugging/             # debugger-service, gdb-adapter
├── execution/execution.test.ts
├── navigation/app-header-ui.test.tsx
├── onboarding/onboarding-ui.test.tsx
├── playground/            # playground, e2e, UI
├── practicals/practicals.test.ts
├── practice/              # service, UI
├── progress/progress-and-storage.test.ts
├── questions/             # bank, verification
├── quizzes/quiz-engine.test.ts
├── testing/test-runner.test.ts
├── tracing/tracing.test.ts
└── visualization.test.ts
```

### 6. `docs` tree (historical)

| File | Nature |
|---|---|
| `ALGORITHM_TRACE_FORMAT.md` | Trace schema |
| `ARCHITECTURE.md` | Architecture (partially stale) |
| `DEVELOPMENT.md` | Dev workflow |
| `INSTALLATION.md` | Install guide |
| `PHASE4.md`–`PHASE7.md` | Phase designs |
| `PHASE7_REPORT.md`, `PHASE8_REPORT.md` | Implementation reports |
| `PHASE_8_AUDIT_REPORT.md` | Audit and acceptance status |
| `PRD.md`, `TRD.md`, `PROJECT_DESCRIPTION.md` | Requirements |
| `RELEASE_GUIDE.md`, `TESTING.md`, `SECURITY.md` | Operations |
| `USER_GUIDE.md`, `TROUBLESHOOTING.md` | User help |
| `ROADMAP.md` | Phase checklist (numbering drift) |
| `VISUALIZATION_ENGINE.md` | Engine design |

### 7. Conventions behind the layout

1. **Feature-first in core:** each capability owns a folder with its own types.
2. **Layer-first in src:** core/extension/webview/shared separation is explicit.
3. **UI by feature:** webview components are grouped by the page area they serve.
4. **Tests mirror domains:** `tests/unit/<domain>/`.
5. **Content lives beside code:** question/challenge/practical banks are TypeScript
   modules, not JSON, so they are type-checked.
6. **Docs separate from code:** `docs/` and `documents/` are not bundled.

### 8. Naming pitfalls

- `test/` (singular) is the VS Code scaffold; `tests/` (plural) is Vitest.
- `src/webview/Theme.ts` re-exports `src/webview/components/Theme.ts`.
- Two `VariableInspector` components exist in different folders.
- `src/core/types` vs `src/shared/types` vs per-domain `types/`.

### 9. Structure improvements

| Improvement | Rationale |
|---|---|
| Add `src/core/*/README.md` | Large domains need local maps |
| Move content banks to `content/` | Distinguish data from logic |
| Add `documents/` to `.vscodeignore` | Already implicitly excluded; make explicit |
| Rename `test/` → `test-vscode/` | Remove ambiguity with `tests/` |
| Add `scripts/` for release helpers | Commands currently inline in workflows |

## Code References

- Repository root listing.
- `esbuild.js`, `.vscodeignore`, `tsconfig.json`, `vitest.config.ts`.

## Related Files

- `documents/24-Codebase-Structure.md`
- `documents/23-Module-Documentation.md`
- `documents/46-Development-Guidelines.md`

## Dependencies

None; this is a structural description.

## Recommendations

1. Add folder-level READMEs to `core`, `extension` and `webview`.
2. Resolve the `test/` vs `tests/` ambiguity.
3. Keep generated documentation in `documents/` and historical docs in `docs/`.
4. Make packaging exclusions explicit for the new documentation folder.

## Future Improvements

- A monorepo-style split if the extension grows beyond one product.
- Automated structure validation (allowed imports per folder).

## See also

- [24-Codebase-Structure.md](./24-Codebase-Structure.md)
- [46-Development-Guidelines.md](./46-Development-Guidelines.md)
