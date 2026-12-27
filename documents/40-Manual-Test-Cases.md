# 40 — Manual Test Cases

## Purpose

To list manual test cases for features without automated coverage.

## Overview

Manual verification scenarios derived from source behaviour.

## Detailed Sections

### 40.1 Visualization

1. Open sorting algorithm detail → Visualize → play, pause, step, restart.
2. Input validation error paths (invalid array size).

### 40.2 Playground

1. Compile C with error → diagnostics shown with source line.
2. Run with timeout → status transitions.
3. Debug session start/step.

### 40.3 Practice

1. Quiz submission scoring.
2. Challenge hidden test acceptance.

### 40.4 AI assistant

1. Local provider answer without key.
2. External provider consent flow.

## Code References

- `src/webview/pages/*`, `src/extension/**`.

## Related Files

- [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md) (this file), [39-Testing-Strategy.md](./39-Testing-Strategy.md).

## Dependencies

- Local toolchain for execution tests.

## Recommendations

- Convert high-value cases to automated tests.

## Future Improvements

- Automated visual regression tests.

---

**Evidence used:** `src/webview/pages/*`, `src/extension/**`.

**Unable to determine from repository:** formal manual test plan document.

---
