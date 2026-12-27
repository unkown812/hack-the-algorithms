# 42 — Technical Debt

## Purpose

To catalogue technical debt in the repository.

## Overview

Known debt items observed during analysis.

## Detailed Sections

### 42.1 Unused dependencies

- `d3`, `recharts`, `lucide-react`, `tailwindcss` declared in `package.json` but not
  referenced in source (usage verified by search).

### 42.2 Duplicate implementations

- Two Theme modules: `src/webview/Theme.ts` (re-export) and `src/webview/components/Theme.ts` (tokens).

### 42.3 Configuration duplication

- ESLint legacy `.eslintrc.json` and flat `eslint.config.mjs`.

### 42.4 Architecture debt

- Stringly-typed webview message protocol.
- Large files (e.g., `src/core/challenges/challenges.ts` ~1523 LOC, `src/core/practicals/practicals.ts` ~1170 LOC).

## Code References

- `package.json`, `src/webview/Theme.ts`, `src/webview/components/Theme.ts`, `eslint.config.mjs`, `src/core/challenges/challenges.ts`.

## Related Files

- [42-Technical-Debt.md](./42-Technical-Debt.md) (this file), [48-Coding-Standards.md](./48-Coding-Standards.md).

## Dependencies

- None.

## Recommendations

- Remove unused dependencies; consolidate configs; type the protocol.

## Future Improvements

- Refactor large content modules.

---

**Evidence used:** `package.json`, `src/webview/Theme.ts`, `src/webview/components/Theme.ts`, `eslint.config.mjs`, source-size analysis.

**Unable to determine from repository:** explicit debt backlog.

---
