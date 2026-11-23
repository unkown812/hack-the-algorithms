# DAA Learning Companion — Documentation Suite

**Repository:** `hack-the-algorithms` (VS Code extension "DAA Learning Companion")
**Version documented:** `0.6.4`
**Branch analysed:** `phase-8`
**Documentation generated:** 2026-11-23

---

## Purpose

This directory is the reverse-engineered, evidence-based documentation set for the
DAA Learning Companion Visual Studio Code extension. Every statement is grounded in
the repository at the analysed revision: source files under `src/`, build and test
configuration, `.github/workflows/`, `package.json`, and the pre-existing `docs/`
folder. Where a fact could not be established from the repository, the document says
so explicitly rather than guessing.

The set is written for:

| Audience | Start here |
|---|---|
| New engineers / onboarding | [01-Project-Overview.md](./01-Project-Overview.md), [24-Codebase-Structure.md](./24-Codebase-Structure.md), [46-Development-Guidelines.md](./46-Development-Guidelines.md) |
| Architects | [07-Software-Architecture.md](./07-Software-Architecture.md), [21-High-Level-Design.md](./21-High-Level-Design.md), [31-Scalability.md](./31-Scalability.md) |
| Frontend engineers | [10-Frontend-Architecture.md](./10-Frontend-Architecture.md), [22-Component-Documentation.md](./22-Component-Documentation.md), [32-Accessibility.md](./32-Accessibility.md) |
| Backend / extension-host engineers | [11-Backend-Architecture.md](./11-Backend-Architecture.md), [13-API-Documentation.md](./13-API-Documentation.md) |
| QA engineers | [39-Testing-Strategy.md](./39-Testing-Strategy.md), [40-Manual-Test-Cases.md](./40-Manual-Test-Cases.md), [43-Known-Issues.md](./43-Known-Issues.md) |
| DevOps / release engineers | [27-Deployment-Guide.md](./27-Deployment-Guide.md), [28-CICD.md](./28-CICD.md), [38-Monitoring.md](./38-Monitoring.md) |
| Product managers | [02-Executive-Summary.md](./02-Executive-Summary.md), [05-Product-Requirements-Document-PRD.md](./05-Product-Requirements-Document-PRD.md), [45-Future-Features.md](./45-Future-Features.md) |
| Security reviewers | [29-Security.md](./29-Security.md), [14-Authentication.md](./14-Authentication.md), [41-Risk-Assessment.md](./41-Risk-Assessment.md) |

---

## What the project is (one paragraph)

DAA Learning Companion is an offline-first VS Code extension that teaches **Design
and Analysis of Algorithms** through six connected modules: algorithm reference
material, deterministic step-by-step visualisations, a real local C compiler and GDB
debugger, a complexity/benchmarking lab, a practice and assessment centre with 79
curated questions and 23 coding challenges, and an AI learning assistant whose default
provider answers entirely offline from bundled material. The extension host executes
privileged work (compilation, process execution, GDB, secret storage); a React webview
renders the learning experience and communicates through a typed `postMessage`
protocol.

---

## Document index

### Orientation and requirements

| # | Document | Description |
|---|---|---|
| — | [README.md](./README.md) | This index, reading paths and repository snapshot |
| 01 | [Project-Overview.md](./01-Project-Overview.md) | What the project is, scope, phases, quick facts |
| 02 | [Executive-Summary.md](./02-Executive-Summary.md) | Non-technical summary, state of delivery, top risks |
| 03 | [Project-Description.md](./03-Project-Description.md) | Problem domain, users, learning model, feature narrative |
| 04 | [Business-Requirements-Document-BRD.md](./04-Business-Requirements-Document-BRD.md) | Business goals, stakeholders, success measures, constraints |
| 05 | [Product-Requirements-Document-PRD.md](./05-Product-Requirements-Document-PRD.md) | Vision, personas, requirements, acceptance criteria, roadmap |
| 06 | [Technical-Requirements-Document-TRD.md](./06-Technical-Requirements-Document-TRD.md) | Stack, architecture constraints, NFRs, tooling decisions |

### Architecture and design

