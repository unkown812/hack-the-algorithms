# 07 — Software Architecture

## Purpose

Describe the software architecture of the extension: layers, module boundaries,
dependency rules, composition root, and the reasons behind the split between the
extension host and the webview. This is the authoritative architectural reference for
contributors.

## Overview

The codebase is a **hexagonal-ish layered application** with two runtime entry points
sharing a platform-agnostic core:

```mermaid
flowchart TB
  subgraph Entry
    EXT[src/extension/extension.ts]
    APP[src/webview/App.tsx]
  end
  subgraph Adapters
    CMD[commands]
    PROV[tree provider]
    MSG[message handlers]
    STORE[VS Code storage adapters]
  end
  subgraph Domain
    ALG[algorithms]
    VIS[visualization]
    CPX[complexity]
    EXE[compiler / execution / debugging / tracing / testing]
    PRAC[practice / questions / quizzes / challenges / practicals]
    PRG[progress / achievements / bookmarks / storage]
    AI[ai]
  end
  subgraph Shared
    CONST[constants]
    TYPES[types]
    UTIL[utils]
  end
  EXT --> CMD --> MSG --> Domain
  EXT --> PROV
  APP --> VIS
  APP --> CPX
  APP --> PRAC
  MSG --> STORE
  Domain --> Shared
  APP --> Shared
```

The domain layer is deliberately framework-free: no `vscode` import may appear there,
and Node built-ins appear only in modules that are never bundled into the webview.
This is what lets the same question scoring, trace generation and complexity logic run
in tests, in the host and in the renderer.

## Detailed sections

### 1. Layers and responsibilities

| Layer | Directories | Allowed dependencies | Forbidden |
|---|---|---|---|
| Entry / composition | `src/extension/extension.ts`, `src/webview/App.tsx` | adapters, domain, shared | — |
| Adapters | `src/extension/{commands,providers,services,ai,playground,practice}`, `src/webview/{pages,components,hooks,services,utils}` | domain, shared, platform APIs | domain importing adapters |
| Domain | `src/core/**` | shared, Node built-ins only in host-only subdomains | `vscode`, React |
| Shared | `src/shared/**` | nothing | domain, adapters |

#### Dependency rule

```
extension/webview  →  core  →  shared
        ↘_____________↗
```

`core` never imports from `extension` or `webview`. `shared` never imports from `core`.
This rule is observable in the import graph and is the main guard against cyclic
coupling between the UI and privileged code.

### 2. Extension host composition

`src/extension/extension.ts` is intentionally tiny:

1. `registerCommands(context)` — registers 12 commands and the webview lifecycle.
2. `registerProviders(context)` — registers the Activity Bar tree provider.

The composition root for the webview lives in `commands/index.ts` `openDashboard()`:

- Creates or reveals a single `WebviewPanel`.
- Builds the HTML with a random nonce and restricted resource roots.
- Constructs one `PlaygroundMessageHandler`, one `PracticeMessageHandler`, one
  `AIMessageHandler`, and one shared `ApprovedQuestionService`.
- Routes messages by set membership, with the core messages handled inline.
- Queues messages until the webview posts `DAA_WEBVIEW_READY`.

```mermaid
sequenceDiagram
  participant U as User
  participant VS as VS Code
  participant CMD as commands/index.ts
  participant WV as Webview
  participant H as Message handlers
  U->>VS: Run command
  VS->>CMD: execute(...)
  CMD->>CMD: create/reveal panel
  CMD->>WV: load dist/webview.js
  WV->>CMD: DAA_WEBVIEW_READY
  CMD->>WV: flush queued OPEN_VIEW / AI_EDITOR_REQUEST
  WV->>CMD: GET_ALGORITHMS
  CMD->>H: (core inline) registry
  CMD->>WV: ALGORITHMS_DATA
```

### 3. Domain sub-architectures

#### 3.1 Algorithms

`Algorithm` is a rich metadata record. `registry.ts` holds a `Record<string, Algorithm>`
and exposes lookup, category filter, full list and text search. The registry is the
single source of truth used by pages, AI tutors, practicals references and playground
reference implementations.

#### 3.2 Visualisation

Strategy pattern: `VisualizationEngine` maps algorithm id → `TraceGenerator`. A
generator validates input, produces `AlgorithmTrace`, and exposes default input and
pseudocode. **No source code is executed**; traces are derived from handwritten
instrumented generators in `generators/sorting|searching`.

