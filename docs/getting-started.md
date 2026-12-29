# Getting Started

## 1. Install the extension

```bash
git clone https://github.com/ukown812/hack-the-algorithms.git
cd hack-the-algorithms
npm install
npm run compile   # runs `preLaunchTask: npm:compile` in VS Code launch.json
```

Open **VS Code** → **Extensions** → search *Hack The Algorithms* and enable it (host mode + webview panel).

## 2. Run tests / lint / type-check

```bash
npm run test      # vitest
npm run lint      # eslint src --ext .ts,.tsx
npm run check-types  # tsc --noEmit
npm run compile   # rebuild dist/
```

The CI workflow (`ci.yml`) runs all four steps on push and PRs.

## 3. Quick commands

| Command | What it opens |
|---|---|
| `hack-the-algorithm.openDashboard` | Main learning dashboard |
| `hack-the-algorithm.openAlgorithmLibrary` | Algorithm Library |
| `hack-the-algorithm.openCodePlayground` | Write, compile, run C programs |
| `hack-the-algorithm.openPractice` | Quizzes, challenges, practical preparation |
| `hack-the-algorithm.openAIAssistant` | AI conversation assistant |
| `hack-the-algorithm.openProgress` | My progress / statistics |
| `hack-the-algorithm.openOnboarding` | Guided tour |

Press **F1**, select code, then pick an action (`explain`, `function`, `pseudocode`, `bugs`, `improve`, `complexity`, `document`, …).

## 4. Webview

A React webview panel renders pages injected from `src/webview/index.tsx`. GSAP timeline `{paused: true}` drives animations; audio tracks and SFX are embedded.
