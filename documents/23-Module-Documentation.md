# 23 — Module Documentation

## Purpose

Catalogue the domain and host modules: responsibility, key files, public API surface,
dependencies and risks. Use this as the map before reading code.

## Overview

`src/core` contains 158 files across twelve subdomains. `src/extension` contains 11
adapter files. `src/shared` contains 3 cross-cutting files. The table below groups by
domain.

## Detailed sections

### 1. Algorithms (`src/core/algorithms/`)

| Aspect | Detail |
|---|---|
| Responsibility | Metadata registry for 7 algorithms |
| Files | `types.ts`, `registry.ts`, `index.ts`, `sorting/*.ts`, `searching/*.ts` |
| Public API | `ALL_ALGORITHMS`, `getAllAlgorithms`, `getAlgorithmById`, `getAlgorithmsByCategory`, `searchAlgorithms`, type `Algorithm` |
| Depends on | `shared/types` |
| Used by | Library, detail, visualizer, AI tutors, playground reference, practice practicals |
| Risks | Categories declared elsewhere (8) exceed populated categories (2) |

### 2. Code data (`src/core/code-data/`)

| Aspect | Detail |
|---|---|
| Responsibility | Reviewed C sources and line explanations |
| Files | 7 `.c` files + 7 `*-code-data.ts` modules |
| Public API | Per-algorithm code and explanation exports |
| Used by | Algorithm detail, playground reference comparison |
| Risks | Must stay in sync with counting engine and visualisation generators |

### 3. Visualisation (`src/core/visualization/`)

| Aspect | Detail |
|---|---|
| Responsibility | Deterministic traces and playback primitives |
| Files | `types/`, `engine/` (VisualizationEngine, ExecutionController, StepManager, PlaybackController), `generators/` (sorting/searching) |
| Public API | `visualizationEngine`, trace types, `PLAYBACK_SPEEDS`, `DEFAULT_VISUALIZATION_CONFIG` |
| Used by | Visualizer page, AI visualisation assistant, execution trace panel |
| Risks | Handwritten generators can drift from C; only 7 algorithms supported |

### 4. Complexity (`src/core/complexity/`)

| Aspect | Detail |
|---|---|
| Responsibility | Theoretical analysis, instrumented counting, space, benchmarks, comparison, explanations, reports, learning content |
| Submodules | `analyzer/`, `benchmarking/`, `comparison/`, `counters/`, `explanations/`, `input/`, `learning/`, `reports/`, `space/`, `types/` |
| Public API | Re-exported through `index.ts`, `types/index.ts`, `input/index.ts` |
| Used by | Analyzer/performance/comparison pages, AI complexity tutor, reports |
| Risks | Four data classes must never be merged; conventions must match C |

Key files:

| File | Role |
|---|---|
| `analyzer/ComplexityAnalyzer.ts` | Builds theoretical analysis |
| `analyzer/LoopAnalyzer.ts`, `RecursionAnalyzer.ts`, `RecurrenceAnalyzer.ts`, `ComplexityNormalizer.ts` | Static helpers |
| `counters/CounterRegistry.ts`, `OperationCounter.ts`, `CountingPolicy.ts` | Selection and policy |
| `counters/engine/*` | Instrumented implementations + conventions |
| `benchmarking/BenchmarkRunner.ts`, `BenchmarkStatistics.ts`, `BenchmarkConfig.ts` | Timed trials |
| `comparison/AlgorithmComparator.ts`, `ComparisonService.ts` | Fair comparison |
| `space/MemoryEstimator.ts`, `AllocationTracker.ts`, `SpaceAnalyzer.ts` | Space measurement |
| `reports/ComplexityReportGenerator.ts`, `ReportExporter.ts` | Export |
| `learning/ComplexityTopics.ts` | 18 topics + notation |

### 5. Compiler (`src/core/compiler/`)

| Aspect | Detail |
|---|---|
| Responsibility | Toolchain detection, compilation, diagnostic parsing |
| Files | `CompilerDetector.ts`, `GCCCompiler.ts`, `CompilerDiagnostics.ts` |
| Public API | `detectCompiler`, `GCCCompiler`, `parseCompilerDiagnostics`, `hasErrors`, `validateExtraArgs`, `buildCompilerArgs` |
| Used by | Playground, challenge evaluator, practice |
| Risks | `spawnSync` blocks host; platform candidate paths vary |

### 6. Execution (`src/core/execution/`)

| Aspect | Detail |
|---|---|
| Responsibility | Safe-ish local execution and session bookkeeping |
| Files | `ExecutionConfig.ts`, `ProcessManager.ts`, `ExecutionService.ts`, `ExecutionSession.ts`, `index.ts` |
| Public API | `ProcessManager.run`, `ExecutionService.compile/runBinary/compileAndRun/compileOnce`, `normalizeExecutionConfig` |
| Used by | Playground, tests, challenge evaluator |
| Risks | Not a sandbox; output caps only |

### 7. Debugging and tracing

| Module | Files | Responsibility |
|---|---|---|
| `debugging/` | `GDBAdapter.ts`, `DebuggerService.ts`, `VariableInspector.ts` | MI protocol, session control, variables |
| `tracing/` | `ExecutionTracer.ts`, `SourceMapper.ts` | Map real stops to source and counters |
| Used by | Playground debug UI, execution trace panel |
| Risks | GDB availability; source mapping can be unreliable and is marked as such |

### 8. Testing (`src/core/testing/`)

