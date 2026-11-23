# 11 — Backend Architecture

## Purpose

Document the "backend" of this product: the VS Code extension host. It covers the
composition root, command layer, message handlers, service adapters, persistence,
process execution and lifecycle. There is no HTTP server; the host is the trusted
compute tier.

## Overview

`src/extension` is a thin privileged adapter over `src/core`. It is bundled as CommonJS
for Node 18 with `vscode` externalised. Responsibilities:

- Register commands, menus and the Activity Bar view.
- Own the singleton webview panel and its CSP/HTML.
- Route webview messages to phase-specific handlers.
- Perform filesystem, process and secret operations.
- Persist learning data and program artefacts.

## Detailed sections

### 1. Module map

| Module | Responsibility |
|---|---|
| `extension.ts` | Activation/deactivation; calls register functions |
| `commands/index.ts` | 12 commands, panel lifecycle, HTML/CSP, core routing, export dialog |
| `providers/index.ts` | `TreeDataProvider` for Algorithm Explorer |
| `playground/message-handler.ts` | Playground protocol → services |
| `practice/message-handler.ts` | Practice protocol → `PracticeService` |
| `ai/message-handler.ts` | AI protocol, provider manager, drafts, advice |
| `services/AIProviderManager.ts` | Provider registry, config, key status, test |
| `services/AISecretStorage.ts` | SecretStorage wrapper |
| `services/ApprovedQuestionService.ts` | Approved draft questions shared with practice |
| `services/algorithm-service.ts` | Registry access helper |
| `services/program-storage.ts` | Program files, test cases, execution history |

### 2. Command layer

| Command | Handler | Opens |
|---|---|---|
| `daa-companion.openDashboard` | `openDashboard()` | dashboard |
| `daa-companion.openAlgorithmLibrary` | `openDashboard(context,'library')` | library |
| `daa-companion.openPractice` | `openDashboard(context,'practice')` | practice |
| `daa-companion.openAIAssistant` | `openDashboard(context,'ai-assistant')` | assistant |
| `daa-companion.openOnboarding` | `openDashboard(context,'onboarding')` | onboarding |
| `daa-companion.ai.explainSelection` | editor action `explain` | assistant + code |
| `daa-companion.ai.explainFunction` | `function` | assistant + code |
| `daa-companion.ai.generatePseudocode` | `pseudocode` | assistant + code |
| `daa-companion.ai.findBugs` | `bugs` | assistant + code |
| `daa-companion.ai.suggestImprovements` | `improve` | assistant + code |
| `daa-companion.ai.explainComplexity` | `complexity` | assistant + code |
| `daa-companion.ai.generateDocumentation` | `document` | assistant + code |

Editor commands read `getSelectedCode()` from the active editor; if the selection is
empty they show an information message instead of sending anything.

### 3. Panel lifecycle and CSP

```mermaid
sequenceDiagram
  participant CMD as commands/index.ts
  participant P as WebviewPanel
  participant H as Handlers
  CMD->>P: createWebviewPanel(WEBVIEW_VIEW_TYPE)
  CMD->>P: webview.html (CSP + nonce + dist/webview.js)
  CMD->>H: construct handlers
  P-->>CMD: DAA_WEBVIEW_READY
  CMD->>P: flush pending messages
  P-->>CMD: message
  CMD->>H: route by message set
  H-->>P: postDashboardMessage(response)
  P-->>CMD: onDidDispose
  CMD->>CMD: dashboardPanel = undefined
```

The HTML sets:

```
default-src 'none';
style-src 'self' 'unsafe-inline';
script-src 'nonce-<uuid>';
img-src 'self' data:;
```

Resource roots are limited to `dist/`, `media/` and `resources/`.

### 4. Message routing

`commands/index.ts` defines three `Set<string>` values mirroring the shared protocol
constants. Core messages are handled inline; everything else is delegated:

| Set | Handler | Construction |
|---|---|---|
| `PLAYGROUND_MESSAGE_SET` | `PlaygroundMessageHandler` | per panel |
| `PRACTICE_MESSAGE_SET` | `PracticeMessageHandler` | per panel, with approved-question supplier |
| `AI_MESSAGE_SET` | `AIMessageHandler` | per panel, shared `ApprovedQuestionService` |

Unknown types fall through silently. Responses are posted through
`postDashboardMessage`, which queues while the panel is unavailable and flushes after
readiness.

### 5. Persistence adapters

#### 5.1 Learning data

The practice handler constructs a `LearningDataStore` with a VS Code persistence
adapter backed by `context.globalState['daa.learningData']`. The store merges defaults
on read (`normalizeLearningData`) and writes a versioned object.

#### 5.2 Program storage

`VSCodeProgramStorage` implements `ProgramStorage`:

