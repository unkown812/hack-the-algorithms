# 06 — Technical Requirements Document (TRD)

## Purpose

Specify the technical stack, architecture constraints, interfaces, non-functional
requirements and engineering standards required to build, test, package and operate the
DAA Learning Companion. It supersedes the original `docs/TRD.md`, which described only
Phases 1–2.

## Overview

The product is a two-target TypeScript application bundled by esbuild:

1. **Extension host** — Node.js CommonJS bundle, externalising `vscode`, executing
   privileged operations.
2. **Webview** — browser IIFE bundle, React 18, rendering the learning UI.

Domain logic in `src/core` is shared by both targets and must therefore avoid Node and
VS Code imports at module top level (Node built-ins are imported only in host-only
modules such as `compiler/`, `execution/`, `debugging/`).

## Detailed sections

### 1. Technology stack

| Layer | Technology | Version / constraint | Evidence |
|---|---|---|---|
| Language | TypeScript | `^5.7.0` | `package.json` |
| Runtime | Node.js | bundle target `node18`; CI Node 22 | `esbuild.js`, workflows |
| Host platform | VS Code Extension API | `^1.85.0` | `package.json` |
| UI | React + React DOM | `^18.3.0` | `package.json` |
| UI primitives | Custom `Box`/`Flex`/`Text`/`Button` | inline styles + tokens | `components/primitives.tsx` |
| Styling | CSS-in-JS objects + VS Code CSS variables | no CSS pipeline | `components/Theme.ts` |
| Bundler | esbuild | `^0.24.0` | `esbuild.js` |
| Package manager | npm | lockfile present | `package-lock.json` |
| Unit tests | Vitest | `^2.0.0` | `vitest.config.ts` |
| DOM tests | Vitest + react-dom test renderer | no Testing Library dependency | `tests/unit/**/*.test.tsx` |
| Integration test scaffold | `@vscode/test-cli` | `test/extension.test.js` | `.vscode-test.mjs` |
| Lint | ESLint 9 flat config + typescript-eslint | `^9`, `^8.72` | `eslint.config.mjs` |
| Formatting | Prettier | `^3`, config present | `.prettierrc` |
| Packaging | `@vscode/vsce` | `^3.0.0` | `package.json` scripts |
| External toolchain | GCC, GDB | detected at runtime | `core/compiler`, `core/debugging` |
| Optional AI | OpenAI, Gemini, Ollama-compatible server | HTTPS/HTTP | `core/ai/providers` |

Declared but not imported in `src/`: `d3`, `recharts`, `lucide-react`, `tailwindcss`.
They are installed dependencies; no source file imports them and no Tailwind config or
CSS entry exists. See [42-Technical-Debt.md](./42-Technical-Debt.md).

### 2. Architecture requirements

| ID | Requirement | Rationale | Verification |
|---|---|---|---|
| AR-1 | Privileged operations only in the extension host | Webview must not access Node/FS/process | Code review; `localResourceRoots` |
| AR-2 | Webview communication via typed `postMessage` | Single auditable boundary | `shared/constants` message maps |
| AR-3 | Domain core free of VS Code imports | Reuse in both bundles and tests | imports in `core/**` |
| AR-4 | Deterministic visualisation traces | Reproducible teaching and tests | generator unit tests |
| AR-5 | Counting conventions documented and enforced | Numbers must be defensible | `CountingConventions.ts` |
| AR-6 | File/process operations use argument arrays, never shell strings | Injection prevention | `GCCCompiler`, `ProcessManager`, `GDBAdapter` |
| AR-7 | Credentials only in SecretStorage | Security | `AISecretStorage` |
| AR-8 | Persistence tolerant of corrupt/old data | Never break activation | `normalizeLearningData` |
| AR-9 | Webview CSP with per-load nonce | XSS mitigation | `getWebviewContent` |
| AR-10 | Build produces two bundles only | Marketable VSIX size | `esbuild.js` |

### 3. Interface requirements

#### 3.1 Host↔webview protocol

