# 39 — Testing Strategy

## Purpose

To document the testing strategy of the repository.

## Overview

Two test layers exist: a Vitest unit suite and a VS Code extension test harness.

## Detailed Sections

### 39.1 Unit tests (`tests/unit/**`)

- Framework: Vitest (`vitest.config.ts`, include `tests/unit/**/*.test.ts(x)`).
- Coverage areas: AI, algorithms, challenges, compiler, complexity, debugging, execution, navigation, onboarding, playground, practicals, practice, progress, questions, quizzes, testing, tracing, visualization.

### 39.2 VS Code harness (`test/**`)

- `@vscode/test-cli` (`.vscode-test.mjs`, files `test/**/*.test.js`).

### 39.3 Quality gates

- `npm run check-types` (tsc --noEmit, strict, noUnusedLocals/Parameters).
- `npm run lint` (ESLint, TS + legacy config).
- CI runs type check, lint, compile, unit tests (`.github/workflows/ci.yml`).

## Code References

- `vitest.config.ts`, `.vscode-test.mjs`, `tests/unit/**`, `test/**`.

## Related Files

- [39-Testing-Strategy.md](./39-Testing-Strategy.md) (this file), [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md).

## Dependencies

- Vitest, @vscode/test-cli, TypeScript, ESLint.

## Recommendations

- Add mutation testing for counting engines.

## Future Improvements

- E2E tests via VS Code extension testing.

---

**Evidence used:** `vitest.config.ts`, `.vscode-test.mjs`, `tests/unit/**`, `.github/workflows/ci.yml`.

**Unable to determine from repository:** coverage thresholds.

---