| # | Document | Description |
|---|---|---|
| 07 | [Software-Architecture.md](./07-Software-Architecture.md) | Layering, dependency rules, module boundaries |
| 08 | [System-Architecture.md](./08-System-Architecture.md) | Runtime topology: VS Code host, webview, GCC/GDB, AI providers |
| 09 | [Application-Architecture.md](./09-Application-Architecture.md) | Application shell, view routing, state model |
| 10 | [Frontend-Architecture.md](./10-Frontend-Architecture.md) | React webview structure, hooks, rendering, styling |
| 11 | [Backend-Architecture.md](./11-Backend-Architecture.md) | Extension-host services, message handlers, command layer |
| 12 | [Database-Design.md](./12-Database-Design.md) | Persistence model (no DBMS): state, files, schema versions |
| 13 | [API-Documentation.md](./13-API-Documentation.md) | Complete webview↔host message protocol and public service APIs |
| 14 | [Authentication.md](./14-Authentication.md) | Identity model and provider credential handling |
| 15 | [Authorization.md](./15-Authorization.md) | Capability boundaries, consent gates, workspace trust |
| 16 | [User-Flows.md](./16-User-Flows.md) | End-to-end journeys with sequence diagrams |
| 17 | [Business-Flows.md](./17-Business-Flows.md) | Learning loop, assessment lifecycle, content verification |
| 18 | [Data-Flows.md](./18-Data-Flows.md) | Data movement, classification, retention and export |
| 19 | [System-Design.md](./19-System-Design.md) | Design decisions, trade-offs, failure modes |
| 20 | [Low-Level-Design.md](./20-Low-Level-Design.md) | Key classes, algorithms, invariants, data structures |
| 21 | [High-Level-Design.md](./21-High-Level-Design.md) | Capability map and cross-module design |
| 22 | [Component-Documentation.md](./22-Component-Documentation.md) | Webview component catalogue |
| 23 | [Module-Documentation.md](./23-Module-Documentation.md) | Core module catalogue with responsibilities |
| 24 | [Codebase-Structure.md](./24-Codebase-Structure.md) | File-by-file map, metrics, largest files |
| 25 | [Folder-Structure.md](./25-Folder-Structure.md) | Directory tree and conventions |

### Operations and quality attributes

| # | Document | Description |
|---|---|---|
| 26 | [Environment-Configuration.md](./26-Environment-Configuration.md) | Prerequisites, settings, env vars, toolchain detection |
| 27 | [Deployment-Guide.md](./27-Deployment-Guide.md) | Build, package, install, publish and rollback |
| 28 | [CICD.md](./28-CICD.md) | Workflows, gates, release process |
| 29 | [Security.md](./29-Security.md) | Threat model, controls, residual risk |
| 30 | [Performance.md](./30-Performance.md) | Rendering, execution, analysis performance |
| 31 | [Scalability.md](./31-Scalability.md) | Growth limits and scaling strategies |
| 32 | [Accessibility.md](./32-Accessibility.md) | Keyboard, ARIA, contrast, motion |
| 33 | [SEO.md](./33-SEO.md) | Marketplace discoverability (not web SEO) |
| 34 | [AEO.md](./34-AEO.md) | Answer-engine readiness of documentation/content |
| 35 | [GEO.md](./35-GEO.md) | Generative-engine readiness of the product corpus |
| 36 | [Observability.md](./36-Observability.md) | Signals available today and gaps |
| 37 | [Logging.md](./37-Logging.md) | Console logging, diagnostics, what is not logged |
| 38 | [Monitoring.md](./38-Monitoring.md) | Health checks, CI monitoring, runtime telemetry status |

### Assessment, planning and governance

| # | Document | Description |
|---|---|---|
| 39 | [Testing-Strategy.md](./39-Testing-Strategy.md) | Test pyramid, suites, commands, coverage gaps |
| 40 | [Manual-Test-Cases.md](./40-Manual-Test-Cases.md) | Executable manual test catalogue |
| 41 | [Risk-Assessment.md](./41-Risk-Assessment.md) | Risk register with likelihood/impact/mitigation |
| 42 | [Technical-Debt.md](./42-Technical-Debt.md) | Debt inventory and prioritisation |
| 43 | [Known-Issues.md](./43-Known-Issues.md) | Defects, limitations and documentation drift |
| 44 | [Improvement-Roadmap.md](./44-Improvement-Roadmap.md) | Sequenced improvement plan |
| 45 | [Future-Features.md](./45-Future-Features.md) | Candidate capabilities grounded in code seams |
| 46 | [Development-Guidelines.md](./46-Development-Guidelines.md) | Local workflow, build, debugging, conventions |
| 47 | [Contribution-Guide.md](./47-Contribution-Guide.md) | Contribution process and review expectations |
| 48 | [Coding-Standards.md](./48-Coding-Standards.md) | TypeScript, React, messaging and security standards |
| 49 | [Glossary.md](./49-Glossary.md) | Domain and technical vocabulary |
| 50 | [Changelog-Summary.md](./50-Changelog-Summary.md) | Release history and documentation reconciliation |

---

## Repository snapshot

