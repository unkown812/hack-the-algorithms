# 21 — High-Level Design

## Purpose

Present the system as a set of capabilities and their relationships, independent of
file layout. This is the diagram-first view used in architecture reviews and onboarding
presentations.

## Overview

The product is a **learning loop implemented as six capability clusters** sharing one
algorithm registry and one persistence model. Each cluster has a UI surface, a domain
engine and a host adapter where privileged work is required.

## Detailed sections

### 1. Capability map

```mermaid
flowchart TB
  subgraph Reference
    LIB[Algorithm library]
    THEORY[Theory + pseudocode]
    CODE[Reviewed C code]
  end
  subgraph Experience
    VIS[Visualisation + playback]
    PLAY[C playground]
    DBG[GDB debugger]
  end
  subgraph Measurement
    CPX[Complexity analyzer]
    CNT[Instrumented counters]
    BEN[Benchmarks + comparison]
    REP[Reports]
  end
  subgraph Assessment
    QB[Question bank]
    QUIZ[Quizzes]
    CHAL[Coding challenges]
    PRAC[Practicals + viva + mocks]
    PROG[Progress + achievements]
  end
  subgraph Assistance
    AI[AI tutor]
    CTX[Context + retrieval]
    DRAFT[Question review]
  end
  subgraph Platform
    HOST[Extension host]
    STATE[Local state]
    CI[Build + release]
  end
  LIB --> THEORY
  LIB --> CODE
  CODE --> VIS
  CODE --> PLAY
  PLAY --> DBG
  VIS --> CPX
  PLAY --> CNT
  CPX --> BEN --> REP
  CPX --> CNT
  LIB --> QB
  QB --> QUIZ
  PLAY --> CHAL
  QUIZ --> PROG
  CHAL --> PROG
  PRAC --> PROG
  LIB --> AI
  CPX --> AI
  PLAY --> AI
  PROG --> AI
  AI --> CTX
  AI --> DRAFT
  DRAFT --> QB
  HOST --> Experience
  HOST --> Assessment
  HOST --> Assistance
  STATE --> PROG
  CI --> HOST
```

### 2. Capability ownership

| Capability | Domain owner | UI owner | Host adapter |
|---|---|---|---|
| Reference | `core/algorithms`, `core/code-data` | `AlgorithmLibrary`, `AlgorithmDetail` | `commands` (`GET_ALGORITHMS`) |
| Visualisation | `core/visualization` | `AlgorithmVisualizer`, visualisation components | none (renderer) |
| Playground | `core/playground`, `core/compiler`, `core/execution` | `CodePlaygroundPage` and playground components | `playground/message-handler` |
| Debugging | `core/debugging`, `core/tracing` | debugging components | `playground/message-handler` |
| Measurement | `core/complexity` | complexity pages/components | `EXPORT_REPORT` only |
| Assessment | `core/practice`, `questions`, `quizzes`, `challenges`, `practicals` | `PracticePage` + subpages | `practice/message-handler` |
| Progress | `core/progress`, `achievements`, `bookmarks`, `storage` | `LearningProgressPage` | `practice/message-handler` |
| Assistance | `core/ai` | `AIAssistant` and AI components | `ai/message-handler` |
| Platform | `shared`, `extension` | shell/header/onboarding | commands, providers, services |

### 3. Primary user journey (high level)

```mermaid
journey
  title Learner journey
  section Discover
    Open dashboard: 5: Student
    Read onboarding: 4: Student
  section Learn
    Browse library: 5: Student
    Read theory and code: 4: Student
  section See
    Visualise algorithm: 5: Student
    Step through trace: 5: Student
  section Build
    Open playground: 4: Student
    Compile and run: 3: Student
    Debug: 3: Student
  section Measure
    Analyze complexity: 4: Student
    Run benchmark: 3: Student
  section Prove
    Take quiz: 4: Student
    Solve challenge: 3: Student
    Review progress: 5: Student
```

### 4. Cross-module contracts

