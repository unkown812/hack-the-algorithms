# 09 — Application Architecture

## Purpose

Explain how the application is assembled: the single application shell, view routing,
state ownership, shared UI services, and how user actions flow from the shell into
domain features. It sits between the system view and the detailed frontend document.

## Overview

The application is a **single-page webview with a hand-rolled route union**. There is
one React root, one persistent header, and a set of conditionally rendered pages. State
that must survive page changes is lifted into the root; everything else is local to a
page or a hook. Privileged operations are delegated to the extension host, while pure
domain computations execute in the renderer.

## Detailed sections

### 1. Application shell

`src/webview/App.tsx` owns:

| State | Type | Purpose |
|---|---|---|
| `algorithms` | `Algorithm[]` | Registry snapshot loaded once from host |
| `view` | `View` union | Active page |
| `selectedAlgorithm` | `Algorithm \| undefined` | Cross-page subject |
| `loading` | `boolean` | Initial data fetch |
| `quizConfig` | `QuizConfig \| undefined` | Quiz hand-off from practice |
| `libraryCategory` | `string \| undefined` | Category deep link |
| `editorRequest` | `{action, code, fileName}` | Editor AI command payload |

The `View` union has 15 members (see [01-Project-Overview.md](./01-Project-Overview.md)).
Navigation helpers (`handleOpenLibrary`, `handleSelectCategory`, `openNav`,
`handleOnboardingNavigate`) mutate this state. There is no URL or history integration;
the only external navigation is the host `OPEN_VIEW` message.

### 2. Render pipeline

```mermaid
flowchart TB
  INIT[mount] --> GET[post GET_ALGORITHMS + DAA_WEBVIEW_READY]
  GET --> WAIT[loading state]
  WAIT -->|ALGORITHMS_DATA| READY[render shell]
  READY --> HEADER[AppHeader current=view]
  READY --> ROUTE{view}
  ROUTE --> DASH[Dashboard]
  ROUTE --> LIB[AlgorithmLibrary]
  ROUTE --> DETAIL[AlgorithmDetail]
  ROUTE --> VIS[AlgorithmVisualizer]
  ROUTE --> AN[ComplexityAnalyzerPage]
  ROUTE --> PERF[PerformanceLabPage]
  ROUTE --> CMP[AlgorithmComparisonPage]
  ROUTE --> PG[CodePlaygroundPage]
  ROUTE --> PRAC[PracticePage]
  ROUTE --> QUIZ[QuizPage]
  ROUTE --> CHAL[CodingChallengesPage]
  ROUTE --> PRACT[PracticalPreparationPage]
  ROUTE --> PROG[LearningProgressPage]
  ROUTE --> AI[AIAssistant]
  ROUTE --> ONB[OnboardingPage]
```

The loading state renders a minimal placeholder inside `Layout`. After data arrives,
the header and page render together. The header highlights the nearest primary module;
deep views such as `detail` do not correspond to a header item, so no item is active.

### 3. Navigation model

| Mechanism | Source | Target |
|---|---|---|
| Header | `AppHeader` items | dashboard, library, playground, practice, ai-assistant, progress |
| Host deep link | `OPEN_VIEW` message | any of 14 navigable views (onboarding excluded from the allow-list) |
| Dashboard cards | `Dashboard` callbacks | library, playground, practice, AI, onboarding, category |
| Page back links | page props | previous logical page |
| Editor commands | `AI_EDITOR_REQUEST` | ai-assistant with preloaded code |
| Onboarding steps | `handleOnboardingNavigate` | module views |

**Observed inconsistency:** `OPEN_VIEW` accepts 14 views but not `onboarding`, while the
host registers `daa-companion.openOnboarding` and queues `OPEN_VIEW` with
`view: 'onboarding'`. The webview allow-list in `App.tsx` omits `onboarding`, so the
deep link is dropped. This is recorded in
[43-Known-Issues.md](./43-Known-Issues.md).

### 4. State ownership rules

| Kind of state | Owner | Examples |
|---|---|---|
| Cross-page selection | `App` | selected algorithm, view |
| Initial reference data | `App` | algorithm list |
| Page-local UI | page component | filters, active tab, form values |
| Runtime playback | `useVisualization` | trace, step index, speed, playing |
| Conversation | `useAI` + host | messages, conversations, drafts |
| Durable learning data | extension host | attempts, progress, bookmarks |
| Program state | `CodePlaygroundPage` + host | source, compiler status, results |

