# Build and Packaging

- `npm run compile` → `dist/extension.js` (esbuild, node18, sourcemaps, minify off by default).
- Webview bundle: `dist/webview.js` (Iife format, jsx automatic, react import).
- `npm run package` → VSCE package publish.
- Source map generation enabled (`sourcemap: true`).
- Watch mode: `node esbuild.js --watch`.
- Overrides: diff ^8.0.4, serialize-javascript ^7.0.6.
