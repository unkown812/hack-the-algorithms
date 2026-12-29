# Release Process

1. Run full test suite: `npm run test`.
2. Lint: `npm run lint`.
3. Type check: `npm run check-types`.
4. Compile: `npm run compile`.
5. Review audit report (PHASE 8, v0.6.4).
6. Publish to VS Code Marketplace (separate from this repo's README).
7. Tag version bump in `package.json` (`1.0.1` → next minor).