| Aspect | Detail |
|---|---|
| Responsibility | Test case registry, runner, output comparison |
| Files | `TestCaseRegistry.ts`, `TestRunner.ts`, `OutputComparator.ts` |
| Modes | `exact`, `normalized`, `numeric` |
| Used by | Playground test panel, challenge evaluation |

### 9. Playground (`src/core/playground/`)

| Aspect | Detail |
|---|---|
| Responsibility | Orchestration types, templates, reference implementations |
| Files | `PlaygroundService.ts`, `templates.ts`, `referenceImplementations.ts`, `types.ts` |
| Public API | Service methods for compiler status, compile/run, programs, tests, history |
| Used by | Host playground handler, practice challenges |
| Risks | Service is 443 LOC and mixes concerns |

### 10. Practice and assessment

| Module | Files | Responsibility |
|---|---|---|
| `practice/` | `PracticeService.ts`, `types.ts` | Facade and 421-line type model |
| `questions/` | `QuestionRegistry.ts`, `AnswerEvaluator.ts`, `fundamentals.ts`, `algorithms.ts`, `code-exercises.ts`, `graphs.ts` | 79 verified questions in 10 categories |
| `quizzes/` | `QuizEngine.ts`, `QuizScoringService.ts` | Presets, building, scoring |
| `challenges/` | `ChallengeRegistry.ts`, `ChallengeEvaluator.ts`, `challenges.ts` | 23 challenges, evaluation |
| `practicals/` | `PracticalExamService.ts`, `MockExamEngine.ts`, `VivaQuestionService.ts`, `practicals.ts` | 10 practicals, 4 mocks, 27 viva |
| `assessments/` | `AssessmentEngine.ts` | Unified result model |

### 11. Progress and engagement

| Module | Files | Responsibility |
|---|---|---|
| `progress/` | `TopicProgressTracker.ts`, `PerformanceAnalyzer.ts`, `RevisionRecommendationService.ts` | Derived progress, weak topics, recommendations |
| `achievements/` | `AchievementRegistry.ts`, `AchievementService.ts` | 10 achievement rules |
| `bookmarks/` | `BookmarkService.ts` | Bookmark CRUD/filter |
| `storage/` | `LearningDataStore.ts`, `DataMigrationService.ts` | Versioned persistence |

### 12. AI (`src/core/ai/`)

| Aspect | Detail |
|---|---|
| Responsibility | Provider-independent tutoring layer |
| Files | 9 root services + `providers/` (5) + `features/` (8) + `prompts/` (1) + `types/` |
| Public API | `AIService`, `AIProvider`, `ProviderRegistry`, `AIConfiguration`, `QuestionDraftService`, feature classes |
| Used by | Host AI handler, assistant UI, review workflow |
| Risks | Retrieval quality bounded by corpus; validator heuristics |

Feature modules: `AlgorithmTutor`, `CodeExplainer`, `ComplexityTutor`,
`DebuggingAssistant`, `VisualizationAssistant`, `PracticalAssistant`,
`QuestionGenerator`, `LearningAdvisor`.

### 13. Extension host (`src/extension/`)

| File | Responsibility |
|---|---|
| `extension.ts` | Activation |
| `commands/index.ts` | Commands, panel, CSP, routing, export |
| `providers/index.ts` | Explorer tree |
| `playground/message-handler.ts` | Playground protocol |
| `practice/message-handler.ts` | Practice protocol |
| `ai/message-handler.ts` | AI protocol |
| `services/AIProviderManager.ts` | Provider/config/keys |
| `services/AISecretStorage.ts` | SecretStorage |
| `services/ApprovedQuestionService.ts` | Approved drafts |
| `services/algorithm-service.ts` | Registry helper |
| `services/program-storage.ts` | Files/state/history |

### 14. Shared (`src/shared/`)

| File | Responsibility |
|---|---|
| `constants/index.ts` | Command IDs, view IDs, categories, message names |
| `types/index.ts` | `AlgorithmMetadata`, categories, message envelopes |
| `utils/index.ts` | Filtering/search/format helpers |

### 15. Module dependency graph (condensed)

```mermaid
flowchart LR
  SH[shared] --> ALG
  SH --> CONST
  ALG --> VIS
  ALG --> AI
  CODE[code-data] --> PLAY
  VIS --> UI[webview pages]
  CPX --> UI
  PRAC[practice] --> PROG[progress]
  PRAC --> EXE[execution]
  EXE --> COMP[compiler]
  DBG[debugging] --> TRC[tracing]
  AI --> PRAC
  HOST[extension] --> PRAC
  HOST --> AI
  HOST --> PLAY
  UI --> SH
```

## Code References

- `src/core/*/index.ts` for public surfaces.
- `src/shared/constants/index.ts` for ids and protocols.

## Related Files

- `documents/24-Codebase-Structure.md`
- `documents/25-Folder-Structure.md`
- `documents/13-API-Documentation.md`
- `documents/42-Technical-Debt.md`

## Dependencies

Domain modules depend only on `src/shared` and, for host-only subdomains,
Node built-ins. No third-party runtime libraries are imported by `src/core`.

## Recommendations

1. Split `PracticeService` and `PlaygroundService` by concern.
2. Add per-module README files for the largest subdomains.
3. Enforce import boundaries in CI.
4. Consolidate the two question services.

## Future Improvements

- A plugin registration API for algorithms across metadata/code/traces/counters.
- Per-module versioning or changelogs.

## See also

- [07-Software-Architecture.md](./07-Software-Architecture.md)
- [20-Low-Level-Design.md](./20-Low-Level-Design.md)
- [24-Codebase-Structure.md](./24-Codebase-Structure.md)
