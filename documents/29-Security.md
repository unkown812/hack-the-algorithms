# 29 — Security

## Purpose

Document the security posture of the extension: assets, threat model, implemented
controls, residual risks and recommended hardening. This is an engineering assessment
based on code inspection, not a formal penetration test.

## Overview

The extension has three security-sensitive surfaces:

1. **Local code execution** — compiling and running arbitrary C as the user.
2. **Webview isolation** — rendering UI while preventing escalation.
3. **AI data sharing** — optional outbound prompts containing user-selected context.

Credentials are a fourth surface, mitigated by SecretStorage.

## Detailed sections

### 1. Assets

| Asset | Sensitivity | Location |
|---|---|---|
| Provider API keys | High | SecretStorage |
| User source code | Medium–High | Workspace/temp |
| Execution input/output | Medium | Temp/state |
| Learning progress | Low–Medium | globalState |
| Extension integrity | High | VSIX/Marketplace |
| User machine | High | OS |

### 2. Threat model (STRIDE-oriented)

| Threat | Vector | Mitigation | Residual |
|---|---|---|---|
| Spoofing provider | Malicious base URL / DNS | TLS by platform; user-configurable local URL | User can point local URL remotely |
| Tampering with state | Corrupt/edited state | Normalisation; no executable data | Low |
| Repudiation | No audit trail | No telemetry | Cannot investigate misuse |
| Information disclosure (secrets) | Webview/log leakage | SecretStorage; status-only responses; no key logging | Low |
| Information disclosure (code) | External AI | Consent gate; documentation-only without consent | User can enable consent |
| Denial of service | Runaway program | Timeout, output cap, process-tree kill | CPU/memory spikes within timeout |
| Elevation of privilege | Shell injection | `shell: false`, arg validation, temp dirs | Native code still runs as user |
| Supply chain | Dependencies | Few runtime deps; lockfile | 4 unused declared deps; no audit in CI |
| Prompt injection | Retrieved/AI content | Validator flags fabricated claims; no tool execution from AI | Model may still be manipulated |
| Workspace trust bypass | Untrusted repo | None | **Open gap** |

### 3. Implemented controls

#### 3.1 Webview

| Control | Implementation |
|---|---|
| CSP | `default-src 'none'; style-src 'self' 'unsafe-inline'; script-src 'nonce-<uuid>'; img-src 'self' data:` |
| Nonce | `randomUUID()` per HTML load |
| Resource roots | `dist`, `media`, `resources` only |
| Node integration | None (browser IIFE) |
| Message surface | Known-type router |
| Secret exposure | `AIProviderStatus.hasKey` only |

#### 3.2 Process execution

| Control | Implementation |
|---|---|
| No shell | `shell: false` for compile, run, GDB, kill |
| Argument validation | Forbidden flags and metacharacters rejected |
| Working directory | Unique `mkdtemp` per run |
| Environment | Allow-list (`PATH`, `HOME`, `TMP*`, `SHELL`, `LANG`, etc.) plus `LC_ALL=C` |
| Output cap | 256 KiB default, 4 MiB max |
| Timeout | 5 s default, 60 s max for run; 60 s compile |
| Process tree | `taskkill /T /F` on Windows; process group + SIGKILL on POSIX |
| Explicit invocation | No automatic run on file open |

#### 3.3 Credentials

- Stored only in `SecretStorage`.
- Scoped per provider.
- Never posted to the webview.
- Read only at request time.
- Clearable.

#### 3.4 AI privacy

- Default provider is local (no network).
- Context must be explicitly selected.
- External providers receive only `documentation` context unless
  `allowExternalContext` is true.
- Withholding is disclosed to the user.

#### 3.5 Network

- No `connect-src` in the CSP; the webview cannot call providers.
- Only the host performs outbound requests.
- Provider endpoints are fixed by adapter except the configurable local base URL.

### 4. Execution security: honest limitations

> **A timeout is not a sandbox.**

A compiled program runs as the user and can:

- Read/write any file the user can access.
- Open network connections.
- Spawn additional processes (killed only if still in the tracked tree).
- Consume CPU/memory until the timeout.
- Modify the workspace.

Controls reduce accidental damage and runaway output; they do not provide isolation.
Recommended for untrusted code: container, VM, restricted OS account, or OS sandbox.
The README and `docs/SECURITY.md` already state this limitation; it should also appear
in Marketplace copy.

### 5. Prompt-injection and AI output risk

The AI layer does not execute tools or code. Risks are:

