# Configuration

Edit `src/webview/components/Theme.ts` or VS Code settings. Key sections:

### AI Assistant Settings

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

- `provider`: `local` = offline, zero-key answers from bundled resources. `local-llm` = connects to your Ollama model server. `openai`/`gemini` = external providers (API keys in SecretStorage).
- `temperature`: 0.4 (sampling temp). `maxTokens`: 1500 per answer. `timeoutMs`: 60 000 ms. `maxContextMessages`: 12. `maxContextCharacters`: 12 000.
- `useLocalResources`: true loads the verified corpus into context automatically.
- `allowExternalContext`: **false** by default — user-selected context may never leave the local provider.
