# Privacy & Security

- No personal data is sent to external providers unless explicitly opted in.
- Default `allowExternalContext: false` prevents user-selected context from leaving the local provider.
- API keys are encrypted in **VS Code SecretStorage** and never appear in logs or repositories.
- Source code (`src/`, `package.json`, `dist/`) was not modified during development.
- Zero secrets exposed in assets (verified in audit).
