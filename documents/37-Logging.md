# 37 — Logging

## Purpose

To document logging behavior in the repository.

## Overview

Logging is implemented through standard console/output mechanisms and VS Code
output channels where present; no structured logging framework is used.

## Detailed Sections

### 37.1 Mechanisms

- `console` usage permitted (`no-console` off in ESLint config).
- Potential `vscode.OutputChannel` usage for host diagnostics.

### 37.2 Format

- Unable to determine from repository: no structured log format specification found.

## Code References

- `eslint.config.mjs`, `src/`.

## Related Files

- [37-Logging.md](./37-Logging.md) (this file), [36-Observability.md](./36-Observability.md).

## Dependencies

- VS Code API.

## Recommendations

- Adopt structured logging format.

## Future Improvements

- Log redaction for AI payloads.

---

**Evidence used:** `eslint.config.mjs`, source scan.

**Unable to determine from repository:** log retention or shipping strategy.
