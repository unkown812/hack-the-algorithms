# 48 — Coding Standards

## Purpose

To document coding standards applied in the repository.

## Overview

Standards from ESLint (legacy `.eslintrc.json` and flat `eslint.config.mjs`) and
TypeScript strict configuration.

## Detailed Sections

### 48.1 TypeScript

- `strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noEmitOnError`.

### 48.2 ESLint rules

- Semi required, 2-space indent, double quotes (legacy) / single quotes (flat),
  `eqeqeq: always`, curly braces, no fallthrough, prefer-const, radix, etc.

### 48.3 Formatting

- Prettier: singleQuote, printWidth 100, trailingComma es5, LF.

## Code References

- `tsconfig.json`, `.eslintrc.json`, `eslint.config.mjs`, `.prettierrc`.

## Related Files

- [48-Coding-Standards.md](./48-Coding-Standards.md) (this file), [42-Technical-Debt.md](./42-Technical-Debt.md).

## Dependencies

- TypeScript, ESLint, Prettier.

## Recommendations

- Unify ESLint flat config.

## Future Improvements

- Enforce Prettier as ESLint formatter.

---

**Evidence used:** `tsconfig.json`, `.eslintrc.json`, `eslint.config.mjs`, `.prettierrc`.

**Unable to determine from repository:** formal style guide document.

---
