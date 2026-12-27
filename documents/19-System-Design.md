# 19 — System Design

## Purpose

To describe the overall system design of the product.

## Overview

The design is a client-heavy, local-first educational application packaged as a
VS Code extension.

## Detailed Sections

### 19.1 Design principles

- Local-first: content and progress offline; AI optional and consent-gated.
- Deterministic: visualizations and counters reproducible.
- Layered: host / webview / core / shared.
- Secure by default: CSP nonce, secret storage, no shell execution.

### 19.2 Architectural decisions

| Decision | Choice | Rationale |
|---|---|---|
| Monorepo layout | single repo, folders | phased delivery |
| Build | esbuild dual bundle | fast, dual target |
| State | React hooks | simplicity for local UI state |
| Persistence | VS Code state APIs | no backend needed |

## Code References

- `esbuild.js`, `src/shared/constants/index.ts`, `src/core/storage/**`.

## Related Files

- [07-Software-Architecture.md](./07-Software-Architecture.md),
  [20-Low-Level-Design.md](./20-Low-Level-Design.md).

## Dependencies

- VS Code API.

## Recommendations

- Record ADRs for future decisions.

## Future Improvements

- Multi-window state isolation.

---

**Evidence used:** `esbuild.js`, `src/shared/constants/index.ts`.

**Unable to determine from repository:** ADR process existence.
