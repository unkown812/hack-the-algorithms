# 41 — Risk Assessment

## Purpose

Provide a structured risk register with likelihood, impact, severity, existing controls
and owners/actions. Covers product, technical, security and delivery risks.

## Overview

Scoring: **Likelihood** (1 rare – 5 almost certain) × **Impact** (1 negligible – 5
severe) = **Score**. Severity bands: 1–4 low, 5–9 medium, 10–16 high, 17–25 critical.

## Detailed sections

### 1. Risk matrix

```mermaid
quadrantChart
  title Likelihood vs impact
  x-axis Low likelihood --> High likelihood
  y-axis Low impact --> High impact
  quadrant-1 Critical
  quadrant-2 High
  quadrant-3 Low
  quadrant-4 Medium
  SEC-1 no sandbox: [0.55, 0.92]
  SEC-2 workspace trust: [0.65, 0.7]
  QA-1 no E2E: [0.8, 0.62]
  REL-1 unproven release: [0.6, 0.55]
  DOC-1 drift: [0.85, 0.4]
  DEP-1 unused deps: [0.95, 0.3]
  PERF-1 sync compile: [0.7, 0.45]
  UI-1 a11y gaps: [0.75, 0.5]
  AI-1 hallucination: [0.6, 0.55]
```

### 2. Register

| ID | Risk | L | I | Score | Severity | Control | Action |
|---|---|---:|---:|---:|---|---|---|
| SEC-1 | Executed C code is not sandboxed; malicious code can damage files/data | 3 | 5 | 15 | High | Timeout, caps, no shell, sanitised env, docs | Add workspace-trust gate; offer sandbox; state in listing |
| SEC-2 | No workspace-trust gating; runs code in untrusted repos | 3 | 4 | 12 | High | None | Declare `untrustedWorkspaces`; check `isTrusted` |
| SEC-3 | Inbound message payloads cast, not validated | 2 | 3 | 6 | Medium | Trusted webview, CSP | Add runtime validation |
| SEC-4 | Unused dependencies increase supply-chain surface | 4 | 2 | 8 | Medium | Lockfile | Remove `d3`, `recharts`, `lucide-react`, `tailwindcss` |
| SEC-5 | No dependency audit/SAST in CI | 3 | 3 | 9 | Medium | Manual | Add `npm audit`, CodeQL |
| AI-1 | AI answer contains fabricated execution/measurement claims | 3 | 3 | 9 | Medium | Validator, sources, local default | Strengthen validator; add uncertainty |
| AI-2 | User context sent externally unintentionally | 2 | 4 | 8 | Medium | Consent default false, disclosure | Clearer first-use notice |
| AI-3 | Prompt injection via attached code/corpus | 2 | 3 | 6 | Medium | System prompt, no tool execution | Delimit context; instruction to treat as data |
| QA-1 | No integration/E2E tests; regressions ship | 4 | 3 | 12 | High | Unit suite, manual catalogue | Add activation/navigation/deep-link tests |
| QA-2 | Toolchain flows unverified across OSes | 3 | 3 | 9 | Medium | Platform-aware code, one test | Add OS matrix |
| REL-1 | Release workflow never executed end-to-end | 3 | 3 | 9 | Medium | Workflows defined | Dry-run validate; clean install |
| REL-2 | Clean VSIX install not verified | 3 | 3 | 9 | Medium | Packaging report | Install test in clean profile |
| PERF-1 | Synchronous compilation blocks host | 3 | 2 | 6 | Medium | 60 s bound | Async compile |
| PERF-2 | Very large traces freeze UI | 3 | 2 | 6 | Medium | Input limits, windowing | Worker + guards |
| UI-1 | Accessibility gaps (focus, chart alternatives, contrast) | 4 | 2 | 8 | Medium | Landmarks, labels | P0/P1 a11y plan |
| UI-2 | Onboarding deep link dropped | 4 | 2 | 8 | Medium | Manual dashboard entry | Add to allow-list |
| UI-3 | Explorer tree click opens dashboard, not detail | 4 | 2 | 8 | Medium | Command still works | Wire algorithm id |
| DOC-1 | Documentation drift (`docs/ROADMAP`, TRD claims) | 4 | 2 | 8 | Medium | This suite | Mark canonical; fix stale docs |
| DATA-1 | `globalState` growth unbounded | 2 | 2 | 4 | Low | Small datasets | Cap/archive |
| DATA-2 | Downgrade/unknown schema not rejected | 2 | 2 | 4 | Low | Normalisation | Version check |
| SUP-1 | Single-maintainer bus factor | 3 | 3 | 9 | Medium | Docs, tests | Contribution guide; backups |
| SUP-2 | No runtime diagnostics for support | 3 | 2 | 6 | Medium | UI errors | Diagnostics command |
| MKT-1 | Listing lacks visuals/requirements | 4 | 2 | 8 | Medium | README text | Screenshots, requirements block |

