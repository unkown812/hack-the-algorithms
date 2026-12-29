# Installation

1. Clone:

   ```bash
   git clone https://github.com/ukown812/hack-the-algorithms.git
   cd hack-the-algorithms
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Build the extension (preLaunchTask):

   ```bash
   npm run compile   # → dist/extension.js
   ```

4. Enable in **Extensions** → *Hack The Algorithms*.  
   - Host mode + webview panel.
   - Launch task runs `npm:compile` automatically.

No `.env` files or secrets are stored locally. API keys live only in **VS Code SecretStorage** under `daaCompanion.ai.key.*` and require a user-selected consent gate.

## Configuration

Edit `src/webview/components/Theme.ts` or VS Code settings:

```json
{
  "daaCompanion.ai.provider": "local" | "local-llm" | "openai" | "gemini",
  "daaCompanion.ai.model": "",
  "daaCompanion.ai.temperature": 0.4,
  "daaCompanion.ai.maxTokens": 1500,
  "daaCompanion.ai.timeoutMs": 60000,
  "daaCompanion.ai.maxContextMessages": 12,
  "daaCompanion.ai.maxContextCharacters": 12000,
  "daaCompanion.ai.useLocalResources": true,
  "daaCompanion.ai.allowExternalContext": false,
  "daaCompanion.ai.streaming": true,
  "daaCompanion.ai.localBaseUrl": "http://localhost:11434"
}
```

- **`local`** — bundled verified resources, offline.
- **`local-llm`** — Ollama-compatible model server at `http://localhost:11434`.
- `streaming: true` delivers answers piece‑by‑piece when supported.
- `useLocalResources: true` loads the corpus into context automatically.
