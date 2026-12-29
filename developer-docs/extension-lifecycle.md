# Extension Lifecycle

- **Activate** via launch.json preLaunchTask `npm:compile`.
- **Deactivate**: no cleanup required (Phase 1).
- **Testing**: `npm run test` (vitest) + `npm run lint` + `npm run check-types`.
- **Build**: `npm run compile` produces `dist/extension.js`; webview bundle `dist/webview.js`.
- **Program Storage**: saved programs as workspace files, workspace test cases, global execution history.
- **Debugging**: GDB integration (breakpoints, continue/step over/into/exit, stop). Variable inspector with expandable arrays and call stack panel.
- **Execution Engine**: stdin/stdout/stderr capture, output caps, timeouts, cancellation.
- **Input Panel**: reusable presets for standard inputs.
