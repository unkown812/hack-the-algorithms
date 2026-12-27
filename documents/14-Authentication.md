# 14 — Authentication

## Purpose

To document authentication behavior of the extension and AI assistant.

## Overview

Authentication is layered:

1. **VS Code authentication** inherits the host user session (no custom auth).
2. **AI provider authentication** uses VS Code SecretStorage keys, entered via
   settings; never transmitted to webview.

## Detailed Sections

### 14.1 AI provider authentication

- `SET_API_KEY`, `CLEAR_API_KEY`, `SAVE_AI_CONFIG` messages.
- `AI_KEY_SAVED` / `AI_STATUS` responses; secret values never included in payloads.
- Provider registry resolves keys at request time.

### 14.2 Local/offline mode

- Default provider `local` (bundled verified learning resources, no key).
- `local-llm` uses local server base URL (`daaCompanion.ai.localBaseUrl`,
  default `http://localhost:11434`).

### 14.3 Session

Unable to determine from repository: no user accounts; sessions are per VS Code
window (conversations stored locally).

```mermaid
sequenceDiagram
    participant W as Webview
    participant H as Extension Host
    participant P as AI Provider
    W->>H: ASK_ASSISTANT
    H->>H: AIContextBuilder consent filter
    H->>P: completion request
    P-->>H: AI_RESPONSE
    H-->>W: AI_RESPONSE
```

## Code References

- `src/core/ai/AIProvider.ts`, `src/core/ai/AIService.ts`, `src/core/ai/providers/*`,
  `src/webview/components/ai/AIProviderSettings.tsx`.

## Related Files

- [15-Authorization.md](./15-Authorization.md), [29-Security.md](./29-Security.md).

## Dependencies

- VS Code SecretStorage API.

## Recommendations

- Consider token rotation guidance for OpenAI/Gemini keys.

## Future Improvements

- OAuth device flow for hosted providers.

---

**Evidence used:** `src/core/ai/**`, `package.json` (`daaCompanion.ai.*`).

**Unable to determine from repository:** identity providers, MFA, session expiry policy.