| Attribute | Value | Evidence |
|---|---|---|
| Product name | Hack The Algorithms / DAA Learning Companion | `package.json` `name`, `displayName` |
| Extension identifier | `ukown812.hack-the-algorithms` | `package.json` |
| Version | `0.6.4` | `package.json`, `CHANGELOG.md` |
| VS Code engine | `^1.85.0` | `package.json` `engines.vscode` |
| License | MIT | `LICENSE`, `package.json` |
| Primary language | TypeScript (plus embedded C) | `src/**/*.ts`, `*.tsx`, `*.c` |
| Source files | 252 under `src/` | `find src -type f` |
| Source lines (TS/TSX) | 41,858 | `wc -l` over `src` |
| Core / webview / host / shared LOC | 24,701 / 14,723 / 2,093 / 341 | per-directory `wc -l` |
| Unit test files | 38 | `tests/unit/**` |
| Static test call sites | 528 (`it`/`test`) | `grep`; 557 reported passing in `docs/PHASE8_REPORT.md` |
| Algorithms registered | 7 (2 searching, 5 sorting) | `src/core/algorithms/registry.ts` |
| Commands contributed | 12 | `package.json` |
| Webview views | 15 route states | `src/webview/App.tsx` `type View` |
| Message protocol types | 3 (playground, practice, AI) | `src/shared/constants/index.ts` |
| Runtime dependencies | 6 declared (`d3`, `lucide-react`, `react`, `react-dom`, `recharts`, `tailwindcss`) | `package.json`; four appear unused in `src/` |
| CI workflows | 3 (`ci.yml`, `test.yml`, `release.yml`) | `.github/workflows/` |

---

## Documentation conventions

1. **Evidence first.** Each document ends with *Code References*, *Related Files*,
   *Dependencies*, *Recommendations* and *Future Improvements*, plus cross-links.
2. **No invented behaviour.** If something is not implemented, it is labelled
   *not implemented* or *Unable to determine from repository*.
3. **Diagram rule.** Mermaid diagrams describe only relationships visible in code.
4. **Numbering is stable.** Links use the `NN-Name.md` filenames above; renaming a
   document requires updating every reference.
5. **Version drift.** Pre-existing files in `docs/` are treated as historical
   artefacts. Where they disagree with code, code wins and the drift is recorded in
   [43-Known-Issues.md](./43-Known-Issues.md) and [50-Changelog-Summary.md](./50-Changelog-Summary.md).

---

## Quick verification commands

```bash
npm ci
npm run check-types
npm run lint
npm run compile
npm test
npx vsce package --no-dependencies
```

These are the same commands used by CI; see [28-CICD.md](./28-CICD.md).

---

## Overview

This index covers the complete reverse-engineered documentation of the repository at
version `0.6.4`. It provides reading paths per role, a document catalogue, a repository
snapshot with measured values, documentation conventions and the verification commands.
Each linked document follows the same structure: purpose, overview, detailed sections,
code references, related files, dependencies, recommendations and future improvements.

## Code References

| Evidence used for this suite | Path |
|---|---|
| Manifest, scripts, dependencies, contributions | `package.json` |
| Feature and phase history | `README.md`, `CHANGELOG.md` |
| Source | `src/core`, `src/extension`, `src/webview`, `src/shared` |
| Tests | `tests/unit`, `test/` |
| Build and tooling | `esbuild.js`, `tsconfig.json`, `vitest.config.ts`, `eslint.config.mjs`, `.prettierrc` |
| CI/CD | `.github/workflows/ci.yml`, `test.yml`, `release.yml` |
| Prior documentation | `docs/**` |

## Related Files

- `documents/01-Project-Overview.md` through `documents/50-Changelog-Summary.md`
- `documents/49-Glossary.md` for terminology
- `documents/24-Codebase-Structure.md` for metrics and hotspots
- `documents/43-Known-Issues.md` for verified defects and limitations

## Dependencies

This documentation set has no runtime dependencies. It describes a project whose
runtime depends on VS Code ≥ 1.85, Node.js built-ins, optional GCC/GDB, and optional
AI providers. The documentation itself was produced by static repository analysis; no
network calls to project services were made.

## Recommendations

1. Treat `documents/` as the canonical documentation set and mark `docs/` as historical.
2. Update the affected documents in the same pull request as behaviour changes.
3. Automate link validation (the current set has zero broken internal links).
4. Add screenshots and a demo recording to the README/Marketplace listing.
5. Keep the repository snapshot table current per release.

## Future Improvements

- Generate API and message tables from TypeScript types to prevent drift.
- Add per-module diagrams and sequence diagrams as features grow.
- Publish a versioned documentation site if a public website is introduced.
- Add ADR files for future architectural decisions.

## See also

- [01-Project-Overview.md](./01-Project-Overview.md)
- [07-Software-Architecture.md](./07-Software-Architecture.md)
- [13-API-Documentation.md](./13-API-Documentation.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
