# 48 — Coding Standards

## Purpose

Define the coding standards for TypeScript, React, messaging, persistence, security and
tests, derived from the repository's actual configuration and conventions.

## Overview

Standards come from four sources:

1. `tsconfig.json` (strict compiler settings).
2. `eslint.config.mjs` and `.eslintrc.json` (lint rules).
3. `.prettierrc` (formatting).
4. Observed patterns in `src/`.

## Detailed sections

### 1. TypeScript configuration

| Setting | Value | Implication |
|---|---|---|
| `strict` | true | No implicit any, strict null checks |
| `noUnusedLocals` | true | Unused locals are errors |
| `noUnusedParameters` | true | Prefix intentionally unused with `_` |
| `noEmitOnError` | true | Build fails on type errors |
| `target` | ES2022 | Modern syntax |
| `module` | Node16 | Node resolution |
| `jsx` | `react-jsx` | No React import needed for JSX |
| `esModuleInterop` | true | Default imports from CJS |
| `skipLibCheck` | true | Faster builds |

### 2. Formatting

| Rule | Value |
|---|---|
| Indent | 2 spaces |
| Quotes | single (Prettier); ESLint flat config enforces single |
| Semicolons | required |
| Line width | 100 |
| Trailing commas | es5 |
| Arrow parens | always |
| End of line | LF |

Note: `.eslintrc.json` asks for double quotes while `eslint.config.mjs` asks for single.
The flat config is what ESLint 9 uses; prefer single quotes to match Prettier.

### 3. Lint rules of note

| Rule | Level | Meaning |
|---|---|---|
| `eqeqeq` | error | Always `===` |
| `curly` | error | Braces required |
| `prefer-const` | error | No `let` when never reassigned |
| `no-throw-literal` | error | Throw `Error` objects |
| `require-await` | error | No async without await |
| `sort-vars` | error | Variables sorted within a declaration |
| `vars-on-top` | error | Declarations at top |
| `yoda` | error | No Yoda conditions |
| `no-shadow` | warn | Avoid shadowing |
| `no-param-reassign` | warn | Avoid mutating params |
| `no-plusplus` | warn | Prefer `+= 1` |
| `no-warning-comments` | warn | No TODO/FIXME/XXX at line start |
| `@typescript-eslint/no-explicit-any` | warn | Avoid `any` |
| `@typescript-eslint/no-unused-vars` | warn | `_`-prefixed args allowed |

### 4. Naming conventions

| Kind | Convention | Example |
|---|---|---|
| Components/pages | PascalCase | `AlgorithmDetail.tsx` |
| Classes | PascalCase | `PracticeService` |
| Functions/vars | camelCase | `buildQuiz`, `currentStep` |
| Constants | SCREAMING_SNAKE | `DEFAULT_AI_CONFIGURATION` |
| Message types | SCREAMING_SNAKE strings | `RUN_PROGRAM` |
| Files (logic) | kebab or Pascal for classes | `binary-search.ts`, `GCCCompiler.ts` |
| Test files | `*.test.ts(x)` | `quiz-engine.test.ts` |
| Event handlers | `handleX` | `handleOpenLibrary` |
| Props callbacks | `onX` | `onSelectAlgorithm` |

### 5. Module boundaries

| Rule | Rationale |
|---|---|
| `core` must not import `vscode` | Reuse in webview/tests |
| `core` must not import React | Domain purity |
| `shared` imports nothing from `core` | Avoid cycles |
| Node built-ins only in host-only core folders | Webview compatibility |
| Webview never imports `extension` | No privileged code in UI |
| No default exports | Consistent imports |

### 6. Error handling

1. Throw `Error` subclasses, never strings.
2. Convert unknown errors: `error instanceof Error ? error.message : String(error)`.
3. User-facing messages must be actionable and secret-free.
4. Failed compilation/execution is a **result**, not an exception.
5. Handlers catch and post typed `*_ERROR` messages.
6. Do not swallow errors silently except best-effort cleanup.

