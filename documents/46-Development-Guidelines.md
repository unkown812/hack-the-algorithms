# 46 — Development Guidelines

## Purpose

Give a contributor the practical workflow to build, run, debug, test and extend the
extension safely, including checklists for common change types.

## Overview

The project is a TypeScript VS Code extension with a React webview, bundled by esbuild
and tested with Vitest. Development happens in VS Code with an Extension Development
Host.

## Detailed sections

### 1. Setup

```bash
git clone https://github.com/ukown812/hack-the-algorithms.git
cd hack-the-algorithms
npm ci
npm run check-types
npm test
npm run compile
```

Press `F5` to launch the Extension Development Host (see `.vscode/launch.json`).
Alternatively run `npm run watch` and reload the host window.

### 2. Daily loop

```mermaid
flowchart LR
  EDIT[Edit src] --> TYPE[check-types]
  TYPE --> LINT[lint]
  LINT --> TEST[targeted vitest]
  TEST --> BUILD[compile/watch]
  BUILD --> F5[Extension host]
  F5 --> EDIT
```

Recommended commands:

```bash
npm run watch                     # rebuild both bundles
npx vitest run tests/unit/ai      # focused suite
npx vitest                        # watch mode
npm run check-types
npm run lint
```

### 3. Bundles and where code runs

| Code | Bundle | Allowed imports |
|---|---|---|
| `src/core` (pure) | both | shared, no `vscode`/Node |
| `src/core/{compiler,execution,debugging}` | host only | Node built-ins |
| `src/extension` | host | `vscode`, Node, core |
| `src/webview` | browser | React, core (pure), shared |
| `src/shared` | both | nothing |

If you import Node into a module used by the webview, the build will fail or the webview
will break. Keep host-only logic in `src/extension` or clearly host-only core folders.

### 4. Adding a feature: decision checklist

1. Does it need privileged access? If yes, add a host service + message type.
2. Can it be pure? Put it in `src/core` and unit-test it.
3. Does it need new UI? Add a page/component and a route entry.
4. Does it persist? Extend `LearningData` with a version/migration plan.
5. Does it leave the machine? Add consent and documentation.

### 5. Checklist: adding an algorithm

| Step | File(s) |
|---|---|
| 1. Metadata | `src/core/algorithms/{sorting,searching}/<name>.ts`, register in `registry.ts` |
| 2. C implementation | `src/core/code-data/<name>.c` + `<name>-code-data.ts` |
| 3. Trace generator | `src/core/visualization/generators/...` + register in `generators/index.ts` |
| 4. Counting engine | `src/core/complexity/counters/engine/...` |
| 5. Counters/conventions | `CounterRegistry.ts`, `CountingConventions.ts` |
| 6. Benchmark limits | `BenchmarkConfig.ts` |
| 7. Tests | `tests/unit/algorithms.test.ts`, visualization/complexity suites |
| 8. Content (optional) | questions/challenges referencing `algorithmId` |

Verify: trace determinism, counts match conventions, C compiles, UI shows the algorithm.

### 6. Checklist: adding a message type

1. Add to the appropriate `*_MESSAGES` in `src/shared/constants/index.ts`.
2. Add to the host message set in `src/extension/commands/index.ts` (or refactor to a
   registry).
3. Handle in the phase handler (`playground`/`practice`/`ai`).
4. Send a typed response; add error handling.
5. Update [13-API-Documentation.md](../documents/13-API-Documentation.md).
6. Add a unit test for the handler behaviour.

### 7. Checklist: adding a page

1. Create `src/webview/pages/NewPage.tsx`.
2. Add to the `View` union and render switch in `App.tsx`.
3. Add to `OPEN_VIEW` allow-list if deep-linkable.
4. Add an `AppHeader` item only for primary modules.
5. Add accessibility basics (heading, focus behaviour, labels).
6. Add a UI test.

### 8. Checklist: changing persistence

1. Update types in `src/core/practice/types.ts`.
2. Update `createEmptyLearningData`.
3. Handle legacy data in `normalizeLearningData` and/or `DataMigrationService`.
4. Increment `LEARNING_DATA_VERSION` if the shape changes incompatibly.
5. Add a round-trip test (write → read → derive).

### 9. Debugging

| Target | Approach |
|---|---|
| Extension host | `F5`; breakpoints in `src/extension` |
| Webview | Command Palette → "Developer: Open Webview Developer Tools" |
| Build | `node esbuild.js` output |
| Tests | `npx vitest --inspect-brk` |
| GCC/GDB | Check status in playground; run `gcc --version` manually |

### 10. Coding conventions

- TypeScript strict; no `any` unless justified.
- 2 spaces, single quotes, semicolons, LF, width 100.
- Named exports, `FunctionComponent` for components.
- Pure functions in core; inject side effects.
- Errors: actionable messages, no secrets.
- See [48-Coding-Standards.md](./48-Coding-Standards.md).

### 11. Testing expectations

| Change | Minimum test |
|---|---|
| Core logic | Unit test |
| Message handler | Handler test or integration |
| UI page | Render test |
| Content bank | Verification test |
| Security control | Negative test |
| Bug fix | Regression test |

No paid AI calls in tests; mock providers.

### 12. Commit and PR hygiene

- Small, focused commits.
- Conventional-ish messages (e.g., `Phase 8: ...`).
- Update `CHANGELOG.md` for user-visible changes.
- Include tests and docs.
- Do not commit secrets, `dist/`, or `node_modules/`.

### 13. Common pitfalls

| Pitfall | Symptom | Fix |
|---|---|---|
| Importing Node in webview path | Build error / runtime failure | Move to host |
| Forgetting `DAA_WEBVIEW_READY` | Deep link lost | Use handshake/queue |
| Adding a view without allow-list | Deep link ignored | Update list |
| Changing counts without conventions | Inconsistent numbers | Update conventions + tests |
| Adding a provider without status | Settings break | Implement `getStatus` |
| Hardcoded colours | Light theme unreadable | Use tokens |
| New state field without defaults | Undefined crashes | Update normaliser |

### 14. Definition of done

1. Types, lint, tests pass.
2. New behaviour covered by a test.
3. Documentation/CHANGELOG updated.
4. No new unused dependencies.
5. Accessibility and security considered.
6. Manual smoke of the affected flow.

## Code References

- `package.json`, `esbuild.js`, `tsconfig.json`, `vitest.config.ts`
- `.vscode/launch.json`
- `docs/DEVELOPMENT.md`

## Related Files

- `documents/47-Contribution-Guide.md`
- `documents/48-Coding-Standards.md`
- `documents/39-Testing-Strategy.md`

## Dependencies

Node 18+, npm, VS Code 1.85+, optional GCC/GDB.

## Recommendations

Adopt the checklists as PR templates. Add a lint rule/CI check for host-only imports.

## Future Improvements

- Generator/scaffolding scripts for new algorithms/pages.
- Pre-commit hooks (format, type-check).
- Dev container configuration.

## See also

- [47-Contribution-Guide.md](./47-Contribution-Guide.md)
- [48-Coding-Standards.md](./48-Coding-Standards.md)
- [39-Testing-Strategy.md](./39-Testing-Strategy.md)
