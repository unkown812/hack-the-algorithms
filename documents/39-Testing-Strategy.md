# 39 — Testing Strategy

## Purpose

Describe the test approach, suites, execution, coverage by domain and the gaps that must
close before a stable release. It is both a current-state report and a forward strategy.

## Overview

Testing is **unit-heavy**. Vitest covers domain logic and selected React pages; a VS Code
integration scaffold exists but contains only a sample test. There are no browser-level
E2E tests. CI runs the unit suite and packaging.

## Detailed sections

### 1. Test pyramid (current)

```mermaid
flowchart TB
  E2E[E2E / VS Code integration<br/>scaffold only]
  UI[UI unit tests<br/>selected pages/components]
  UNIT[Unit tests<br/>38 files, ~528 call sites]
  STATIC[Type check + lint<br/>all source]
  STATIC --> UNIT --> UI --> E2E
  style E2E fill:#7f1d1d,color:#fff
  style UI fill:#78350f,color:#fff
  style UNIT fill:#14532d,color:#fff
  style STATIC fill:#14532d,color:#fff
```

### 2. Tooling

| Layer | Tool | Config |
|---|---|---|
| Types | `tsc --noEmit` | `tsconfig.json` (strict) |
| Lint | ESLint 9 flat | `eslint.config.mjs` |
| Unit | Vitest 2 | `vitest.config.ts` |
| UI | Vitest + React DOM test rendering | `tests/unit/**/*.test.tsx` |
| VS Code integration | `@vscode/test-cli` | `.vscode-test.mjs`, `test/**/*.test.js` |

### 3. Test inventory by domain

| Domain | Suites | What is covered |
|---|---|---|
| Algorithms | `algorithms.test.ts` | Registry, lookup, search, metadata integrity |
| Visualisation | `visualization.test.ts` | Generators, determinism, playback/step logic |
| Complexity | `complexity/*` (7 files) | Analysis, counters, benchmarking, comparison, input, reports, pages |
| Compiler | `compiler/compiler.test.ts` | Detection, args, diagnostics, forbidden flags |
| Execution | `execution/execution.test.ts` | Config clamps, process execution, caps, cancellation |
| Debugging | `debugging/*` (2) | GDB MI parsing, debugger service, platform toolchain |
| Tracing | `tracing/tracing.test.ts` | Source mapping and trace derivation |
| Testing | `testing/test-runner.test.ts` | Comparison modes and runner |
| Playground | `playground/*` (3) | Service, UI, end-to-end scenario |
| Practice | `practice/*` (2) | Service facade and UI |
| Questions | `questions/*` (2) | Bank validity and answer verification |
| Quizzes | `quizzes/quiz-engine.test.ts` | Building, scoring, modes |
| Challenges | `challenges/*` (2) | Evaluator and content verification |
| Practicals | `practicals/practicals.test.ts` | Practicals, mocks, viva |
| Progress/storage | `progress/progress-and-storage.test.ts` | Derivation, persistence, migration |
| AI | `ai/*` (9) | Providers, streaming, features, context, retrieval, review, UI |
| Navigation | `navigation/app-header-ui.test.tsx` | Header landmarks/navigation |
| Onboarding | `onboarding/onboarding-ui.test.tsx` | Seven-step page |

### 4. Commands

```bash
npm run check-types
npm run lint
npm test                 # vitest run
npx vitest run tests/unit/ai
npx vitest run -t "retrieval"
```

The VS Code scaffold can be run with its CLI if configured; the repository does not
define an npm script for it.

### 5. What is well tested

- Deterministic engine behaviour (counts, traces).
- Security-relevant compiler argument rejection.
- Execution limits and status mapping.
- AI provider error mapping and consent filtering.
- Domain content integrity (question/challenge verification).
- Storage normalisation.
- Selected UI rendering (pages/components).

### 6. What is not tested

