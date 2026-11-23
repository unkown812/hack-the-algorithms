# 08 — System Architecture

## Purpose

Describe the runtime system: processes, trust boundaries, external dependencies,
startup/shutdown behaviour and deployment topology. This complements
[07-Software-Architecture.md](./07-Software-Architecture.md), which focuses on code
structure rather than runtime topology.

## Overview

At runtime the product is a **single-user desktop system** composed of four trust
zones:

1. **VS Code workbench** — owns windows, commands, settings and the extension host.
2. **Extension host (trusted)** — Node.js process running `dist/extension.js`.
3. **Webview (presentation sandbox)** — Chromium iframe running `dist/webview.js`.
4. **External processes and services** — GCC, GDB, optional AI endpoints.

There is no server-side component, no database service, no message broker and no cron.

## Detailed sections

### 1. Runtime topology

```mermaid
flowchart TB
  subgraph Workbench[VS Code Workbench]
    UI[Editor / Command Palette / Activity Bar]
    CFG[Settings daaCompanion.ai.*]
  end
  subgraph Host[Extension Host — Node.js]
    ACT[activate]
    CMD[Command registry]
    WVP[WebviewPanel]
    HND[Playground / Practice / AI handlers]
    SEC[(SecretStorage)]
    GS[(globalState / workspaceState)]
    FS[(Workspace FS)]
  end
  subgraph Webview[Webview — Chromium sandbox]
    REACT[React SPA]
    CORE[Pure core: traces, complexity, scoring]
  end
  GCC[GCC]
  GDB[GDB]
  AI[OpenAI / Gemini / Local LLM]
  UI --> CMD
  CFG --> HND
  CMD --> WVP
  WVP <-->|postMessage| REACT
  REACT --> CORE
  HND --> GCC
  HND --> GDB
  HND --> SEC
  HND --> GS
  HND --> FS
  HND -. optional HTTPS .-> AI
```

### 2. Trust boundaries and controls

| Boundary | Direction | Data crossing | Control |
|---|---|---|---|
| Workbench → host | in-process API | commands, settings | VS Code permission model |
| host ↔ webview | `postMessage` | JSON only | CSP, no Node integration, typed protocol |
| host → GCC/GDB | process spawn | source, args, binary | `shell: false`, validated args, temp dirs |
| host → AI endpoint | HTTPS | prompt, selected context | consent gate, SecretStorage, local default |
| host → filesystem | VS Code FS API / Node FS | C sources, temp artefacts | workspace/global storage locations |
| webview → network | none | — | CSP `default-src 'none'` |

The webview cannot reach the network directly: the CSP forbids it, and no
`acquireVsCodeApi` bridge exposes `fetch` for provider calls.

### 3. Process and lifecycle model

```mermaid
stateDiagram-v2
  [*] --> Inactive
  Inactive --> Active: activation event
  Active --> Active: command / view interaction
  Active --> PanelOpen: openDashboard
  PanelOpen --> Active: panel disposed
  Active --> Inactive: extension host shutdown
  PanelOpen --> PanelOpen: reveal / deep link
```

| Event | Behaviour |
|---|---|
| Activation | Registers commands and tree provider only; no panel created, no toolchain probe |
| First dashboard command | Detects nothing eagerly; creates panel; webview requests data |
| Webview startup | Posts `DAA_WEBVIEW_READY`; host flushes queue |
| Panel dispose | `dashboardPanel = undefined`; handlers disposed via subscriptions |
| Deactivation | Empty `deactivate()`; no explicit cleanup |

Toolchain detection is performed lazily by the playground/practice services when
needed (`detectCompiler()`), not during activation.

### 4. Concurrency model

- The extension host is single-threaded but asynchronous. Compilation uses `spawnSync`
  (blocking the host for up to 60 s), while execution uses `spawn` (non-blocking).
- `ProcessManager.run` resolves on close, timeout or cancellation; a 50 ms poll checks
  an abort flag.
- `BenchmarkRunner` yields between trials so the webview can repaint and cancel.
- AI requests use `AbortController`; cancellation is keyed by `requestId`.
- Multiple panels are not supported: one singleton dashboard panel is created and
  revealed.

**Risk:** synchronous compilation can block other extension work. It is bounded and
usually short, but is a scalability concern for large sources (see
[30-Performance.md](./30-Performance.md)).

