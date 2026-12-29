# Contribution Guide

- Fork the repo, clone locally.
- Install dependencies: `npm install`.
- Create a branch: `git checkout -b feature/my-feature`.
- Make changes, run tests: `npm run test && npm run lint && npm run check-types`.
- Commit with clear messages.
- Push and open a Pull Request against `master` or `main`.
- Follow CI workflow (`ci.yml`): checkout, setup-node, npm ci, checks, compile, test.
- Update CHANGELOG.md per Phase 9 polish.