#### 3.3 Complexity

Pipeline architecture:

```mermaid
flowchart LR
  IN[InputGenerator / InputSizeTester] --> CNT[Instrumented counters]
  CNT --> MET[OperationMetrics]
  AN[ComplexityAnalyzer] --> THEO[Theoretical models]
  CNT --> BEN[BenchmarkRunner]
  BEN --> STAT[Statistics]
  THEO --> EXP[ExplanationService]
  MET --> EXP
  STAT --> EXP
  MET --> REP[ReportGenerator]
  STAT --> REP
  REP --> EXPORT[ReportExporter → host save dialog]
  MET --> CMP[ComparisonService]
```

The analyzer is static over known metadata plus loop/recurrence/recursion analysis
helpers; the counters are dynamic and deterministic; benchmarks are timed. The
architecture keeps these outputs in distinct types (`ComplexityAnalysis`,
`OperationMetrics`, `BenchmarkResult`, `SpaceMetrics`) so they cannot be accidentally
merged.

#### 3.4 Compiler / execution / debugging

Adapter pattern over external processes:

| Interface | Implementation | Side effects |
|---|---|---|
| Compiler detection | `CompilerDetector` | filesystem probes, `gcc --version` |
| Compilation | `GCCCompiler` | writes temp files, `spawnSync` |
| Execution | `ProcessManager` | `spawn`, stream capture, kill |
| Orchestration | `ExecutionService` | temp dirs, status mapping |
| Debugging | `GDBAdapter` → `DebuggerService` | `spawn gdb --interpreter=mi2` |
| Tracing | `ExecutionTracer` + `SourceMapper` | maps stops to source/counters |

`ExecutionService` is injected into `PracticeService` and `ChallengeEvaluator` so the
practice centre reuses the same execution semantics as the playground.

#### 3.5 Practice

A facade (`PracticeService`) over specialised services:

```mermaid
flowchart TB
  PS[PracticeService] --> QR[QuestionRegistry]
  PS --> QE[QuizEngine + QuizScoringService]
  PS --> CR[ChallengeRegistry]
  PS --> CE[ChallengeEvaluator]
  PS --> PR[PracticalExamService / MockExamEngine / VivaQuestionService]
  PS --> BM[BookmarkService]
  PS --> AC[AchievementService]
  PS --> PG[PerformanceAnalyzer / RevisionRecommendationService / TopicProgressTracker]
  PS --> LS[LearningDataStore]
  CE --> ES[ExecutionService]
  LS --> MIG[DataMigrationService]
```

Every write recomputes derived state (`recomputeTopicProgress`, `computeStatistics`,
achievement evaluation) before persistence. This makes statistics a pure function of
events.

#### 3.6 AI

Layered with a strict provider seam:

```mermaid
flowchart TB
  UI[AIAssistant page] -->|ASK_ASSISTANT| MH[extension/ai/message-handler]
  MH --> CTX[AIContextBuilder]
  MH --> SVC[AIService]
  SVC --> CONV[AIConversationManager]
  SVC --> PM[AIProviderManager]
  PM --> SEC[AISecretStorage]
  PM --> REG[ProviderRegistry]
  REG --> LOCAL[LocalKnowledgeProvider]
  REG --> LLM[LocalLLMProvider]
  REG --> OAI[OpenAIProvider]
  REG --> GEM[GeminiProvider]
  SVC --> RET[AIRetrievalService + AIEmbeddingIndex]
  SVC --> VAL[AIResponseValidator]
  SVC --> FEAT[features/*]
```

`AIService` is provider-agnostic. `ProviderResolver` is injected from the host, which
is the only place that can read a credential. The consent filter is applied inside
`AIService.ask()` before the request is built, so no adapter can bypass it.

#### 3.7 Persistence

Ports-and-adapters: `LearningPersistence` (read/write) and `ProgramStorage` interfaces
are implemented by VS Code state/files in the host and by in-memory fakes in tests.
`LearningDataStore` normalises unknown data and is the only writer of
`daa.learningData`.

### 4. Webview architecture

- Single root `App` owns the route state (`View` union) and selected algorithm; no
  router library.
- `AppHeader` provides stable top-level navigation.
- Pages are composed from primitives (`Box`, `Flex`, `Text`, `Button`) and tokenised
  colours/spacing/typography.
- Hooks encapsulate behaviour: `useVisualization` (trace + playback), `usePlayback`,
  `usePractice`, `useAI`.