### 3. Risk narratives

#### SEC-1 — Unsandboxed execution (highest)

- **Scenario:** a student runs code copied from an untrusted source; it deletes files or
  opens a reverse shell.
- **Why controls are insufficient:** timeout and output caps limit resource use, not
  capability.
- **Mitigations:** explicit warning, workspace-trust gate, optional container mode,
  disable execution by default in untrusted workspaces.
- **Residual:** accepted for v0.6.4 with documentation. Must be addressed or prominently
  disclosed for stable release.

#### QA-1 — Integration blind spot

- **Scenario:** a refactor breaks the `OPEN_VIEW` handshake; unit tests still pass.
- **Evidence of real impact:** the onboarding deep link is already broken this way.
- **Mitigation:** one integration test that activates, opens the panel and asserts each
  deep link.

#### AI-1 — Fabricated claims

- **Scenario:** the model says "I compiled your code and it printed 42" when it did not.
- **Controls:** validator flags unverified claims; sources shown; local default grounded.
- **Residual:** heuristic. Educational trust depends on clear framing.

#### REL-1/2 — Release confidence

- **Scenario:** publish job fails or VSIX fails to activate in a clean profile.
- **Mitigation:** dry-run the workflow, install in a clean profile, verify listing.

### 4. Risk ownership (proposed)

| Area | Owner |
|---|---|
| Security/execution | Extension host maintainer |
| QA/release | Release maintainer |
| AI/privacy | AI maintainer |
| Content | DAA content maintainer |
| Docs | Maintainer |

The repository has one publisher; roles above are conceptual.

### 5. Risk treatment plan

| Phase | Actions |
|---|---|
| Before stable release | SEC-2, QA-1, REL-1, REL-2, UI-2, UI-3, DOC-1, SEC-5 |
| First post-release | SEC-1 sandbox option, PERF-1, UI-1, SUP-2 |
| Later | SEC-3, DATA-1, AI-2/3, MKT-1 |

### 6. Risk review cadence

- Review at each release.
- Re-score after adding E2E/telemetry.
- Add new risks from incidents and user reports.

### 7. Accepted risks (explicit)

| Risk | Rationale |
|---|---|
| No remote telemetry | Privacy-first design |
| No multi-language execution | Scope control |
| Offline AI bounded quality | Privacy/offline trade-off |
| No server-side sync | Zero infrastructure |
| Mock exams not auto-scored | Conversational design |

## Code References

| Risk | Evidence |
|---|---|
| SEC-1 | `src/core/execution/ProcessManager.ts`, `docs/SECURITY.md` |
| SEC-2 | absence of `isTrusted`/`capabilities` in `package.json` |
| AI-1 | `src/core/ai/AIResponseValidator.ts` |
| QA-1 | `test/extension.test.js` scaffold |
| UI-2 | `src/webview/App.tsx` allow-list |
| UI-3 | `src/extension/providers/index.ts` |
| DOC-1 | `docs/ROADMAP.md`, `docs/TRD.md` |

## Related Files

- `documents/29-Security.md`
- `documents/42-Technical-Debt.md`
- `documents/43-Known-Issues.md`
- `documents/44-Improvement-Roadmap.md`

## Dependencies

None; assessment based on repository inspection.

## Recommendations

Treat SEC-1/SEC-2 and QA-1 as release gates. Everything else can be scheduled.

## Future Improvements

- Quantitative risk tracking with incident history.
- Automated dependency/security posture dashboard.
- Threat modeling per feature.

## See also

- [29-Security.md](./29-Security.md)
- [42-Technical-Debt.md](./42-Technical-Debt.md)
- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
