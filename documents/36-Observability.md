# 36 — Observability

## Purpose

To document observability mechanisms implemented in the repository.

## Overview

The product is a local-first desktop extension; observability is limited to
extension-host diagnostics surfaces.

## Detailed Sections

### 36.1 Diagnostic surfaces

- `GET_DEBUG_STATE` / `DEBUG_STATE_CHANGED` messages for debugger state.
- Playground status via `GET_COMPILER_STATUS` and compiler status messages.

### 36.2 Limitations

- No centralized logging, metrics collection, tracing SDK or error reporting
  service integrated in source.

## Code References

- `src/shared/constants/index.ts`, `src/core/debugging/**`, `src/core/compiler/**`.

## Related Files

- [36-Observability.md](./36-Observability.md) (this file), [37-Logging.md](./37-Logging.md).

## Dependencies

- VS Code API.

## Recommendations

- Integrate an error-reporting sink.

## Future Improvements

- Telemetry events for learning milestones.

---

**Evidence used:** `src/shared/constants/index.ts`.

**Unable to determine from repository:** production telemetry pipeline.

---
