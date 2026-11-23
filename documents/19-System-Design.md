# 19 — System Design

## Purpose

Record the significant design decisions, the alternatives considered, the trade-offs
accepted, and the system-level invariants that keep the product coherent. This is a
decision record, not a file tour.

## Overview

The design optimises for **trust, determinism and zero operations** over feature
breadth or scalability. It deliberately avoids a backend, a database and a UI framework,
and it keeps privileged work in one process. Most trade-offs follow from that stance.

## Detailed sections

### 1. Design principles observed

| Principle | Implementation | Consequence |
|---|---|---|
| Evidence over assertion | Deterministic traces; instrumented counters; real compiler output | More engine code; defensible teaching |
| One trusted process | All privileged work in the host | Clear boundary; some host blocking |
| Offline first | Local provider default; bundled corpus | No server; bounded AI quality |
| Explicit consent | Context attached manually; external filter | Slight friction; strong privacy |
| Local ownership | VS Code state + files; JSON export | No sync; user control |
| Separate data classes | Four complexity classes | More UI; no misleading merges |
| Provider independence | `AIProvider` interface + registry | Adapter work for each provider |
| Deterministic content | Content in TypeScript/C | Type-safe; larger bundle; no CMS updates |

### 2. Key decisions

#### D-1: Extension host + webview split

- **Chosen:** two bundles, `postMessage`, no Node in the webview.
- **Alternatives:** single Node process with an embedded browser view; exposing a
  generic RPC bridge.
- **Trade-off:** a serialisation boundary and duplicated protocol definitions, in
  exchange for a real security boundary and Marketplace compatibility.
- **Evidence:** `esbuild.js` (two contexts), `getWebviewOptions`, `src/shared/constants`.

#### D-2: Deterministic trace generators, not source execution

- **Chosen:** handwritten TypeScript generators that mirror algorithms.
- **Alternatives:** instrumenting and executing the C code, or interpreting pseudocode.
- **Trade-off:** generators must be kept in sync with C implementations; no arbitrary
  algorithm visualisation.
- **Mitigation:** unit tests assert trace determinism and expected step counts.
- **Evidence:** `src/core/visualization/generators/*`.

#### D-3: Real toolchain over a simulated runner

- **Chosen:** local GCC and GDB adapters.
- **Alternatives:** WASM compilation, remote judge, simulated diagnostics.
- **Trade-off:** platform/setup variance and security exposure.
- **Mitigation:** detection, install hints, argument validation, timeouts, documented
  limits.
- **Evidence:** `CompilerDetector`, `GCCCompiler`, `GDBAdapter`.

#### D-4: Local state over a database

- **Chosen:** VS Code `globalState`/`workspaceState`, files, SecretStorage.
- **Alternatives:** SQLite, IndexedDB, cloud sync.
- **Trade-off:** no queries/indexes, size limits, no cross-device sync.
- **Mitigation:** small datasets, derived statistics, JSON export/import.
- **Evidence:** `LearningDataStore`, `program-storage.ts`.

#### D-5: Provider abstraction with consent filter in the service

- **Chosen:** `AIService` applies withholding before building the request.
- **Alternatives:** filter in each provider, or in the UI.
- **Trade-off:** the service must know about context kinds; providers stay simple.
- **Why:** a single choke point is auditable; providers cannot bypass it.
- **Evidence:** `AIService.ask`, `AIContextKind`.

#### D-6: Separate theoretical, instrumented, estimated and measured data

- **Chosen:** distinct types and labels; reports carry the classification.
- **Alternatives:** a single "complexity" number.
- **Trade-off:** more UI and explanation work.
- **Why:** the product's educational claim depends on not conflating measurement with
  theory.
- **Evidence:** `types/ComplexityAnalysis.ts`, `OperationMetrics.ts`, `SpaceMetrics.ts`,
  `BenchmarkResult.ts`, README classification table.

#### D-7: Generated questions require review

- **Chosen:** drafts with `pending/approved/rejected`; verified bank untouched.
- **Alternatives:** direct insertion into the bank.
- **Trade-off:** extra UI and state.
- **Why:** prevents unverified content from being scored as authoritative.
- **Evidence:** `QuestionDraftService`, `AIQuestionReview`, `AIService.generateQuestions`.

### 3. Trade-off summary

