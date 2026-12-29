# Development Setup

- **Node.js:** 22 (via `actions/setup-node@v4`)
- **VS Code:** ^1.85.0
- **React / React DOM:** ^18.3.0
- **Tailwind CSS:** ^3.4.0
- **Esbuild:** ^0.24.0
- **VSCode extensions:** ^1.85.0

## Build & PreLaunch

```json
{
  "name": "Launch Extension",
  "type": "extensionHost",
  "request": "launch",
  "args": ["--extensionDevelopmentPath=${workspaceFolder}"],
  "outFiles": ["${workspaceFolder}/dist/**/*.js"],
  "preLaunchTask": "npm:compile"
}
```

`npm run compile` rebuilds `dist/`. The CI workflow runs `npm ci`, `check-types`, `lint`, `compile`, and `test` on push/PRs.
