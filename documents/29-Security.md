# 29 — Security

## Purpose

To document the security posture of the extension as implemented in source.

## Overview

Security-relevant design decisions implemented in the repository.

## Detailed Sections

### 29.1 Webview content security policy

- `default-src 'none'; style-src 'self' 'unsafe-inline'; script-src 'nonce-…'; img-src 'self' data:` in `getWebviewContent` (`src/extension/commands/index.ts`).
- Per-load random nonce (`randomUUID()`); CSP updated per load (Phase 8 hardening).

### 29.2 AI credential handling

- API keys stored in VS Code SecretStorage only.
- Keys never sent to webview, workspace files, logs or network except to the chosen provider.

### 29.3 Consent and privacy

- `daaCompanion.ai.allowExternalContext` gates user-selected context transfer to external providers (default `false`).
- Local provider never applies the consent gate.

### 29.4 Execution sandboxing (honest limits)

- No shell execution; unique temporary working directories; minimal environment.
- Output caps; timeouts; cancellation; argument validation (Phase 5).
- Documented limitation: a timeout is not a sandbox.

## Code References

- `src/extension/commands/index.ts`, `src/core/ai/AIContextBuilder.ts`,
  `src/core/ai/providers/*`, `src/core/compiler/**`.

## Related Files

- [14-Authentication.md](./14-Authentication.md), [15-Authorization.md](./15-Authorization.md), [37-Logging.md](./37-Logging.md).

## Dependencies

- VS Code API, SecretStorage.

## Recommendations

- Add automated security review to CI.

## Future Improvements

- Optional container-based execution sandbox.

---

**Evidence used:** `src/extension/commands/index.ts`, `src/core/ai/**`.

**Unable to determine from repository:** penetration testing reports, third-party audits.

---

**Unable to determine from repository:** formal threat model documentation.
