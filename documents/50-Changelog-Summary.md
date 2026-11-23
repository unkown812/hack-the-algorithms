# 50 — Changelog Summary

## Purpose

Summarise the release history, map versions to phases and features, and reconcile the
changelog with the source tree and the existing documentation.

## Overview

`CHANGELOG.md` records releases from `0.1.0` (2026-10-01) to `0.6.4` (2026-11-22). The
project uses Keep a Changelog conventions. Phase 2 and Phase 3 features are documented in
the README but did not receive dedicated version entries.

## Detailed sections

### 1. Release timeline

| Version | Date | Phase | Headline |
|---|---|---|---|
| 0.1.0 | 2026-10-01 | 1 | Initial release: extension shell, dashboard, library |
| 0.2.0 | 2026-11-10 | 4 | Complexity analyzer, instrumented counters, performance lab |
| 0.3.0 | 2026-11-10 | 5 | GCC playground, diagnostics, execution, GDB debugger |
| 0.4.0 | 2026-11-10 | 6 | Practice centre, question bank, challenges, progress |
| 0.5.0 | 2026-11-11 | 7 | AI assistant, providers, tutor features |
| 0.6.0 | 2026-11-11 | 7.1 | Streaming, embeddings, local LLM, question review |
| 0.6.1 | 2026-11-22 | 7.2 | Assistant completion: Activity Bar entry, tools, learning plan |
| 0.6.2 | 2026-11-22 | 8 | Deep links, library navigation, theme, CSP, metadata |
| 0.6.3 | 2026-11-22 | 8 | Onboarding, unified navigation, accessibility/performance |
| 0.6.4 | 2026-11-22 | 8 | Final report, release finalisation, CI workflows |

Phase 2 (visualisation) and Phase 3 (C reference) appear in the README and source tree but
not as separate versions.

### 2. Feature evolution

```mermaid
flowchart LR
  V1[0.1.0<br/>library] --> V2[0.2.0<br/>complexity]
  V2 --> V3[0.3.0<br/>playground]
  V3 --> V4[0.4.0<br/>practice]
  V4 --> V5[0.5.0<br/>AI]
  V5 --> V6[0.6.0<br/>streaming/retrieval]
  V6 --> V7[0.6.1<br/>assistant polish]
  V7 --> V8[0.6.2-0.6.4<br/>release readiness]
```

### 3. Version details

#### 0.6.4

Added: unified `AppHeader` navigation with tests; CI `test.yml` + `release.yml`.
Fixed: accessibility landmarks/`aria-current`; delete-button label.
Changed: step timeline windowed to 30 steps.

#### 0.6.3

Added: onboarding page with seven module steps, deep-linkable command, dashboard action.

#### 0.6.2

Fixed: webview deep-link queue via `DAA_WEBVIEW_READY`; library command opens library;
VS Code theme tokens; `AI_EDITOR_REQUEST` after readiness; random CSP nonce.
Changed: dashboard category cards navigate.

#### 0.6.1

Added: Activity Bar AI entry; practice tools; learning plan; regenerate; follow-ups;
inline visualiser assistant; context truncation notice; settings exposure.
Changed: portable GDB test.

#### 0.6.0

Added: streaming; stop; embedding index; local LLM; automatic context binding; question
review workflow; approved-question store.

#### 0.5.0

Added: AI service layer with four providers; chat UI; seven modes; tutors; editor
commands; retrieval; validator; SecretStorage; consent gate; settings; connection test.

#### 0.4.0

Added: Practice Centre; 79 questions; three modes; timed quizzes; code output; find-error;
complexity challenges; 23 coding challenges; hidden tests; practicals; viva; progress;
recommendations; bookmarks; local persistence; Activity Bar entry.
Fixed: quiz attempt not stored on start.

#### 0.3.0

Added: playground; GCC detection; compilation; diagnostics; execution; console; stdin;
GDB; tracing; test cases; reference comparison; saved programs; history; security
controls.

#### 0.2.0

Added: complexity analyzer; instrumented counters; counting conventions; space analysis;
performance lab; growth charts; comparison lab; explanations; report export; learning
content; tests.
Fixed: quick sort space metadata; n/a counters.

#### 0.1.0

Initial release.

### 4. Documentation reconciliation

| Source | Status | Notes |
|---|---|---|
| `CHANGELOG.md` | Authoritative for releases | Aligns with code |
| `README.md` | Authoritative for features | Most detailed |
| `docs/PHASE8_REPORT.md` | Current for release state | 557 tests, VSIX details |
| `docs/PHASE_8_AUDIT_REPORT.md` | Historical audit | Acceptance status partially open |
| `docs/ROADMAP.md` | **Stale phase labels** | Calls Phase 8 "Practice & Assessment Extensions" |
| `docs/PRD.md` / `docs/TRD.md` | **Stale scope/stack claims** | Quizzes listed as future; Tailwind/Lucide claimed |
| `documents/` | Canonical for this analysis | Generated 2026-11-23 |

### 5. Versioning observations

- Pre-1.0; minor versions map to phases, not strictly semver features.
- Three releases share the same date (2026-11-10) and three share 2026-11-22.
- No git tags were inspected as part of this analysis; release tags may exist.
- `package.json` version matches the latest changelog entry (0.6.4).

### 6. Breaking-change inventory

No explicit "Breaking" sections exist. Potentially breaking changes are implicit:

| Change | Version | Impact |
|---|---|---|
| Command id `openAlgorithmLibrary` behaviour | 0.6.2 | Now opens library |
| Theme switched to VS Code tokens | 0.6.2 | Custom dark styling may look different |
| CSP nonce changed | 0.6.2 | No user impact |
| Navigation header added | 0.6.4 | Layout change |
| Timeline windowing | 0.6.4 | Only 30 steps visible at once |

### 7. Unreleased / not in changelog

| Item | Evidence | Note |
|---|---|---|
| Phase 2 visualisation | README, `visualization/` | No version entry |
| Phase 3 C reference | README, `code-data/` | No version entry |
| Release gate closure | Audit report | Still open |
| Marketplace publication | none | Not evidenced |

### 8. Suggested changelog improvements

1. Add Phase 2/3 entries retrospectively or a "pre-0.2 history" note.
2. Add a root `Unreleased` section.
3. Link to this documentation suite in the README.
4. Correct `docs/ROADMAP.md` numbering.
5. Add dates/tags per release and link GitHub releases.

## Code References

- `CHANGELOG.md`
- `package.json` version
- `docs/PHASE8_REPORT.md`
- `docs/ROADMAP.md`

## Related Files

- `documents/01-Project-Overview.md`
- `documents/43-Known-Issues.md`
- `documents/44-Improvement-Roadmap.md`

## Dependencies

None.

## Recommendations

Keep `CHANGELOG.md` as the release source of truth and update it in the same PR as
user-visible changes. Mark `documents/` canonical and deprecate contradictory pages.

## Future Improvements

- Automated changelog checks against `package.json`.
- Release notes generated from changelog sections.
- Semantic-release or changesets adoption.

## See also

- [01-Project-Overview.md](./01-Project-Overview.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
- [44-Improvement-Roadmap.md](./44-Improvement-Roadmap.md)