| Data | Location | API |
|---|---|---|
| Program source | `<workspace>/.daa-playground/programs/<id>.c` or global storage | `workspace.fs` |
| Program index | `workspaceState['daa.playground.programs']` | `workspaceState` |
| Test cases | `workspaceState['daa.playground.testCases']` | `workspaceState` |
| Execution history | `globalState['daa.playground.history']` (max 50) | `globalState` |

Program ids are sanitised (`[^a-zA-Z0-9._-]` → `_`) before becoming filenames.

#### 5.3 AI credentials and configuration

- Keys: `SecretStorage['daa.ai.key.<provider>']`.
- Configuration: VS Code settings `daaCompanion.ai.*`, read/merged by
  `AIProviderManager`.
- The webview receives `AIProviderStatus` (hasKey boolean), never the key.

### 6. Process execution adapters

| Adapter | Mode | Blocks host? | Limits |
|---|---|---|---|
| `GCCCompiler.compile` | `spawnSync` | Yes (≤ 60 s) | argument validation, temp dir |
| `ProcessManager.run` | `spawn` | No | timeout 250–60,000 ms, output ≤ 4 MiB |
| `GDBAdapter.start` | `spawn` | No | 15 s command timeout, SIGKILL fallback |
| `CompilerDetector` | `spawnSync --version` | Briefly | candidate paths only |

Compilation and execution use unique temp directories (`daa-build-*`, `daa-run-*`) and
`shell: false`. Execution passes a sanitised environment and detaches on POSIX for
process-group termination.

### 7. AI provider manager

`AIProviderManager` is the only component that resolves credentials:

```mermaid
flowchart LR
  HND[AI message handler] --> MGR[AIProviderManager]
  MGR --> CFG[VS Code settings]
  MGR --> SEC[AISecretStorage]
  MGR --> REG[ProviderRegistry]
  MGR -->|resolve(id)| ACCESS[provider + key]
  ACCESS --> SVC[AIService]
```

`getStatuses()` returns metadata only. `saveConfiguration()` merges and clamps values
through `mergeAIConfiguration`. `testProvider()` sends a probe request.

### 8. Error handling policy

| Layer | Behaviour |
|---|---|
| Command | User-visible `showInformationMessage` for missing selection |
| Message handler | try/catch → typed `*_ERROR` response |
| AI | `AIProviderError` → human-readable `describeProviderError` |
| Compiler | Failed compilation is a normal result with diagnostics |
| Execution | Status enum (`success`, `compile-error`, `runtime-error`, `timeout`, `cancelled`) |
| GDB | `GDBError`; session teardown; no invented state |
| Storage | Normalisation prevents corrupt state from throwing |

There is no global error boundary in the host. An unexpected throw inside a handler is
caught by that handler; an activation throw would surface as an extension error.

### 9. Shutdown

`deactivate()` is empty. Disposables registered in `context.subscriptions` handle
command, provider and panel cleanup. Long-running child processes are expected to be
finished or killed by their own services; there is no explicit global kill on
deactivation.

### 10. Backend constraints

- One panel only (singleton).
- No multi-root program storage selection; the first workspace folder is used.
- No server, job queue or scheduled work.
- Compilation blocks the host.
- The host trusts the bundled webview code; the CSP is defence-in-depth, not a sandbox
  against a compromised extension.

## Code References

| Concern | File |
|---|---|
| Activation | `src/extension/extension.ts` |
| Commands/panel/CSP/routing | `src/extension/commands/index.ts` |
| Explorer | `src/extension/providers/index.ts` |
| Playground protocol | `src/extension/playground/message-handler.ts` |
| Practice protocol | `src/extension/practice/message-handler.ts` |
| AI protocol | `src/extension/ai/message-handler.ts` |
| Provider manager | `src/extension/services/AIProviderManager.ts` |
| Secrets | `src/extension/services/AISecretStorage.ts` |
| Storage | `src/extension/services/program-storage.ts` |
| Learning store | `src/core/storage/LearningDataStore.ts` |

## Related Files

- `documents/13-API-Documentation.md`
- `documents/26-Environment-Configuration.md`
- `documents/29-Security.md`
- `documents/37-Logging.md`

## Dependencies

`vscode` API, Node built-ins (`child_process`, `fs`, `os`, `path`, `crypto`), core
services, GCC/GDB, optional AI HTTP endpoints.

## Recommendations

1. Extract per-phase registration to remove the growing central switch.
2. Make compilation asynchronous.
3. Add a disposal test that asserts handlers and child processes are released.
4. Add a `deactivate()` that terminates any live sessions.
5. Consolidate the two question services into one clearly named store.

## Future Improvements

- Multi-panel support with per-panel state.
- Workspace-trust-aware gating of execution.
- A health-check command for toolchain and provider status.
- Structured diagnostic channel for support bundles.

## See also

- [08-System-Architecture.md](./08-System-Architecture.md)
- [13-API-Documentation.md](./13-API-Documentation.md)
- [20-Low-Level-Design.md](./20-Low-Level-Design.md)
- [29-Security.md](./29-Security.md)
