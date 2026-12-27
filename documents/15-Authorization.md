# 15 — Authorization

## Purpose

To document authorization behavior within the product (feature permissions,
consent gates, AI context permissions).

## Overview

Authorization concerns in the repository are expressed as:

- **AI context consent:** users must explicitly allow sending user-selected context
  (code, execution results, diagnostics, progress) to an external provider via
  `daaCompanion.ai.allowExternalContext` (default `false`). The local provider
  never applies the consent gate.
- **Editor command scoping:** AI editor commands appear under the editor context
  menu (`editor/context`, groups `algoswine@1` … `algoswine@7`) and only run when the
  AI assistant view is ready (post-`DAA_WEBVIEW_READY` queueing, Phase 8 fix).
- **Feature availability:** AI features degrade gracefully; the extension remains
  fully usable without any AI configuration.

## Detailed Sections

### 15.1 Permission matrix (as implemented)

| Capability | Condition |
|---|---|
| AI chat / tutor | Provider configured (`local` default) |
| External AI context transfer | `daaCompanion.ai.allowExternalContext = true` |
| AI editor commands | Editor selection present; webview ready |
| Debugging | User-initiated only; GDB session in host |

### 15.2 Authorization rules

- No server-side authorization; authorization is local consent + editor context.
- AI keys are written to SecretStorage only, scoped to the extension.

```mermaid
flowchart TD
    A[User context selected] --> B{allowExternalContext?}
    B -- false --> C[Local provider only]
    B -- true --> D[External provider]
    C --> E[AI_RESPONSE]
    D --> E
```

## Code References

- `src/core/ai/AIContextBuilder.ts`, `src/webview/components/ai/AIProviderSettings.tsx`,
  `package.json` (`contributes.menus`, `contributes.configuration`).

## Related Files

- [14-Authentication.md](./14-Authentication.md), [29-Security.md](./29-Security.md).

## Dependencies

- VS Code SecretStorage, webview messaging.

## Recommendations

- Add per-conversation opt-in for external context.

## Future Improvements

- Role-based content tiers (free/premium learning paths).

---

**Evidence used:** `src/core/ai/AIContextBuilder.ts`, `package.json`.

**Unable to determine from repository:** organizational RBAC requirements.
