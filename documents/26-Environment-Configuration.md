# 26 — Environment Configuration

## Purpose

List everything required to develop, run and configure the extension: Node/npm
versions, VS Code engine, toolchain prerequisites, environment variables, extension
settings, storage locations and platform-specific notes.

## Overview

The extension itself needs only VS Code. The playground module additionally needs GCC;
debugging needs GDB. Optional AI providers need keys or a local model server. No `.env`
file is used by the product; configuration is through VS Code settings and SecretStorage.

## Detailed sections

### 1. Development prerequisites

| Tool | Version | Source |
|---|---|---|
| Node.js | 18+ target; CI uses 22 | `esbuild.js` target, workflows |
| npm | bundled with Node | `package-lock.json` |
| TypeScript | `^5.7.0` | devDependencies |
| VS Code | `^1.85.0` | `engines.vscode` |
| Git | any recent | repository workflow |
| GCC | platform-dependent | user machine |
| GDB | optional | user machine |

### 2. Install and bootstrap

```bash
git clone https://github.com/ukown812/hack-the-algorithms.git
cd hack-the-algorithms
npm ci
npm run compile
```

Open the folder in VS Code and press `F5` (uses `.vscode/launch.json`) to start an
Extension Development Host.

### 3. Scripts

| Script | Command | Purpose |
|---|---|---|
| `compile` | `node esbuild.js` | Production bundles |
| `watch` | `node esbuild.js --watch` | Rebuild on change |
| `check-types` | `tsc --noEmit` | Type check |
| `lint` | `eslint src --ext .ts,.tsx` | Lint |
| `test` | `vitest run` | Unit tests |
| `package` | `vsce package` | VSIX |
| `vscode:prepublish` | `npm run compile` | Pre-package build |

### 4. Environment variables

| Variable | Used by | Required | Notes |
|---|---|---|---|
| `VSCE_PAT` | `release.yml` publish job | For publishing | Marketplace personal access token |
| `NODE_ENV` | `esbuild.js` define | No | Set automatically at build |
| `PATH`, `HOME`, `TMPDIR`, etc. | Execution sanitised env | Runtime | A small allow-list is passed to student programs |

**No product `.env` file exists.** API keys are not environment variables; they are
stored in VS Code SecretStorage through the settings UI.

### 5. VS Code settings contributed

| Setting | Type | Default | Range/values |
|---|---|---|---|
| `daaCompanion.ai.provider` | string enum | `local` | `local`, `local-llm`, `openai`, `gemini` |
| `daaCompanion.ai.model` | string | `''` | provider default when empty |
| `daaCompanion.ai.temperature` | number | `0.4` | 0–2 |
| `daaCompanion.ai.maxTokens` | number | `1500` | ≥ 64 |
| `daaCompanion.ai.timeoutMs` | number | `60000` | 1,000–300,000 |
| `daaCompanion.ai.maxContextMessages` | number | `12` | ≥ 1 |
| `daaCompanion.ai.maxContextCharacters` | number | `12000` | ≥ 500 |
| `daaCompanion.ai.useLocalResources` | boolean | `true` | — |
| `daaCompanion.ai.allowExternalContext` | boolean | `false` | consent |
| `daaCompanion.ai.streaming` | boolean | `true` | — |
| `daaCompanion.ai.localBaseUrl` | string | `http://localhost:11434` | local model server |

Runtime clamping (`mergeAIConfiguration`): temperature 0–2, maxTokens 64–32,000,
timeout 1,000–300,000 ms, context messages 1–50, context characters 500–100,000.

### 6. Execution configuration defaults

From `src/core/execution/ExecutionConfig.ts`:

| Setting | Default | Range |
|---|---|---|
| Language | `c` | fixed |
| Standard | `c11` | C99/C11/C17 |
| Optimization | `O0` | O0/O1/O2 |
| Timeout | 5,000 ms | 250–60,000 ms |
| Max output | 256 KiB | 1 KiB–4 MiB |
| Debug symbols | `true` | — |

### 7. Toolchain detection