| Risk | Control |
|---|---|
| Fabricated "I ran your code and got…" | `AIResponseValidator` flags unverified claims |
| Injected instructions in attached code | System prompt constrains task; validator warns |
| Harmful advice | Educational domain; user judgement required |
| Secret exfiltration via prompt | Only selected context is sent; keys are never included |
| Malicious markdown links | Custom renderer; link handling should be reviewed |

The validator is heuristic, not a guarantee. Treat AI answers as generated content.

### 6. Dependency and supply chain

| Item | State |
|---|---|
| Lockfile | `package-lock.json` present |
| Runtime dependencies | React, React DOM (used); d3, recharts, lucide-react, tailwindcss (unused) |
| Dev dependencies | Build/test/lint tools |
| Overrides | `diff ^8.0.4`, `serialize-javascript ^7.0.6` |
| Audit in CI | Absent |
| SBOM | Absent |
| Signature verification | Not implemented |

Removing unused dependencies reduces attack surface and install size.

### 7. Data protection

| Data | At rest | In transit |
|---|---|---|
| Learning data | VS Code state (OS profile) | Never leaves |
| Program code | Files/temp | Only if attached with consent |
| AI requests | Not persisted by extension | TLS to provider |
| Keys | OS keychain via VS Code | Auth header to provider |

No encryption is implemented by the extension itself.

### 8. Security-relevant configuration

| Setting | Secure default | Risk if changed |
|---|---|---|
| `provider` | `local` | External data egress |
| `allowExternalContext` | `false` | Code/results shared |
| `localBaseUrl` | localhost | Could target remote host |
| execution timeout | 5 s | Longer DoS window |
| output cap | 256 KiB | Memory pressure |

### 9. Security testing performed (repository evidence)

| Test | File |
|---|---|
| Compiler argument rejection | `tests/unit/compiler/compiler.test.ts` |
| Execution limits/timeout | `tests/unit/execution/execution.test.ts` |
| AI privacy/consent | `tests/unit/ai/context-service.test.ts`, `providers.test.ts` |
| Secret handling | AI provider/status tests |
| Normalisation of corrupt data | `tests/unit/progress/progress-and-storage.test.ts` |

No dedicated security test suite or penetration test is present.

### 10. Residual risk register

| ID | Risk | Severity | Status |
|---|---|---|---|
| SEC-1 | No sandbox for executed code | High | Accepted, documented |
| SEC-2 | No workspace-trust gating | Medium–High | Open |
| SEC-3 | Inbound payloads cast, not validated | Medium | Open |
| SEC-4 | Unused dependencies | Low–Medium | Open |
| SEC-5 | No dependency audit/SAST | Medium | Open |
| SEC-6 | Custom markdown/link rendering | Low–Medium | Needs review |
| SEC-7 | Local LLM URL can be remote | Low | User-controlled |
| SEC-8 | Conversation data in memory only | Low | Privacy-positive, availability risk |
| SEC-9 | No security policy/SECURITY.md at repository root | Low | Contribution risk |

### 11. Hardening recommendations (priority order)

1. Declare `capabilities.untrustedWorkspaces` and gate execution on
   `workspace.isTrusted`.
2. Add runtime validation for all inbound messages.
3. Add `npm audit` and CodeQL to CI.
4. Remove unused dependencies.
5. Add a root `SECURITY.md` with disclosure instructions.
6. Review `AIMarkdown` for safe link handling and HTML escaping.
7. Consider an opt-in sandboxed run mode.
8. Add a redaction test for logs/state.
9. Add a "delete all local data" action.

## Code References

| Control | File |
|---|---|
| CSP/nonce/resource roots | `src/extension/commands/index.ts` |
| Arg validation | `src/core/compiler/GCCCompiler.ts` |
| Process limits/sanitised env | `src/core/execution/ProcessManager.ts`, `ExecutionConfig.ts` |
| Consent filter | `src/core/ai/AIService.ts` |
| Secret storage | `src/extension/services/AISecretStorage.ts` |
| Response validation | `src/core/ai/AIResponseValidator.ts` |
| State normalisation | `src/core/storage/LearningDataStore.ts` |

## Related Files

- `docs/SECURITY.md`
- `documents/14-Authentication.md`
- `documents/15-Authorization.md`
- `documents/41-Risk-Assessment.md`
- `documents/43-Known-Issues.md`

## Dependencies

VS Code security model, CSP, SecretStorage, OS permissions, TLS.

## Recommendations

Implement the nine hardening items above; the first two are release-blocking for a
public stable release that advertises code execution.

## Future Improvements

- Sandboxed execution (container/WASM).
- Signed releases and SBOM.
- Automated dependency and secret scanning.
- A formal threat-model review per release.

## See also

- [15-Authorization.md](./15-Authorization.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
- [42-Technical-Debt.md](./42-Technical-Debt.md)
