# Security Controls

- No shell access, temporary working directories, or output caps.
- Argument validation on every command.
- Process tree cleanup after completion.
- Output capped (stdout/stderr limited).
- API keys never leave VS Code; stored encrypted in **SecretStorage** with a consent gate.
- Execution security: no arbitrary code execution inside the extension.
