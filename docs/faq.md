# FAQ

**Q1: Can I use it offline?**
Yes — the `local` provider works without any API call. Only `local-llm` requires a running Ollama model server.

**Q2: Do I need an API key?**
Only if you choose `openai` or `gemini`. Otherwise, everything runs offline using the bundled verified corpus.

**Q3: How do I export reports?**
Call `exportReport(content, fileName, languageId)` to save text documents.

**Q4: Is my model server required?**
Only for `local-llm`. For `local` there is none.

**Q5: Where is my secret storage?**
VS Code Secret Storage, keys prefixed `daaCompanion.ai.key.` (e.g., `daaCompanion.ai.key.api`). Consent gate required before first use.
