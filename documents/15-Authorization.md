# 15 — Authorization

## Purpose

Describe authorization in a product with no user accounts: which components may perform
which operations, how the webview is constrained, how user consent gates data sharing,
and what capability boundaries exist around code execution and AI.

## Overview

Authorization is **capability-based and process-boundary-based**, not role-based:

| Principal | Capabilities | Restrictions |
|---|---|---|
| VS Code user | Install, configure, run commands, edit code | OS permissions; workspace trust |
| Extension host | Commands, FS, processes, secrets, state | Only what VS Code APIs permit |
| Webview | Render UI, call pure core, `postMessage` | No Node, no direct network (CSP) |
| Executed student program | Run as the user with sanitised env | Timeout/output caps only — **not a sandbox** |
| AI provider | Receive prompt/context | Only selected context, only with consent |

There are no roles, permissions tables, ACLs, tenants or admin actions.

## Detailed sections

### 1. Trust model

```mermaid
flowchart LR
  USER[User] -->|trusts| EXT[Extension publisher]
  USER -->|runs| PROG[Student C program]
  EXT -->|can execute| PROG
  EXT -->|holds| SECRET[API keys]
  WV[Webview] -->|requests only| EXT
  EXT -->|filtered context| AI[External AI]
  PROG -. same OS user .-> FS[(Files)]
```

The extension is trusted code. The webview is treated as a presentation surface that
must not be able to escalate. Student programs are untrusted in principle but execute
with the user's privileges; the product documents this limitation rather than pretending
to isolate them.

### 2. Component capability matrix

| Operation | Host | Webview | Core (pure) | Student program |
|---|---|---|---|---|
| Read/write workspace files | Yes (VS Code FS) | No | No | Indirect via OS |
| Spawn GCC/GDB | Yes | No | No | No |
| Spawn student binary | Yes | No | No | — |
| Read SecretStorage | Yes | No | No | No |
| Access `globalState` | Yes | No | No | No |
| Network to AI provider | Yes | No (CSP) | No | Not prevented by extension |
| Compute traces/complexity | Yes | Yes | Yes | No |
| Persist learning data | Yes | Requests only | No | No |

### 3. Webview containment

| Control | Implementation |
|---|---|
| No Node integration | Browser IIFE bundle; no `require` |
| CSP | `default-src 'none'`; script only with per-load nonce |
| Resource roots | `dist/`, `media/`, `resources/` only |
| Theme variables | Read-only CSS custom properties |
| Message surface | Explicit allow-list of types; unknown ignored |
| Secret exposure | Status booleans only |

The webview can still send arbitrary message strings, but the host only acts on known
types. Payloads are cast, not validated, so a compromised webview could attempt malformed
payloads; downstream services generally guard with defaults, but this is a hardening
opportunity.

### 4. Consent-based data sharing

The single authorization decision in the product is whether **user-selected context** may
leave the machine.

```mermaid
flowchart TD
  REQ[Ask assistant] --> BUILD[AIContextBuilder]
  BUILD --> EXT{External provider?}
  EXT -->|No| SEND[Send all built context]
  EXT -->|Yes| CONSENT{allowExternalContext?}
  CONSENT -->|Yes| SEND
  CONSENT -->|No| FILTER[Keep documentation only]
  FILTER --> SEND2[Send filtered context]
  SEND --> RES
  SEND2 --> RES[AIResponse + contextWithheld flag]
```

Rules in `AIService.ask`:

1. Context items of kind `documentation` are bundled material and may ground an external
   answer without consent.
2. Any other kind (`algorithm`, `code`, `visualization`, `diagnostics`, `execution`,
   `complexity`, `question`, `progress`) is withheld unless
   `allowExternalContext === true`.
3. A withheld context sets `contextWithheld = true`, and truncation is not reported for
   it (so the user is not misled).
4. The local and local-LLM providers are considered non-external and receive context.

The user attaches context explicitly in the UI; nothing is attached automatically.
`includeProgress` causes a locally computed summary to be added to the selection.

### 5. Workspace trust