### 5. External dependencies

| Dependency | Required | Detection | Failure behaviour |
|---|---|---|---|
| VS Code ≥ 1.85 | Yes | engine check | Extension will not install/activate |
| Node.js runtime | Yes (inside VS Code) | — | — |
| GCC | For playground/challenges | candidate paths + `--version` + smoke test | actionable diagnostic, feature disabled |
| GDB | For debugging | executable path/platform | `GDBError`, session ends cleanly |
| Network | Optional (AI) | request failure | actionable error; offline features unaffected |
| Local LLM server | Optional | configurable base URL | connection error surfaced in settings |

### 6. Data at rest

| Store | Location | Sensitivity | Encryption |
|---|---|---|---|
| Learning data | VS Code global state | Learning behaviour | VS Code-managed |
| Program sources | `.daa-playground/programs` in workspace | User code | Filesystem permissions |
| Execution history | Global state | Inputs/outputs of student programs | VS Code-managed |
| AI keys | SecretStorage | High | OS keychain via VS Code |
| Question drafts | Host service state | Low | VS Code-managed |

### 7. Deployment topology

```mermaid
flowchart LR
  DEV[Developer machine] -->|npm ci / compile / test| VSIX[.vsix artefact]
  VSIX -->|vsce publish| MKT[VS Code Marketplace]
  MKT -->|install| USER[User VS Code]
  VSIX -->|manual install| USER
  USER --> LOCAL[Local toolchain + optional APIs]
```

There is no infrastructure to provision. The only remote dependency in the release
path is the Marketplace publisher account.

### 8. Environment separation

| Environment | Exists? | Notes |
|---|---|---|
| Local development | Yes | `npm run watch`, VS Code launch config |
| CI | Yes | Ubuntu + Node 22 |
| Staging | No | No server component |
| Production | Marketplace distribution | Same bundle as CI artefact |
| Sandbox | No | Execution relies on OS user + timeout |

### 9. System-level failure scenarios

| Scenario | Expected system behaviour |
|---|---|
| Extension host restarts | Webview is destroyed; local state persists in VS Code state |
| Webview reloads (developer tools) | New handshake; queued deep link may be lost if not re-issued |
| GCC path invalid | Compilation returns `diag-no-compiler`; no crash |
| Program forks children | Process group killed on POSIX; `taskkill /T` on Windows |
| GDB hangs | 15 s command timeout; `stop()` escalates to SIGKILL |
| AI endpoint slow | Configurable timeout (default 60 s); abort supported |
| State file corrupted | Defaults merged; extension continues |

## Code References

| Concern | File |
|---|---|
| Activation | `src/extension/extension.ts` |
| Panel creation, CSP, routing | `src/extension/commands/index.ts` |
| Toolchain detection | `src/core/compiler/CompilerDetector.ts` |
| Process control | `src/core/execution/ProcessManager.ts` |
| GDB lifecycle | `src/core/debugging/GDBAdapter.ts` |
| State | `src/core/storage/LearningDataStore.ts`, `src/extension/services/program-storage.ts` |
| Secrets | `src/extension/services/AISecretStorage.ts` |
| AI abort | `src/extension/ai/message-handler.ts` |

## Related Files

- `package.json` (engines, activation, contributes)
- `.vscodeignore`
- `docs/SECURITY.md`
- `documents/26-Environment-Configuration.md`
- `documents/29-Security.md`

## Dependencies

VS Code runtime, Node.js built-ins, GCC/GDB, optional HTTP clients implemented with
platform `fetch`/`https` in provider modules. No OS-specific service managers.

## Recommendations

1. Replace `spawnSync` compilation with an asynchronous child process to avoid host
   stalls.
2. Add a panel registry if multi-panel support is ever desired.
3. Surface toolchain status in the UI before the user attempts compilation.
4. Document the webview reload behaviour for queued deep links.

## Future Improvements

- Optional sandboxed execution (container/WASM) behind a setting.
- Multi-root workspace awareness for program storage.
- Health-check command that verifies GCC/GDB/AI connectivity in one place.

## See also

- [07-Software-Architecture.md](./07-Software-Architecture.md)
- [09-Application-Architecture.md](./09-Application-Architecture.md)
- [29-Security.md](./29-Security.md)
- [38-Monitoring.md](./38-Monitoring.md)
