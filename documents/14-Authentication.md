# 14 — Authentication

## Purpose

Explain how identity and credentials are handled. The extension has **no user account
system**; the only authentication concern is the optional credential used to call an
external AI provider. This document records what exists, what does not, and the
security properties of the credential flow.

## Overview

| Authentication type | Present? | Evidence |
|---|---|---|
| User registration / password login | No | No auth module, UI, or storage |
| OAuth / OIDC / SSO | No | No auth dependency or flow |
| Session cookies / tokens | No | No server |
| Licence key / subscription | No | MIT licence; no entitlement checks |
| Third-party API key (OpenAI/Gemini) | Yes, optional | `AISecretStorage`, providers |
| Local model server | No key | `LocalLLMProvider` |
| VS Code identity | Not used | No `vscode.authentication` calls found |

Identity of the learner is implicit: the VS Code user profile owns the extension's
global state and SecretStorage. There are no profiles, roles or account recovery flows.

## Detailed sections

### 1. Credential lifecycle

```mermaid
sequenceDiagram
  participant U as User
  participant S as Settings UI
  participant H as AI message handler
  participant M as AIProviderManager
  participant SS as SecretStorage
  participant P as Provider API
  U->>S: enter API key
  S->>H: SET_API_KEY {provider, apiKey}
  H->>M: setApiKey()
  M->>SS: store('daa.ai.key.<provider>', key)
  H->>S: AI_KEY_SAVED {statuses: hasKey=true}
  Note over S: Key value never returned
  U->>H: ASK_ASSISTANT
  H->>M: resolve(provider)
  M->>SS: get key
  M-->>H: provider + key (in memory)
  H->>P: HTTPS request (Authorization header)
  P-->>H: response
```

Key properties:

1. **Write-only from the UI perspective.** The webview sends a key but never receives
   one; `AIProviderStatus` exposes only `hasKey: boolean`.
2. **Stored only in SecretStorage.** No settings, logs, workspace files or state keys.
3. **Read at request time.** `AIProviderManager.resolve` reads the key only when a
   request is made.
4. **Clearable.** `CLEAR_API_KEY` deletes the entry.
5. **Provider-scoped.** Keys are namespaced per provider id.
6. **Not validated locally.** Validation is a live probe (`TEST_PROVIDER`) or the first
   real request; errors map to `invalid-key`.

### 2. Provider authentication modes

| Provider | Requires key | Auth mechanism | External data |
|---|---|---|---|
| `local` | No | none | No |
| `local-llm` | No | none; configurable base URL | No (localhost by default) |
| `openai` | Yes | API key in provider-specific header | Yes |
| `gemini` | Yes | API key in request URL/header per adapter | Yes |

The exact header/URL construction lives in
`src/core/ai/providers/OpenAIProvider.ts` and `GeminiProvider.ts`. This document does not
reproduce secrets or invent endpoint details beyond those files.

### 3. Configuration defaults

From `DEFAULT_AI_CONFIGURATION` (`src/core/ai/types/index.ts`):

| Setting | Default | Authentication relevance |
|---|---|---|
| `provider` | `local` | No credential by default |
| `model` | `''` | Provider default |
| `temperature` | `0.4` | — |
| `maxTokens` | `1500` | — |
| `timeoutMs` | `60000` | Bounds credential-bearing requests |
| `maxContextMessages` | `12` | — |
| `maxContextCharacters` | `12000` | — |
| `useLocalResources` | `true` | — |
| `allowExternalContext` | `false` | Consent gate for user data |
| `streaming` | `true` | — |
| `localBaseUrl` | `http://localhost:11434` | No secret |

### 4. What authentication protects

| Asset | Protection |
|---|---|
| Provider account quota/billing | Key held in SecretStorage; not exposed to webview |
| User code/results | Not sent externally without consent, independent of auth |
| Local learning data | No remote auth needed; stored locally |
| Extension integrity | Marketplace signing/verification (external to repo) |

### 5. Failure handling

| Condition | Behaviour |
|---|---|
| No key for key-required provider | `validateAIConfiguration` reports issue; `not-configured` error on request |
| Invalid key | Provider error → `invalid-key` → actionable message |
| Revoked key | Same as invalid |
| Rate limit | `rate-limit` with optional retry seconds |
| Timeout | `timeout` error |
| Local server down | `network` error; local knowledge provider remains available |

### 6. Explicit non-goals

- No account creation, password storage or password reset.
- No use of VS Code's `Authentication` API.
- No organisation-level identity or role provisioning.
- No token refresh flow (API keys are static).
- No multi-user support on a shared machine beyond OS/VS Code profile isolation.

### 7. Security review notes

| Observation | Assessment |
|---|---|
| Keys are static and long-lived | Standard for provider API keys; user can clear |
| Keys transit through the webview once (user input) | Expected; webview is the input surface; CSP limits exfiltration |
| Keys are not logged | Confirmed: no logging of `apiKey` in `AISecretStorage`/handler |
| External requests include context only with consent | Confirmed in `AIService.ask` |
| Local LLM base URL is user-configurable | A user could point it at a remote host; this is an explicit user action |
| No certificate pinning | Uses platform TLS; acceptable |

## Code References

| Concern | File |
|---|---|
| Secret storage | `src/extension/services/AISecretStorage.ts` |
| Key set/clear messages | `src/extension/ai/message-handler.ts` |
| Provider resolution | `src/extension/services/AIProviderManager.ts` |
| Status shape (no secret) | `src/core/ai/types/index.ts` (`AIProviderStatus`) |
| Config validation | `src/core/ai/AIConfiguration.ts` |
| Error mapping | `src/core/ai/AIProvider.ts` (`describeProviderError`) |
| Providers | `src/core/ai/providers/*.ts` |

## Related Files

- `documents/15-Authorization.md`
- `documents/29-Security.md`
- `documents/26-Environment-Configuration.md`
- `docs/SECURITY.md`

## Dependencies

`vscode.SecretStorage` backed by the OS credential store; user-owned provider accounts;
optional local model server.

## Recommendations

1. Add a "clear all keys" action for shared machines.
2. Show the last verification result per provider in settings.
3. Add a redaction test that scans logs/state for key material.
4. Document that a custom local base URL can be remote.
5. Consider supporting VS Code's `Authentication` API only if OAuth providers are added.

## Future Improvements

- OAuth-based provider sign-in with token refresh.
- Per-workspace credential scoping.
- Key rotation reminders and health checks.

## See also

- [15-Authorization.md](./15-Authorization.md)
- [29-Security.md](./29-Security.md)
- [36-Observability.md](./36-Observability.md)
