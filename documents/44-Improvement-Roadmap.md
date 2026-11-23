# 44 — Improvement Roadmap

## Purpose

Turn the findings of this documentation set into a sequenced, outcome-oriented plan.
Items are ordered by risk reduction and user value, with effort and success criteria.

## Overview

Three horizons:

- **H1 — Release readiness** (days): correctness, security gates, release confidence.
- **H2 — Quality and scale** (weeks): architecture, performance, accessibility.
- **H3 — Growth** (months): algorithms, languages, classroom features.

## Detailed sections

### 1. Horizon 1 — Release readiness

| # | Outcome | Work | Effort | Success criterion |
|---|---|---|---|---|
| 1.1 | Onboarding deep link works | Add `onboarding` to `OPEN_VIEW` allow-list | S | Command opens onboarding |
| 1.2 | Tree click opens algorithm detail | Pass id through a dedicated command/message | S | Clicking a tree algorithm opens its detail |
| 1.3 | Execution respects workspace trust | Declare `capabilities.untrustedWorkspaces`; check `isTrusted` | S–M | No execution in untrusted workspace |
| 1.4 | Activation is tested | Replace scaffold with activation + command registration test | M | Test fails if activation breaks |
| 1.5 | Deep links are tested | Integration test for library/practice/AI/onboarding | M | All four verified |
| 1.6 | Clean install verified | Install VSIX in clean profile in CI/manual | M | Activation succeeds |
| 1.7 | Release pipeline proven | Dry-run `release.yml` validate job | S | Green run recorded |
| 1.8 | Dependency audit | Remove unused deps; add `npm audit` | S | No high advisories; deps used |
| 1.9 | Docs reconciled | Mark `documents/` canonical; fix roadmap/TRD claims | S | No contradictory statements |
| 1.10 | Listing ready | Screenshots, requirements, limitations | S | Marketplace listing complete |

**Exit criterion for H1:** a stable release can be published with verified activation,
navigation, security gating and packaging.

### 2. Horizon 2 — Quality and scale

| # | Outcome | Work | Effort | Success criterion |
|---|---|---|---|---|
| 2.1 | Router is extensible | Registry-based message routing per phase | M | Adding a protocol touches one module |
| 2.2 | Routes are declarative | Route table replacing manual switch/allow-list | S–M | New view requires one entry |
| 2.3 | Compile does not block host | Async `spawn` + promise | M | Host responsive during compile |
| 2.4 | Traces stay responsive | Web Worker + size guards | L | 10k-step trace remains interactive |
| 2.5 | Pages are maintainable | Split playground and assistant pages | L | Each file < ~400 LOC |
| 2.6 | Payloads validated | Runtime guards for all messages | M | Malformed payload rejected safely |
| 2.7 | Test matrix | Windows/macOS/Linux CI for toolchain | M | GCC tests run on all OSes |
| 2.8 | Coverage visible | v8 coverage with core threshold | S | Coverage reported in CI |
| 2.9 | Accessibility baseline | Focus, live regions, chart alternatives, contrast | M | WCAG AA checklist passes |
| 2.10 | Observability | Output channel + diagnostics command | M | User can export redacted diagnostics |
| 2.11 | State bounded | Caps/archival for attempts | S | State size stable over time |
| 2.12 | Question stores unified | One approved-question owner | M | No duplicate stores |

### 3. Horizon 3 — Growth

| # | Outcome | Work | Effort | Success criterion |
|---|---|---|---|---|
| 3.1 | Library parity | Graph/DP/greedy/backtracking/string visualisations | XL | Categories populated |
| 3.2 | Multi-language | C++/Python/Java execution adapters | XL | New `LanguageAdapter` seam |
| 3.3 | Sandboxed execution | Container/WASM mode | XL | Untrusted code isolated |
| 3.4 | Auto-scored mocks | Practical auto-evaluation | L | Mock results scored |
| 3.5 | Classroom packs | Exportable content/progress bundles | L | Instructor workflow |
| 3.6 | Sync | Optional user-chosen sync file/service | L | Cross-device progress |
| 3.7 | i18n | String extraction + locales | L | At least one additional locale |
| 3.8 | Retrieval quality | Index + evaluation set + confidence | M | Measured groundedness improvement |

### 4. Sequencing

```mermaid
gantt
  title Improvement sequence
  dateFormat  YYYY-MM-DD
  axisFormat  %b
  section H1 Release
  Deep links + tree click        :a1, 2026-11-24, 3d
  Workspace trust                :a2, after a1, 3d
  Activation/deep-link tests     :a3, after a1, 5d
  Clean install + release dry-run:a4, after a3, 4d
  Deps + docs + listing          :a5, 2026-11-24, 5d
  section H2 Quality
  Router + route table           :b1, after a4, 8d
  Async compile                  :b2, after a4, 5d
  Payload validation             :b3, after b1, 6d
  Accessibility baseline         :b4, after a4, 8d
  Workers + page splits          :b5, after b2, 15d
  CI matrix + coverage           :b6, after a4, 6d
  section H3 Growth
  More algorithms                :c1, after b5, 30d
  Multi-language                 :c2, after c1, 30d
  Sandbox                        :c3, after c1, 30d
```

Dates are illustrative; sequence is the point.

### 5. Effort key

| Key | Meaning |
|---|---|
| S | ≤ 1 day |
| M | 2–5 days |
| L | 1–3 weeks |
| XL | > 3 weeks |

### 6. Success metrics for the roadmap

| Metric | Baseline | Target |
|---|---|---|
| Integration tests | 0 | ≥ 5 critical paths |
| OS matrix coverage | 1 | 3 |
| Unused runtime deps | 4 | 0 |
| Known high-severity defects | 2 | 0 |
| Accessibility P0 items | 2 | 0 |
| p95 trace render (large input) | unmeasured | measured and bounded |
| Clean-install pass | unverified | verified per release |
| Docs contradictions | 5 | 0 |

### 7. Dependencies and risks

| Item | Depends on | Risk |
|---|---|---|
| Workspace trust | VS Code API | Low |
| Integration tests | Test harness decisions | Medium |
| Async compile | Refactor of compiler API | Medium |
| Workers | Bundle splitting | Medium |
| Sandbox | Platform strategy | High |
| Multi-language | Compiler abstractions | High |

### 8. Out of scope for this roadmap

- Hosted backend or accounts.
- Real-time collaboration.
- Monetisation features.
- Mobile/web app.

## Code References

- `src/webview/App.tsx`
- `src/extension/providers/index.ts`
- `package.json`
- `.github/workflows/*`
- `src/core/compiler/GCCCompiler.ts`
- `src/extension/commands/index.ts`

## Related Files

- `documents/41-Risk-Assessment.md`
- `documents/42-Technical-Debt.md`
- `documents/43-Known-Issues.md`
- `documents/45-Future-Features.md`

## Dependencies

VS Code APIs, CI runners, optional container runtime for sandboxing.

## Recommendations

Commit to H1 before any H3 work. Publish H1 exit criteria as the release gate.

## Future Improvements

- Convert H1/H2 into tracked issues with acceptance tests.
- Re-baseline metrics after each horizon.

## See also

- [42-Technical-Debt.md](./42-Technical-Debt.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
- [45-Future-Features.md](./45-Future-Features.md)