- `utils/index.ts` wraps `acquireVsCodeApi` and message subscription.
- `services/aiContextRegistry.ts` publishes learning context for the assistant.

There is no global store (Redux/Zustand/Context provider). State is local to pages or
lifted to `App`; cross-page communication goes through the host or the context registry.

Full detail: [10-Frontend-Architecture.md](./10-Frontend-Architecture.md).

### 5. Key architectural decisions

| Decision | Alternative rejected | Rationale |
|---|---|---|
| Two bundles (host + webview) | Single bundle | Security boundary; no Node in webview |
| `postMessage` protocol | RPC framework / exposed Node | VS Code standard; minimal surface |
| Deterministic generators | Executing instrumented JS source | Safety, reproducibility, testability |
| Domain shared by import | Duplicate logic | One source of truth |
| Local-first persistence | SQLite / server | Zero infra, user ownership |
| Provider abstraction | Direct SDK calls in UI | Testability, privacy gate, extensibility |
| Static content in TypeScript | CMS/JSON fetch | Offline, deterministic, type-checked |

### 6. Failure modes and boundaries

| Failure | Containment |
|---|---|
| GCC missing | `CompilerInfo.available=false`, actionable diagnostic, no crash |
| Compiler timeout | 60 s `spawnSync` timeout, diagnostics fallback |
| Runaway program | 5 s default timeout, output cap, process-tree kill |
| GDB absent or exits | `GDBError`, session teardown, no fabricated state |
| Malformed learning data | `normalizeLearningData` merges defaults |
| AI key invalid/network down | Typed `AIProviderError` → actionable message; app remains usable |
| Webview message race | Readiness handshake + queue |
| Corrupt CSP nonce | Per-load UUID, no reuse |

### 7. Architecture violations and smells (observed)

| Observation | Location | Impact |
|---|---|---|
| Host `commands/index.ts` knows message sets for three phases | `extension/commands/index.ts` | Router grows with each phase |
| `App.tsx` manually enumerates 15 views | `webview/App.tsx` | Adding a view touches central code |
| Node imports in `core` host-only folders | `core/compiler`, `core/execution`, `core/debugging` | Correct only if never imported by webview |
| `PracticeService` is a large facade (538 LOC) | `core/practice/PracticeService.ts` | Many reasons to change |
| `docs/ARCHITECTURE.md` out of date | `docs/ARCHITECTURE.md` | Onboarding drift |
| Declared UI dependencies unused | `package.json` | Supply-chain noise |

These are catalogued with severity in [42-Technical-Debt.md](./42-Technical-Debt.md).

## Code References

| Concern | File |
|---|---|
| Composition root | `src/extension/extension.ts`, `src/extension/commands/index.ts` |
| Domain exports | `src/core/*/index.ts` |
| Trace strategy | `src/core/visualization/engine/VisualizationEngine.ts` |
| Complexity pipeline | `src/core/complexity/index.ts` |
| Execution adapters | `src/core/execution/ExecutionService.ts`, `ProcessManager.ts` |
| Practice facade | `src/core/practice/PracticeService.ts` |
| AI layering | `src/core/ai/AIService.ts`, `src/extension/ai/message-handler.ts` |
| Persistence ports | `src/core/storage/LearningDataStore.ts`, `src/extension/services/program-storage.ts` |

## Related Files

- `docs/ARCHITECTURE.md`
- `src/shared/constants/index.ts`
- `src/shared/types/index.ts`
- `esbuild.js`

## Dependencies

No architectural framework (no DI container, no state library, no router). Composition
is manual constructor injection, which keeps the graph explicit and testable.

## Recommendations

1. Extract a message router registry so each phase registers its own handler instead of
   central `Set`s.
2. Introduce a discriminated union for webview messages to get compile-time safety.
3. Consider a lightweight route table to replace the hand-written view switch.
4. Split `PracticeService` into quiz/challenge/practical/progress facades.

## Future Improvements

- Web Worker boundary for trace generation and benchmarking.
- Plugin-style algorithm registration (metadata + generator + counters + code).
- Formal dependency-cruiser rule enforcing the layer contract in CI.

## See also

- [08-System-Architecture.md](./08-System-Architecture.md)
- [09-Application-Architecture.md](./09-Application-Architecture.md)
- [19-System-Design.md](./19-System-Design.md)
- [20-Low-Level-Design.md](./20-Low-Level-Design.md)