- Transport: `webview.postMessage` / `acquireVsCodeApi().postMessage`.
- Envelope: `{ type: string; payload?: unknown }`.
- Three namespaced sets: `PLAYGROUND_MESSAGES`, `PRACTICE_MESSAGES`, `AI_MESSAGES`,
  plus a small set of core messages (`GET_ALGORITHMS`, `GET_ALGORITHM_DETAIL`,
  `EXPORT_REPORT`, `OPEN_VIEW`, `DAA_WEBVIEW_READY`).
- Startup handshake: the webview posts `DAA_WEBVIEW_READY`; the host flushes queued
  messages (`pendingWebviewMessages`).
- Unknown message types are ignored by the router.

Full catalogue: [13-API-Documentation.md](./13-API-Documentation.md).

#### 3.2 External process interface

- GCC invoked with `spawnSync(executable, args, { shell: false })`.
- Program execution via `spawn(executable, args, { shell: false, detached: !win32 })`.
- GDB via `spawn(gdb, ['--interpreter=mi2', '--quiet', '--nx', binary])`.
- No network access from executed programs is prevented; only time/output are bounded.

#### 3.3 Third-party HTTP interface

- OpenAI and Gemini requests are made from the host with `fetch`-style provider code
  (`providers/OpenAIProvider.ts`, `GeminiProvider.ts`); keys are passed per request.
- Local LLM uses a configurable base URL (default `http://localhost:11434`).

### 4. Data requirements

| Data | Storage | Format | Lifetime |
|---|---|---|---|
| Learning progress | `context.globalState['daa.learningData']` | `LearningData` JSON | Until reset |
| Program sources | Workspace `.daa-playground/programs/*.c` or global storage | C text | Until deleted |
| Program index/test cases | `workspaceState` | JSON | Workspace lifetime |
| Execution history | `globalState['daa.playground.history']` | JSON, max 50 | Rolling |
| AI API keys | `SecretStorage['daa.ai.key.<provider>']` | string | Until cleared |
| Question drafts / approvals | `ApprovedQuestionService` state (host) | JSON | Until cleared |
| Settings | VS Code configuration `daaCompanion.ai.*` | typed primitives | User-controlled |

There is no relational database, ORM, migration framework or query language. Schema
evolution is handled by `normalizeLearningData` and `DataMigrationService`
(`LEARNING_DATA_VERSION = 1`).

### 5. Non-functional requirements

| ID | Category | Requirement | Target |
|---|---|---|---|
| NFR-1 | Performance | Webview first paint after data load | < 1 s on a typical laptop |
| NFR-2 | Performance | Trace generation | ≤ 10k steps without UI freeze |
| NFR-3 | Performance | Benchmark trials yield to event loop | yes (`BenchmarkRunner`) |
| NFR-4 | Reliability | Corrupt state never prevents activation | yes (`normalizeLearningData`) |
| NFR-5 | Security | No shell invocation with user text | enforced by API usage |
| NFR-6 | Security | Output caps | default 256 KiB, max 4 MiB |
| NFR-7 | Security | Execution timeout | default 5 s, max 60 s |
| NFR-8 | Privacy | External context requires consent | `allowExternalContext` |
| NFR-9 | Accessibility | Navigation landmark + `aria-current` | implemented |
| NFR-10 | Portability | Windows/macOS/Linux code paths | platform branches present |
| NFR-11 | Maintainability | Strict TypeScript | `strict`, `noUnusedLocals/Parameters` |
| NFR-12 | Testability | 38 unit test files | `tests/unit` |

### 6. Build and packaging requirements

| Stage | Command | Output |
|---|---|---|
| Type check | `npm run check-types` (`tsc --noEmit`) | exit code |
| Lint | `npm run lint` (`eslint src --ext .ts,.tsx`) | exit code |
| Build | `npm run compile` (`node esbuild.js`) | `dist/extension.js`, `dist/webview.js` |
| Test | `npm test` (`vitest run`) | report |
| Package | `npm run package` (`vsce package`) | `.vsix` |

`vscode:prepublish` runs `npm run compile`. `vsce package` in CI uses
`--no-dependencies` because the bundle is self-contained.