| Gap | Risk |
|---|---|
| Extension activation | Startup regressions |
| Webview handshake/deep links | Navigation loss |
| Real VS Code command execution | Command wiring |
| Clean VSIX install | Packaging failures |
| Real GCC/GDB on each OS | Platform regressions |
| Full user journeys | Cross-module integration |
| Accessibility | A11y regressions |
| Visual regressions | Layout/theme breaks |
| Large traces/performance | UI stalls |
| Secret redaction in logs | Leak risk |
| Payload validation | Malformed message handling |

### 7. Test design conventions

1. Deterministic assertions; no real AI calls.
2. Providers are mocked.
3. Platform-dependent tests skip when the toolchain is absent.
4. Engines are pure and injected with fakes.
5. Content verification tests assert structural validity.
6. UI tests render components with React DOM; no Testing Library dependency.

### 8. Quality gates

| Gate | Required | Current |
|---|---|---|
| Types | Yes | CI |
| Lint | Yes | CI |
| Unit tests | Yes | CI |
| Coverage threshold | No | — |
| Integration smoke | Recommended | Missing |
| Security audit | Recommended | Missing |

### 9. Recommended test strategy

#### Phase A (release-blocking)

1. **Activation test**: extension activates, commands registered, no throw.
2. **Webview smoke**: open dashboard, receive `ALGORITHMS_DATA`, navigate to each header
   module.
3. **Deep-link test**: `OPEN_VIEW` for library/practice/ai/onboarding.
4. **Clean install**: install VSIX in a clean profile and activate.

#### Phase B (stability)

5. **Toolchain matrix**: GCC detection/compile on Windows/macOS/Linux.
6. **GDB** on platforms where available.
7. **Persistence round-trip**: export → import → derived stats.
8. **Secret redaction**: assert keys never appear in messages/state.

#### Phase C (quality)

9. Accessibility smoke (landmarks, labels, keyboard).
10. Visual snapshots for key pages in light/dark.
11. Performance budget for trace generation.
12. Payload validation tests for every message type.

### 10. Coverage measurement

Coverage is not configured. Add:

```ts
// vitest.config.ts
test: { coverage: { provider: 'v8', reporter: ['text','lcov'], thresholds: { lines: 60 } } }
```

Start with a modest threshold for `src/core` and raise over time. Do not gate on UI
coverage initially.

### 11. Test data

- Content banks are the fixtures for registry/verification tests.
- Complexity tests use seeded inputs.
- AI tests use stub documents and responses.
- Execution tests use tiny C programs compiled at test time when possible.

### 12. Known test limitations

| Limitation | Impact |
|---|---|
| `test/extension.test.js` is a sample | No integration coverage |
| Real-toolchain tests skip when unavailable | CI may not exercise them |
| UI tests do not use a browser | No layout/focus validation |
| No E2E for streaming | Chunk handling only unit-tested |
| Report export dialog untested | Manual only |

## Code References

| Concern | File |
|---|---|
| Vitest config | `vitest.config.ts` |
| VS Code test config | `.vscode-test.mjs`, `test/extension.test.js` |
| Suites | `tests/unit/**` |
| CI | `.github/workflows/ci.yml`, `test.yml` |
| Test guidance | `docs/TESTING.md` |

## Related Files

- `documents/40-Manual-Test-Cases.md`
- `documents/28-CICD.md`
- `documents/43-Known-Issues.md`

## Dependencies

Vitest, React DOM, Node/VS Code APIs, optional local GCC/GDB.

## Recommendations

1. Replace the scaffold with a real activation test.
2. Add deep-link and navigation integration tests.
3. Add a clean-install smoke test in CI.
4. Add coverage with a core threshold.
5. Add real toolchain matrix jobs.
6. Add redaction and payload-validation tests.

## Future Improvements

- E2E via `@vscode/test-electron` with a real workbench.
- Visual regression testing.
- Accessibility automation.
- Fuzzing for parsers (MI, diagnostics, markdown).

## See also

- [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md)
- [28-CICD.md](./28-CICD.md)
- [41-Risk-Assessment.md](./41-Risk-Assessment.md)