`CompilerDetector` probes well-known paths per platform and verifies with
`gcc --version` plus a compile-and-run smoke test.

| Platform | Typical toolchains hinted |
|---|---|
| Windows | MSYS2, MinGW-w64, TDM-GCC, Strawberry Perl GCC |
| macOS | Xcode Command Line Tools (`clang`/`gcc` shim) |
| Linux | `build-essential`, distro GCC |

GDB is located through platform candidate paths; the debugging feature is unavailable
without it. Exact candidate lists are in `CompilerDetector.ts`.

### 8. Storage locations

| Item | Location |
|---|---|
| Learning data | VS Code global state key `daa.learningData` |
| Program index | Workspace state key `daa.playground.programs` |
| Test cases | Workspace state key `daa.playground.testCases` |
| Execution history | Global state key `daa.playground.history` |
| Program sources | `<workspace>/.daa-playground/programs/*.c` or global storage `programs/` |
| AI keys | SecretStorage key `daa.ai.key.<provider>` |
| Build artifacts | OS temp `daa-build-*`, `daa-run-*` |

### 9. Network configuration

| Destination | When | Configurable |
|---|---|---|
| OpenAI API | provider `openai` | model, timeout |
| Gemini API | provider `gemini` | model, timeout |
| Local model server | provider `local-llm` | `localBaseUrl` |
| Localhost | default local LLM | base URL |

No proxy setting is implemented. Corporate proxies must be configured at the OS/VS Code
level (Node fetch behaviour).

### 10. Platform notes

| Platform | Notes |
|---|---|
| Windows | `taskkill /T /F` for process trees; `program.exe` output name; MSYS2/MinGW paths |
| macOS | Xcode CLT required; `gcc` may be clang; GDB often replaced by LLDB (not supported) |
| Linux | `build-essential` recommended; process groups via `detached` + SIGKILL |

**macOS caveat:** the code uses GDB specifically. On macOS, GDB is not provided by
default and may require signing; debugging may be unavailable. This is a documented
limitation rather than a code-supported LLDB path.

### 11. Workspace trust

No `capabilities.untrustedWorkspaces` declaration exists and no `isTrusted` check was
found. Treat the extension as fully enabled in untrusted workspaces, with the associated
execution risk.

### 12. Reproducibility checklist

```bash
node -v            # 18+ (22 recommended)
npm -v
gcc --version
gdb --version      # optional
npm ci
npm run check-types
npm run lint
npm test
npm run compile
npx vsce package --no-dependencies
```

## Code References

| Concern | File |
|---|---|
| Scripts/deps/engine/settings | `package.json` |
| Build defines | `esbuild.js` |
| Execution defaults | `src/core/execution/ExecutionConfig.ts` |
| Toolchain detection | `src/core/compiler/CompilerDetector.ts` |
| AI defaults | `src/core/ai/types/index.ts` |
| AI clamping/validation | `src/core/ai/AIConfiguration.ts` |
| Storage keys | `src/extension/services/program-storage.ts`, `AISecretStorage.ts` |
| CI Node version | `.github/workflows/*.yml` |

## Related Files

- `documents/27-Deployment-Guide.md`
- `documents/28-CICD.md`
- `documents/37-Logging.md`
- `docs/INSTALLATION.md`

## Dependencies

Node/npm for development; VS Code at runtime; GCC/GDB optional per feature; AI
credentials optional.

## Recommendations

1. Declare `capabilities.untrustedWorkspaces`.
2. Add a `doctor` command that checks Node-independent runtime prerequisites (GCC/GDB).
3. Document macOS debugging limitations prominently.
4. Add `.daa-playground/` to the recommended user `.gitignore`.
5. Pin Node version in `.nvmrc`/`engines` for contributors.

## Future Improvements

- Bundled or auto-detected portable GCC for Windows.
- LLDB support for macOS.
- Proxy configuration passthrough.

## See also

- [27-Deployment-Guide.md](./27-Deployment-Guide.md)
- [29-Security.md](./29-Security.md)
- [43-Known-Issues.md](./43-Known-Issues.md)