The repository does **not** declare `capabilities.untrustedWorkspaces` in
`package.json`, and no `vscode.workspace.isTrusted` checks were found. Consequently:

- The extension can compile and run code in an untrusted workspace if the user invokes
  it.
- VS Code's Restricted Mode may still block terminal/task execution, but the extension
  uses its own `child_process` calls, which are not governed by task trust.

This is a hardening gap. A future version should declare unsupported/limited untrusted
workspace behaviour and check `isTrusted` before executing programs.

### 6. Execution authorization

| Gate | Present? |
|---|---|
| User explicitly clicks Compile/Run | Yes |
| Automatic execution on open | No (explicitly avoided) |
| Elevated privileges | No — never requests admin/sudo |
| Shell interpreter | No — `shell: false` |
| Argument allow-list | Yes — forbidden patterns rejected |
| Working directory isolation | Unique temp directory |
| Environment minimisation | Yes |
| Resource limits | Timeout + output cap |
| OS sandbox | No |
| Container/VM | No |
| Workspace trust gate | No |
| Confirmation for untrusted code | No |

`validateExtraArgs` rejects `-o`, `-wrapper`, `-specs=`, `-fplugin`, `-B`, `@response`
files and shell metacharacters (`; & | \` $ < >`).

### 7. Data access boundaries

| Data | Who may read | Who may write |
|---|---|---|
| `daa.learningData` | Host services | `LearningDataStore` via `PracticeService` |
| Program files | Host; user via editor | `VSCodeProgramStorage` |
| Test cases | Host | `VSCodeProgramStorage` |
| History | Host | `VSCodeProgramStorage` |
| AI keys | `AIProviderManager` only | `AISecretStorage` only |
| Question drafts | AI handler/host services | `QuestionDraftService` / approval service |

The webview never reads persisted state directly; it requests views over the protocol.

### 8. Authorization failure modes

| Attempt | Outcome |
|---|---|
| Webview imports `vscode` | Build/runtime failure; not possible in browser bundle |
| Webview calls provider directly | Blocked by CSP (no connect-src) |
| Command run without selection | Information message, no request |
| Request external AI without key | `not-configured` issue and error |
| Share code without consent | Context withheld; user notified |
| Run code with dangerous flag | `CompilerArgumentError` with rejected argument |
| Run code from untrusted workspace | **Allowed** (gap) |
| Read key from webview | Not available; status only |

## Code References

| Concern | File |
|---|---|
| Message allow-lists | `src/extension/commands/index.ts` |
| CSP/resource roots | `src/extension/commands/index.ts` (`getWebviewOptions`, `getWebviewContent`) |
| Consent filter | `src/core/ai/AIService.ts` (`contextWithheld`) |
| Context kinds | `src/core/ai/types/index.ts` (`AIContextKind`) |
| Execution restrictions | `src/core/compiler/GCCCompiler.ts`, `src/core/execution/ProcessManager.ts` |
| Secret access | `src/extension/services/AISecretStorage.ts` |
| Command selection gate | `src/extension/commands/index.ts` (`getSelectedCode`) |

## Related Files

- `documents/14-Authentication.md`
- `documents/29-Security.md`
- `documents/41-Risk-Assessment.md`
- `docs/SECURITY.md`

## Dependencies

VS Code webview security model, CSP, SecretStorage, OS process permissions. No policy
engine or authorization library.

## Recommendations

1. Add `capabilities.untrustedWorkspaces` and gate execution on
   `vscode.workspace.isTrusted`.
2. Validate inbound payloads before they reach services.
3. Show a first-run explanation of what runs locally and what may be sent externally.
4. Add a per-provider "external data" indicator in the assistant UI.
5. Consider an explicit confirmation before the first execution of code the user did not
   author (e.g., pasted challenge code).

## Future Improvements

- Optional sandboxed execution (WASM/container) for untrusted code.
- Granular context consent (per item, remembered choices).
- Organisation policy support if classroom deployments emerge.

## See also

- [14-Authentication.md](./14-Authentication.md)
- [29-Security.md](./29-Security.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
