# 26 — Environment Configuration

## Purpose

To document required, optional and default configuration of the extension and its
development environment.

## Overview

Configuration surfaces:

1. VS Code extension settings (contributed via `package.json`
   `contributes.configuration`).
2. AI assistant settings (`daaCompanion.ai.*`).
3. Toolchain/compiler settings used by the playground.
4. Development environment (Node 22, npm, VS Code engine ^1.85.0).

## Detailed Sections

### 26.1 AI assistant settings

| Setting | Type | Default | Purpose |
|---|---|---|---|
| `daaCompanion.ai.provider` | string enum | `local` | `local`, `local-llm`, `openai`, `gemini` |
| `daaCompanion.ai.model` | string | `""` | Model id; empty = provider default |
| `daaCompanion.ai.temperature` | number | `0.4` | 0–2 |
| `daaCompanion.ai.maxTokens` | number | `1500` | Min 64 |
| `daaCompanion.ai.timeoutMs` | number | `60000` | 1000–300000 |
| `daaCompanion.ai.maxContextMessages` | number | `12` | 1+ |
| `daaCompanion.ai.maxContextCharacters` | number | `12000` | 500+ |
| `daaCompanion.ai.useLocalResources` | boolean | `true` | Include bundled verified resources |
| `daaCompanion.ai.allowExternalContext` | boolean | `false` | Consent for external context |
| `daaCompanion.ai.streaming` | boolean | `true` | Stream answers |
| `daaCompanion.ai.localBaseUrl` | string | `http://localhost:11434` | Local LLM server (Ollama compatible) |

### 26.2 Toolchain / playground settings

Unable to determine from repository: the exact contributed compiler settings keys
were not enumerated; compiler options are applied through
`UPDATE_COMPILER_CONFIG` / `GET_COMPILER_STATUS` messages.

## Code References

- `package.json` (`contributes.configuration`), `src/core/ai/AIConfiguration.ts`,
  `src/core/compiler/**`.

## Related Files

- [26-Environment-Configuration.md](./26-Environment-Configuration.md) (this file),
  [27-Deployment-Guide.md](./27-Deployment-Guide.md).

## Dependencies

- VS Code settings API.

## Recommendations

- Centralize all settings keys in `src/shared/constants`.

## Future Improvements

- Schema validation for all settings.

---

**Evidence used:** `package.json`, `src/core/ai/AIConfiguration.ts`.

**Unable to determine from repository:** full list of compiler-related contributed
settings keys.