| Quality attribute | Design stance | Cost |
|---|---|---|
| Security | Strong boundary, no shell, secret isolation | Protocol complexity, blocking compile |
| Correctness | Instrumented engines, tests | Engine maintenance |
| Performance | Renderer computation, windowed timeline | Host blocking on compile; no workers |
| Scalability | Local, single user | No multi-user/classroom scale-out |
| Maintainability | Modular core, strict TS | Large facade files, legacy configs |
| Portability | Node built-ins + VS Code API | Toolchain variance |
| Observability | Console logs only | No production diagnosability |

### 4. System invariants

1. The webview never imports `vscode` or Node modules.
2. Credentials exist only in `SecretStorage` and host memory during a request.
3. User-selected context never reaches an external provider without consent.
4. Operation counts are produced by instrumented execution, never estimated from Big-O.
5. Benchmark timings describe TypeScript execution, not native C.
6. A coding solution is accepted only if every test passes.
7. Unknown/corrupt learning data is normalised, never fatal.
8. Program execution never uses a shell.
9. Every process run is bounded by timeout and output cap.
10. The verified question bank is never mutated by generated content.

### 5. Cross-cutting flows

```mermaid
flowchart TB
  subgraph Input
    CMD[Command/UI]
    SELECT[Editor selection]
    INPUT[Algorithm input]
    CODE[C source]
  end
  subgraph Host
    ROUTE[Router]
    SVC[Services]
    PROC[Process adapters]
    STATE[(State/Secrets)]
  end
  subgraph Output
    RESULT[Result payload]
    TRACE[Trace/steps]
    REPORT[Report file]
  end
  CMD --> ROUTE --> SVC
  SELECT --> ROUTE
  INPUT --> TRACE
  CODE --> PROC
  PROC --> RESULT
  SVC --> STATE
  SVC --> RESULT
  SVC --> REPORT
  RESULT --> CMD
```

### 6. Failure design

| Failure class | Design response |
|---|---|
| Missing dependency (GCC/GDB) | Capability disabled with actionable guidance |
| Invalid input | Validation before generation/execution; typed error |
| Timeout | Bounded wait; terminate; explicit status |
| Partial data | Normalise and continue |
| Provider failure | Typed error, retry guidance, offline fallback remains |
| Protocol race | Readiness handshake + queue |
| Corrupt UI state | Page-level guards; no global crash handler |

### 7. Constraints driving design

- VS Code API surface and webview sandbox.
- Marketplace packaging expectations (single VSIX, no dynamic downloads).
- No infrastructure budget.
- Educational accuracy requirements.
- Single-maintainer capacity.

### 8. Design debt accepted

| Debt | Why accepted | Trigger to revisit |
|---|---|---|
| Central message router | Simple initially | Adding a fourth protocol |
| Hand-rolled view switch | Few views | > 20 views or deep linking needs |
| Synchronous compile | Simplicity | Host responsiveness complaints |
| No payload validation | Trusted webview assumption | Security review or external messages |
| Duplicate question services | Phase evolution | Confusing ownership |
| Unused UI dependencies | Historical | Release size/audit |

## Code References

| Decision | Evidence |
|---|---|
| Dual bundle | `esbuild.js` |
| Trace generators | `src/core/visualization/generators` |
| Toolchain | `src/core/compiler`, `src/core/execution`, `src/core/debugging` |
| Local state | `src/core/storage`, `src/extension/services/program-storage.ts` |
| Consent | `src/core/ai/AIService.ts` |
| Data classes | `src/core/complexity/types/*` |
| Review workflow | `src/core/ai/QuestionDraftService.ts` |

## Related Files

- `documents/07-Software-Architecture.md`
- `documents/20-Low-Level-Design.md`
- `documents/21-High-Level-Design.md`
- `documents/42-Technical-Debt.md`

## Dependencies

Design decisions depend on VS Code's extension/webview model and Node's child-process
API. No external orchestration technology.

## Recommendations

1. Record future decisions as ADRs in this folder.
2. Revisit synchronous compilation before scaling content size.
3. Add payload validation to make the trusted-webview assumption explicit and testable.
4. Consolidate question storage.

## Future Improvements

- Worker-based computation to protect UI responsiveness.
- Optional sandboxed execution mode.
- A formal protocol schema.

## See also

- [19-System-Design.md](./19-System-Design.md)
- [20-Low-Level-Design.md](./20-Low-Level-Design.md)
- [29-Security.md](./29-Security.md)
- [30-Performance.md](./30-Performance.md)
