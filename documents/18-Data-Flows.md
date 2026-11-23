# 18 — Data Flows

## Purpose

Describe how data moves through the system, where it is transformed, which trust
boundary it crosses, and how long it is retained. Includes data-flow diagrams and the
four-class complexity data model.

## Overview

Data categories:

| Category | Examples | Leaves machine? |
|---|---|---|
| Bundled content | algorithms, questions, C code, topics | No |
| Learning data | attempts, progress, bookmarks, achievements | No |
| Source code | playground programs, selections | Only with consent to external AI |
| Execution data | stdin/stdout/stderr, diagnostics, traces | Only with consent to external AI |
| Measurement data | counters, benchmarks, reports | No (unless attached as context with consent) |
| Credentials | provider API keys | No (used only in outbound auth header) |
| Settings | AI configuration | No |

## Detailed sections

### 1. Context diagram (Level 0)

```mermaid
flowchart TB
  U[User] -->|input, code, answers| S[DAA Learning Companion]
  S -->|UI, results, reports| U
  GCC[GCC] -->|diagnostics, binary| S
  S -->|source, args| GCC
  GDB[GDB] -->|execution state| S
  S -->|commands| GDB
  AI[External AI] -->|answer| S
  S -->|prompt + consented context| AI
  FS[(Local files/state)] <--> S
```

### 2. Level 1 data flow

```mermaid
flowchart LR
  subgraph Input
    SEL[Selection/input]
    CFG[Settings]
  end
  subgraph Host
    ROUTE[Router]
    VALID[Validation]
    SVC[Domain services]
    PROC[Process adapters]
    STORE[(State)]
    SEC[(Secrets)]
  end
  subgraph Webview
    UI[Pages]
    PURE[Pure engines]
  end
  subgraph Output
    UI2[Rendered UI]
    FILE[Exported report/JSON]
    AIOUT[AI answer]
  end
  SEL --> UI --> ROUTE --> VALID --> SVC
  CFG --> SVC
  SVC --> PROC --> SVC
  SVC <--> STORE
  SVC --> SEC
  SVC --> UI2
  PURE --> UI2
  SVC --> FILE
  SVC --> AIOUT
```

### 3. Flow: algorithm data

```mermaid
sequenceDiagram
  participant W as Webview
  participant H as Host
  participant R as Registry
  W->>H: GET_ALGORITHMS
  H->>R: getAllAlgorithms()
  R-->>H: Algorithm[]
  H-->>W: ALGORITHMS_DATA
  W->>W: cache in App state
  W->>H: GET_ALGORITHM_DETAIL(id)
  H->>R: getAlgorithmById(id)
  H-->>W: ALGORITHM_DETAIL
```

Transformations: none; metadata is static and shipped in the bundle. The webview also
imports the registry directly, so this round-trip is partly redundant for local
navigation.

### 4. Flow: visualisation data

```
input (user) → validateInput → generate → AlgorithmTrace
  → steps[] → PlaybackController/useVisualization
  → ArrayRenderer + Explanation + Variables + Counters + Pseudocode
```

No data leaves the renderer. Traces are ephemeral and not persisted (except via the AI
context attachment, with consent).

### 5. Flow: complexity data

```mermaid
flowchart LR
  INPUT[input size] --> GEN[InputGenerator]
  GEN --> ENGINE[Instrumented engine]
  ENGINE --> METRICS[OperationMetrics]
  META[Algorithm metadata] --> ANALYZER[ComplexityAnalyzer]
  ANALYZER --> THEORY[ComplexityAnalysis]
  ENGINE --> BENCH[BenchmarkRunner]
  BENCH --> MEASURED[BenchmarkResult]
  METRICS --> MODEL[MemoryEstimator]
  MODEL --> EST[SpaceMetrics estimated]
  METRICS --> EXPL[Explanation]
  THEORY --> EXPL
  MEASURED --> EXPL
  METRICS --> REPORT[Report]
  THEORY --> REPORT
  MEASURED --> REPORT
  REPORT --> SAVED[User-chosen file]
```

### 6. Flow: C compilation and execution

```mermaid
sequenceDiagram
  participant W as Webview
  participant H as Host
  participant FS as Temp FS
  participant GCC as GCC
  participant PM as ProcessManager
  W->>H: RUN_PROGRAM {source, stdin, config}
  H->>FS: write program.c in daa-build-*
  H->>GCC: spawnSync(args)
  GCC-->>H: stdout/stderr/exit
  H->>H: parse diagnostics
  alt compile ok
    H->>PM: spawn(program, stdin, cwd, caps)
    PM-->>H: stdout/stderr/exit/duration
  end
  H->>FS: cleanup build dir
  H-->>W: EXECUTION_RESULT
```

Data leaving the machine: none. Data at rest: source exists briefly in a temp directory;
saved programs persist in the workspace.

### 7. Flow: learning data write