There is no global store. The only cross-cutting publication mechanism is
`src/webview/services/aiContextRegistry.ts`, which lets pages register the current
learning context (algorithm, trace step, playground code, diagnostics, complexity) for
the assistant to offer as attachable context.

### 5. Host interaction

`src/webview/utils/index.ts` wraps the VS Code API:

- `postToExtension(message)` — sends `{type, payload}`.
- `onExtensionMessage(handler)` — subscribes to `window.message`.
- `DAA_WEBVIEW_READY` is posted once on mount.

Pages call `postToExtension` directly with typed constants when a protocol exists
(playground, practice, AI); the shell uses raw strings for the three core messages.

### 6. Application-level feature composition

```mermaid
flowchart LR
  subgraph Shell
    APP[App]
    HDR[AppHeader]
  end
  subgraph Learning
    LIB[Library] --> DET[Detail]
    DET --> VIS[Visualizer]
    DET --> AN[Analyzer]
    DET --> PERF[Performance]
    DET --> CMP[Comparison]
    DET --> PG[Playground]
  end
  subgraph Assessment
    PRAC[Practice] --> QUIZ[Quiz]
    PRAC --> CHAL[Challenges]
    PRAC --> PRACT[Practicals]
    PRAC --> PROG[Progress]
  end
  subgraph Assistance
    AI[AIAssistant]
    ONB[Onboarding]
  end
  APP --> HDR
  APP --> LIB
  APP --> PRAC
  APP --> AI
  APP --> ONB
  PG -. context .-> AI
  VIS -. context .-> AI
  AN -. context .-> AI
```

### 7. Error and empty states

| State | Handling |
|---|---|
| Registry not yet loaded | Full-page loading indicator |
| Unknown algorithm detail | `AlgorithmDetail` receives `undefined`; back navigation available |
| Trace generation error | `useVisualization.error`, displayed by the visualizer |
| No visualization generator | `VisualizationEngine` returns an error string |
| Toolchain missing | Playground shows compiler status + install hint |
| No practice data | Progress shows zeroed statistics (defaults) |
| AI not configured | Assistant remains usable with local provider; settings issues listed |
| Deep link to unknown view | Ignored by allow-list |

### 8. Application architecture constraints

1. **No privileged import in the webview bundle.** Pages must not import Node modules.
2. **No direct provider calls.** All AI traffic passes through the host handler.
3. **No fabricated analysis.** Pages consume engine outputs; they do not compute
   complexity claims themselves.
4. **Theme via tokens.** Colours come from `COLORS`; exceptions are treated as debt.

## Code References

| Concern | File |
|---|---|
| Shell, routing, state | `src/webview/App.tsx` |
| Header navigation | `src/webview/components/AppHeader.tsx` |
| Layout and primitives | `src/webview/components/Layout.tsx`, `primitives.tsx` |
| Messaging wrapper | `src/webview/utils/index.ts` |
| Context publication | `src/webview/services/aiContextRegistry.ts` |
| Hooks | `src/webview/hooks/*` |
| Deep link allow-list | `src/webview/App.tsx` `OPEN_VIEW` case |

## Related Files

- `documents/10-Frontend-Architecture.md`
- `documents/13-API-Documentation.md`
- `documents/16-User-Flows.md`
- `documents/22-Component-Documentation.md`

## Dependencies

React 18, `react-dom`, VS Code webview API, pure core modules imported into the
renderer. No router, state library or CSS framework.

## Recommendations

1. Add `onboarding` (and any future view) to the `OPEN_VIEW` allow-list, or derive the
   list from the `View` union to prevent drift.
2. Replace raw string message types in `App.tsx` with shared constants.
3. Consider a route table with per-view metadata (title, parent, header item).
4. Guard pages that assume `selectedAlgorithm` with an explicit empty state.

## Future Improvements

- Browser-history integration for back/forward within the webview.
- Lazy loading of heavy pages (playground, AI) to reduce initial bundle cost.
- A typed application store if cross-page state grows further.

## See also

- [07-Software-Architecture.md](./07-Software-Architecture.md)
- [10-Frontend-Architecture.md](./10-Frontend-Architecture.md)
- [16-User-Flows.md](./16-User-Flows.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