| Contract | Producer | Consumers |
|---|---|---|
| `Algorithm` metadata | `core/algorithms` | library, detail, AI tutors, practicals, playground reference |
| `AlgorithmTrace` | generators | visualizer, AI visualisation assistant, execution trace panel |
| `OperationMetrics` | counters | analyzer, reports, comparison, AI complexity tutor |
| `LearningData` | `PracticeService` | progress page, AI learning advisor, practice tools |
| `Question` | verified bank + approved drafts | quizzes, revision, AI suggestions |
| `AIProviderStatus` | provider manager | settings UI, assistant status |
| `AIContextItem` | context builder | assistant context panel, privacy filter |

### 5. Bounded contexts

```mermaid
flowchart LR
  subgraph Learning context
    REF[Reference]
    VIS[Visualisation]
    PLAY[Playground]
  end
  subgraph Measurement context
    CPX[Complexity]
    BEN[Benchmarks]
  end
  subgraph Assessment context
    Q[Questions]
    A[Attempts]
    P[Progress]
  end
  subgraph AI context
    R[Retrieval]
    C[Conversation]
    D[Drafts]
  end
  REF --> VIS
  REF --> PLAY
  VIS --> CPX
  PLAY --> BEN
  Q --> A --> P
  P --> R
  CPX --> R
  R --> C --> D
```

Each context has its own types. Integration happens through ids (algorithm id, question
id, topic id) rather than shared mutable objects.

### 6. Quality attributes at high level

| Attribute | Design response |
|---|---|
| Learnability | Onboarding, unified header, progressive disclosure |
| Trust | Local-first, deterministic engines, visible sources |
| Safety | Process boundary, no shell, caps, consent |
| Portability | Node/VS Code only; platform branches |
| Maintainability | Layered core, injected adapters, strict TS |
| Testability | Pure core functions, mocked providers |
| Evolvability | Provider/registry strategies, message namespaces |

### 7. Scope boundaries

- **Inside:** everything listed in the capability map.
- **Outside:** accounts, cloud sync, classroom management, multi-language execution,
  real-time collaboration, server-side analytics.
- **Deferred:** graph/DP visualisations, Web Workers, i18n, sandboxed execution.

### 8. High-level risks

| Risk | Capability affected |
|---|---|
| Toolchain absence | Playground, challenges, debugging |
| Corpus limits | Offline AI answer quality |
| Host blocking compile | UI responsiveness |
| Unverified generated content | Assessment integrity (mitigated by review) |
| No E2E coverage | Integration regressions |

## Code References

| Capability | Entry point |
|---|---|
| Reference | `src/core/algorithms/registry.ts` |
| Visualisation | `src/core/visualization/generators/index.ts` |
| Playground | `src/core/playground/PlaygroundService.ts` |
| Measurement | `src/core/complexity/index.ts` |
| Assessment | `src/core/practice/PracticeService.ts` |
| Assistance | `src/core/ai/AIService.ts` |
| Platform | `src/extension/extension.ts`, `src/webview/App.tsx` |

## Related Files

- `documents/07-Software-Architecture.md`
- `documents/19-System-Design.md`
- `documents/23-Module-Documentation.md`
- `documents/17-Business-Flows.md`

## Dependencies

Capability clusters depend on shared ids and types in `src/shared` and
`src/core/*/types`. No cross-capability runtime service bus.

## Recommendations

1. Use this capability map to plan feature work and ownership.
2. Add a traceability matrix from capabilities to tests.
3. Keep bounded contexts free of circular imports.
4. Publish the map in onboarding material.

## Future Improvements

- Add graph/DP/backtracking clusters.
- Add a classroom cluster with exportable packs.
- Add measurement/telemetry as an explicit, consent-based capability.

## See also

- [17-Business-Flows.md](./17-Business-Flows.md)
- [22-Component-Documentation.md](./22-Component-Documentation.md)
- [23-Module-Documentation.md](./23-Module-Documentation.md)