```mermaid
flowchart TD
  EVT[Event: answer/submit/bookmark/explore] --> PS[PracticeService.update]
  PS --> READ[LearningDataStore.read]
  READ --> NORM[normalizeLearningData]
  NORM --> CHANGE[apply change]
  CHANGE --> DERIVE1[recomputeTopicProgress]
  DERIVE1 --> DERIVE2[computeStatistics]
  DERIVE2 --> ACH[AchievementService.evaluate]
  ACH --> WRITE[LearningDataStore.write]
  WRITE --> STATE[(globalState daa.learningData)]
```

### 8. Flow: AI request with consent

```mermaid
flowchart TD
  Q[Question] --> SEL[Selected context]
  SEL --> BUILD[Context builder]
  BUILD --> BUDGET{budget exceeded?}
  BUDGET -->|yes| TRUNC[truncate + flag]
  BUDGET -->|no| FILTER
  TRUNC --> FILTER{external?}
  FILTER -->|no| REQ[Request]
  FILTER -->|yes + consent| REQ
  FILTER -->|yes, no consent| DOCS[documentation only + withheld flag]
  DOCS --> REQ
  REQ --> PROV[Provider]
  PROV --> RES[Response]
  RES --> VAL[Validator]
  VAL --> UI[Answer + sources + warnings]
```

### 9. Flow: report and progress export

| Export | Producer | Transport | Destination |
|---|---|---|---|
| Complexity report | `ComplexityReportGenerator` → `ReportExporter` | `EXPORT_REPORT` | `showSaveDialog` path |
| Learning data | `LearningDataStore.exportJson` | Host message | User-selected file |

Both are user-initiated; the extension never writes outside a chosen path except its own
storage and temp directories.

### 10. Data classification (complexity)

| Class | Source | Never merged with |
|---|---|---|
| THEORETICAL | reviewed metadata + derivations | measured values |
| INSTRUMENTED | counting engine | Big-O estimates |
| ESTIMATED | memory estimator | instrumented counts |
| MEASURED | benchmark runner | theoretical classes |

The UI labels each; reports include the classification in methodology text.

### 11. Retention

| Data | Retention | Deletion |
|---|---|---|
| Learning data | Until reset | `RESET_PROGRESS` |
| Program sources | Until deleted | `DELETE_PROGRAM` or file removal |
| Test cases | Until overwritten/deleted | Program delete |
| Execution history | Last 50 | `CLEAR_HISTORY` |
| Temp build/run dirs | Best-effort cleanup after run | OS temp cleanup |
| AI conversations | Process lifetime (in-memory manager) | `CLEAR_CONVERSATIONS` (in-memory) |
| AI keys | Until cleared | `CLEAR_API_KEY` |
| Generated drafts | Until deleted/cleared | Draft actions |

**Important:** AI conversations are held by `AIConversationManager` in host memory and
are not persisted across host restarts. The webview also holds them for the session.

### 12. Data quality controls

| Control | Where |
|---|---|
| Type validation at compile time | TypeScript strict |
| Runtime normalisation of stored state | `normalizeLearningData` |
| Input validation for traces | generator `validateInput` |
| Execution config clamping | `normalizeExecutionConfig` |
| Output comparison modes | `OutputComparator` |
| AI response validation | `AIResponseValidator` |

### 13. Privacy summary

1. Default provider is local; no network.
2. External providers receive only documentation unless consent is enabled.
3. Keys never reach the webview.
4. No analytics or telemetry endpoint exists.
5. Users can export or reset all local learning data.

## Code References

| Flow | File |
|---|---|
| Registry | `src/core/algorithms/registry.ts` |
| Traces | `src/core/visualization/**` |
| Complexity | `src/core/complexity/**` |
| Execution | `src/core/execution/*`, `src/core/compiler/*` |
| Learning writes | `src/core/practice/PracticeService.ts`, `storage/LearningDataStore.ts` |
| AI consent/budget | `src/core/ai/AIContextBuilder.ts`, `AIService.ts` |
| Exports | `src/core/complexity/reports/ReportExporter.ts`, `extension/commands/index.ts` |
| Secrets | `src/extension/services/AISecretStorage.ts` |

## Related Files

- `documents/12-Database-Design.md`
- `documents/17-Business-Flows.md`
- `documents/29-Security.md`
- `documents/36-Observability.md`

## Dependencies

VS Code state/secret APIs, filesystem, child processes, optional HTTP providers.

## Recommendations

1. Document conversation non-persistence in the UI.
2. Add a data-map test that asserts no secret is posted to the webview.
3. Recompute derived fields on import.
4. Add retention limits for attempts/submissions.
5. Provide a single "delete all my data" action covering state and program files.

## Future Improvements

- Encrypted local export.
- Cross-device sync via a user-chosen file.
- Consent receipts logged locally for transparency.

## See also

- [12-Database-Design.md](./12-Database-Design.md)
- [14-Authentication.md](./14-Authentication.md)
- [29-Security.md](./29-Security.md)