### 7. Security coding rules

| Rule | Example |
|---|---|
| Never use a shell for user input | `spawn`/`spawnSync` with `shell: false` |
| Validate arguments | `validateExtraArgs` |
| Keep secrets out of messages | status booleans only |
| Never log keys/code/output | redaction by default |
| Bound resources | timeout + output caps |
| Escape rendered content | `AIMarkdown` must not inject HTML |
| Gate external sharing | consent filter in `AIService` |

### 8. React standards

- Function components, named exports.
- Props typed explicitly; avoid `React.FC` unless needed (`FunctionComponent` is used).
- No inline object literals for large styles repeatedly; use tokens.
- Effects must clean up timers/subscriptions.
- Avoid derived state; compute from props when possible.
- Keys must be stable ids, never array indices for reorderable lists.
- Guard against `undefined` subjects (e.g., selected algorithm).

### 9. Messaging standards

1. Message names are constants in `src/shared/constants`.
2. Request/response pairs share a prefix (`GET_X` → `X_LOADED`).
3. Payloads are plain JSON-serialisable objects.
4. Handlers validate presence before use; prefer defaults.
5. Errors use the namespace's error type.
6. Document new messages in [13-API-Documentation.md](./13-API-Documentation.md).

### 10. Persistence standards

1. Extend `LearningData` deliberately and version it.
2. Never throw on read; normalise.
3. Derive aggregates; never store hand-edited statistics.
4. Keep secrets out of state.
5. Use injected persistence ports for testability.

### 11. Testing standards

1. Deterministic tests; no network.
2. Mock AI providers.
3. Skip toolchain tests gracefully when binaries are absent.
4. One behaviour per test; descriptive names.
5. Assert content validity, not implementation details where possible.
6. Add regression tests for bugs.

### 12. Documentation standards

- Update `CHANGELOG.md` for user-visible changes.
- Keep `documents/` canonical; avoid duplicating facts.
- Use Mermaid diagrams only for real relationships.
- State limitations explicitly.

### 13. Anti-patterns to avoid

| Anti-pattern | Why |
|---|---|
| `any` casts at protocol boundaries | Masks malformed payloads |
| Hardcoded colours | Breaks themes |
| `spawnSync` for long work | Blocks host |
| Duplicated message sets | Drift |
| Manual view allow-lists | Drift (onboarding bug) |
| New dependency without use | Bloat |
| Fabricated benchmark/complexity claims | Undermines product |
| Silent catch | Debugging pain |

### 14. Definition of done (standards view)

1. Types strict-clean.
2. Lint clean.
3. Tests added and passing.
4. No secrets, no shell, no unbounded resources.
5. Accessible and theme-aware UI.
6. Docs/changelog updated.

## Code References

- `tsconfig.json`
- `eslint.config.mjs`, `.eslintrc.json`
- `.prettierrc`
- `src/core/ai/AIService.ts` (consent pattern)
- `src/core/compiler/GCCCompiler.ts` (argument safety)
- `src/core/execution/ProcessManager.ts` (process safety)

## Related Files

- `documents/46-Development-Guidelines.md`
- `documents/47-Contribution-Guide.md`
- `documents/39-Testing-Strategy.md`

## Dependencies

TypeScript, ESLint, Prettier, Vitest.

## Recommendations

1. Remove the duplicate ESLint config and align quotes with Prettier.
2. Lint `tests/` as well.
3. Add import-boundary rules.
4. Add a `no-restricted-imports` rule for `vscode` inside `src/core`.
5. Add `eslint-plugin-jsx-a11y`.

## Future Improvements

- Automated formatting on commit.
- Type-aware lint rules.
- Complexity/length budgets per file.

## See also

- [46-Development-Guidelines.md](./46-Development-Guidelines.md)
- [47-Contribution-Guide.md](./47-Contribution-Guide.md)
- [42-Technical-Debt.md](./42-Technical-Debt.md)