`.vscodeignore` excludes `src/`, `tests/`, `test/`, configs, workflows and maps from the
package; `dist/`, `media/` and `resources/` remain.

### 7. Testing requirements

| Layer | Requirement | Current state |
|---|---|---|
| Static | Types and lint clean | Required in CI |
| Unit | Core logic covered | 38 files, 557 reported |
| UI unit | Pages render in jsdom-like environment | selected pages tested |
| Integration | Activate extension, open webview | scaffold only |
| E2E | Real VS Code + toolchain workflows | not implemented |
| Toolchain | Real GCC/GDB on each OS | one platform-dependent test |

Standards: no paid AI calls in CI, providers mocked, deterministic assertions, no
fabricated results. See [39-Testing-Strategy.md](./39-Testing-Strategy.md).

### 8. Coding and quality requirements

- TypeScript strict mode; no implicit `any`; unused locals/params are errors.
- 2-space indentation, single quotes, semicolons, LF, print width 100 (Prettier).
- ESLint rules include `eqeqeq`, `curly`, `prefer-const`, `no-throw-literal`,
  `require-await`, `sort-vars`, `vars-on-top`, `yoda`.
- Prefer pure functions in `core`; inject side effects (storage, processes).
- All user-visible errors must be actionable and must not expose credentials.
- New message types must be added to the shared constants and the host router.

See [48-Coding-Standards.md](./48-Coding-Standards.md).

### 9. Deployment requirements

- Target: VS Code Marketplace plus downloadable VSIX.
- CI must run on Ubuntu with Node 22.
- Release requires `VSCE_PAT` in a `marketplace` environment.
- Version must match `package.json` and `CHANGELOG.md`.

See [27-Deployment-Guide.md](./27-Deployment-Guide.md) and [28-CICD.md](./28-CICD.md).

### 10. Constraints and known deviations

| Constraint | Deviation observed |
|---|---|
| Single lint config | Both `.eslintrc.json` and `eslint.config.mjs` exist; scripts use flat config implicitly |
| Declared deps should be used | Four UI/visualisation packages unused |
| TRD claimed Tailwind + Lucide | Neither is imported; styling is inline objects |
| Docs claimed "future" quizzes | Already implemented |
| Roadmap phase numbering | Conflicts with changelog/audit |

## Code References

| Topic | File |
|---|---|
| Build targets | `esbuild.js` |
| Type config | `tsconfig.json` |
| Lint/format | `eslint.config.mjs`, `.eslintrc.json`, `.prettierrc` |
| Test config | `vitest.config.ts`, `.vscode-test.mjs` |
| Manifest/scripts | `package.json` |
| Packaging excludes | `.vscodeignore` |
| Protocol constants | `src/shared/constants/index.ts` |
| Execution limits | `src/core/execution/ExecutionConfig.ts` |

## Related Files

- `docs/TRD.md` (superseded)
- `docs/ARCHITECTURE.md`
- `documents/07-Software-Architecture.md`
- `documents/13-API-Documentation.md`

## Dependencies

All runtime dependencies are bundled except `vscode`; Node built-ins are externalised
implicitly by the Node platform. External binaries are user-provided.

## Recommendations

1. Delete the legacy `.eslintrc.json` or document why both configs exist.
2. Remove or adopt `d3`, `recharts`, `lucide-react`, `tailwindcss`.
3. Make the webview test environment explicit (Vitest environment config).
4. Add an integration test that asserts the activation contract.
5. Add a dependency audit step to CI.

## Future Improvements

- Adopt a single flat ESLint config and include tests in linting.
- Introduce a type-safe message contract generator shared by host and webview.
- Add coverage reporting and thresholds for `src/core`.
- Add reproducible cross-platform toolchain CI.

## See also

- [07-Software-Architecture.md](./07-Software-Architecture.md)
- [26-Environment-Configuration.md](./26-Environment-Configuration.md)
- [28-CICD.md](./28-CICD.md)
- [48-Coding-Standards.md](./48-Coding-Standards.md)
