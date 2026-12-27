<div align="center">

<img src="./media/icon.png" alt="Hack The Algorithms Logo" width="110" />

<h1 align="center">Hack The Algorithms</h1>

<p align="center">
  <strong>An Interactive Algorithm Learning, Visualization &amp; Complexity Analysis Companion for Visual Studio Code</strong>
</p>

<p align="center">
  Master Data Structures &amp; Algorithms (DAA) directly inside VS Code with real-time step-by-step visualizations, a live C/C++ code playground, empirical complexity benchmarking, GDB debugging, and an AI learning assistant.
</p>

<p align="center">
  <a href="https://github.com/unkown812/hack-the-algorithms/releases"><img src="https://img.shields.io/badge/version-1.0.0-58a6ff?style=for-the-badge" alt="Version 1.0.0" /></a>
  <a href="https://code.visualstudio.com/"><img src="https://img.shields.io/badge/VS%20Code-%5E1.85.0-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="VS Code ^1.85.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-3fb950?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/tests-556%20passed-238636?style=for-the-badge&logo=vitest&logoColor=white" alt="Tests 556 Passed" />
</p>

<p align="center">
  <a href="#getting-started"><strong>Get Started</strong></a> •
  <a href="#screenshot-gallery"><strong>Screenshots</strong></a> •
  <a href="#architecture"><strong>Architecture</strong></a> •
  <a href="./docs/USER_GUIDE.md"><strong>Documentation</strong></a> •
  <a href="https://github.com/unkown812/hack-the-algorithms/issues"><strong>Report Bug</strong></a>
</p>

<br />

<img src="./marketing-assets/banners/launch/github-readme-banner.png" alt="Hack The Algorithms Banner" width="92%" />

</div>

---

<h2 align="center"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%2358a6ff" width="22" height="22" alt="" /> Interactive Product Demo</h2>

<p align="center">
  <em>Step-by-step algorithm execution with live telemetry, complexity tracking, and state transitions.</em>
</p>

<p align="center">
  <img src="./assets/demo/visualizer-demo.svg" alt="Hack The Algorithms Interactive Visualizer Demo" width="88%" />
</p>

---

<h2 align="center"><img src="https://api.iconify.design/lucide/rocket.svg?color=%2358a6ff" width="22" height="22" alt="" /> Core Features</h2>

<table>
  <tr>
    <td align="center" width="33%">
      <img src="./marketing-assets/feature-cards/feature-visualizer.png" alt="Algorithm Visualizer" width="100%" />
      <h3>Algorithm Visualizer</h3>
      <p align="left">Step-by-step D3-powered animations for sorting, searching, graphs, trees, and dynamic programming with play, pause, and speed controls.</p>
    </td>
    <td align="center" width="33%">
      <img src="./marketing-assets/feature-cards/feature-code-playground.png" alt="Code Playground" width="100%" />
      <h3>Code Playground</h3>
      <p align="left">Write, compile, and execute C algorithms directly inside VS Code with integrated GCC/Clang compilation, stdout capture, and GDB tracing.</p>
    </td>
    <td align="center" width="33%">
      <img src="./marketing-assets/feature-cards/feature-complexity-analyzer.png" alt="Complexity Analyzer" width="100%" />
      <h3>Complexity Analyzer</h3>
      <p align="left">Measure empirical runtime, operation counts, and Big-O growth curves across varying input sizes using interactive Recharts.</p>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/feature-cards/feature-practice-centre.png" alt="Practice Centre" width="100%" />
      <h3>Practice Centre</h3>
      <p align="left">Structured DAA practicals, coding challenges, and interactive quizzes with automated test-case verification and progress tracking.</p>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/feature-cards/feature-ai-assistant.png" alt="AI Learning Assistant" width="100%" />
      <h3>AI Learning Assistant</h3>
      <p align="left">Context-aware explanations, pseudocode generation, bug detection, and optimization hints powered by local (Ollama) or cloud LLMs.</p>
    </td>
  </tr>
</table>

---

<h2 align="center"><img src="https://api.iconify.design/lucide/wrench.svg?color=%2358a6ff" width="22" height="22" alt="" /> Technology Stack</h2>

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,react,tailwind,d3,nodejs,vscode,vitest,c,git,github" alt="Technology Stack" />
</p>

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Extension Host** | TypeScript 5.7, VS Code API (`^1.85.0`), Node.js | Command orchestration, webview lifecycle, file &amp; workspace integration |
| **Webview UI** | React 18.3, Tailwind CSS 3.4, Lucide React | Responsive dashboard, playground, practice centre, and AI chat |
| **Visualization** | D3.js 7.9, Recharts 2.15 | Algorithm state animations and empirical complexity charts |
| **Execution &amp; Debug** | GCC / Clang, GDB Adapter | Native C compilation, execution, and step-level variable tracing |
| **Build &amp; Quality** | esbuild 0.24, Vitest 2.0, ESLint 9, Prettier | Fast bundling and automated unit/UI testing |

---

<h2 align="center"><img src="https://api.iconify.design/lucide/bar-chart-3.svg?color=%2358a6ff" width="22" height="22" alt="" /> Project Statistics &amp; Module Status</h2>

<p align="center">
  <em>Verified metrics from the repository test suite (<code>npx vitest run</code>: 38 test files, 556 passed, 1 skipped).</em>
</p>

```mermaid
pie showData
    title Automated Test Suite Distribution (557 Total Tests)
    "Passed Tests" : 556
    "Skipped Tests" : 1
```

| Module | Status | Key Capabilities |
| :--- | :--- | :--- |
| **Algorithm Library &amp; Visualizer** | <img src="https://api.iconify.design/lucide/check-circle-2.svg?color=%233fb950" width="16" height="16" alt="Complete" /> Complete | Interactive step-by-step playback, state inspection, complexity HUD |
| **Code Playground &amp; Compiler** | <img src="https://api.iconify.design/lucide/check-circle-2.svg?color=%233fb950" width="16" height="16" alt="Complete" /> Complete | C compilation, execution runner, input/output streaming |
| **Complexity Analyzer** | <img src="https://api.iconify.design/lucide/check-circle-2.svg?color=%233fb950" width="16" height="16" alt="Complete" /> Complete | Operation counters, empirical benchmarking, comparison charts |
| **Practice Centre &amp; Quizzes** | <img src="https://api.iconify.design/lucide/check-circle-2.svg?color=%233fb950" width="16" height="16" alt="Complete" /> Complete | Practicals, challenge evaluator, question bank, progress persistence |
| **AI Learning Assistant** | <img src="https://api.iconify.design/lucide/check-circle-2.svg?color=%233fb950" width="16" height="16" alt="Complete" /> Complete | Streaming responses, context registry, local Ollama &amp; external providers |
| **GDB Debugger &amp; Tracer** | <img src="https://api.iconify.design/lucide/check-circle-2.svg?color=%233fb950" width="16" height="16" alt="Complete" /> Complete | Breakpoints, variable inspection, execution trace capture |

---

<h2 align="center"><img src="https://api.iconify.design/lucide/layers.svg?color=%2358a6ff" width="22" height="22" alt="" /> Architecture</h2>

<p align="center">
  <img src="./assets/diagrams/architecture-animated.svg" alt="System Architecture Flow" width="88%" />
</p>

```mermaid
flowchart LR
    subgraph Webview["React Webview UI"]
        UI["Dashboard &amp; Views"]
        VIZ["D3 Visualizer"]
        CHARTS["Recharts Analyzer"]
    end

    subgraph Host["VS Code Extension Host"]
        BUS["Message Bus"]
        CTX["Context Registry"]
        STATE["Progress &amp; Storage"]
    end

    subgraph Engines["Core Engines"]
        COMP["C Compiler &amp; Runner"]
        GDB["GDB Debug Adapter"]
        AI["AI Providers (Ollama / API)"]
    end

    Webview <-->|postMessage| Host
    Host <--> Engines
```

---

<h2 align="center"><img src="https://api.iconify.design/lucide/camera.svg?color=%2358a6ff" width="22" height="22" alt="" /> Screenshot Gallery</h2>

<h3 align="center">Desktop Workspace</h3>

<p align="center">
  <img src="./marketing-assets/screenshots/desktop/dashboard.png" alt="Main Dashboard" width="82%" />
</p>
<p align="center"><em>Main Hack the Algorithm Dashboard inside Visual Studio Code</em></p>

<p align="center">
  <img src="./marketing-assets/screenshots/desktop/algorithm-library.png" alt="Algorithm Library" width="82%" />
</p>
<p align="center"><em>Categorized Algorithm Library with complexity metadata</em></p>

<details>
<summary><strong><img src="https://api.iconify.design/lucide/folder-open.svg?color=%2358a6ff" width="16" height="16" alt="" /> View All Feature &amp; Mobile Screenshots</strong></summary>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/algorithm-visualizer.png" alt="Algorithm Visualizer" width="100%" />
      <p><em>Algorithm Visualizer</em></p>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/code-playground.png" alt="Code Playground" width="100%" />
      <p><em>Code Playground</em></p>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/complexity-analyzer.png" alt="Complexity Analyzer" width="100%" />
      <p><em>Complexity Analyzer</em></p>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/practice-centre.png" alt="Practice Centre" width="100%" />
      <p><em>Practice Centre</em></p>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/ai-assistant.png" alt="AI Assistant" width="100%" />
      <p><em>AI Learning Assistant</em></p>
    </td>
    <td align="center" width="50%">
      <img src="./marketing-assets/screenshots/features/algorithm-detail.png" alt="Algorithm Detail" width="100%" />
      <p><em>Algorithm Detail View</em></p>
    </td>
  </tr>
</table>

<h4 align="center">Mobile &amp; Compact Views</h4>

<p align="center">
  <img src="./marketing-assets/screenshots/mobile/dashboard-mobile.png" alt="Dashboard Mobile View" width="36%" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./marketing-assets/screenshots/mobile/visualizer-mobile.png" alt="Visualizer Mobile View" width="36%" />
</p>

</details>

---

<h2 align="center"><img src="https://api.iconify.design/lucide/zap.svg?color=%2358a6ff" width="22" height="22" alt="" /> Getting Started</h2>

### Prerequisites

- **Visual Studio Code** `^1.85.0`
- **Node.js** `>= 18` (for building from source)
- **GCC / Clang** and **GDB** (optional, for C code compilation and debugging in the Playground)
- **Ollama** (optional, for local AI assistance at `http://localhost:11434`)

### Installation &amp; Development

```bash
# 1. Clone the repository
git clone https://github.com/unkown812/hack-the-algorithms.git
cd hack-the-algorithms

# 2. Install dependencies
npm install

# 3. Compile the extension and webview
npm run compile

# 4. Run the test suite
npm test
```

Press `F5` in VS Code to launch the **Extension Development Host**, then open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and run:

- `Hack the Algorithm: Open Dashboard`
- `Hack the Algorithm: Algorithm Library`
- `Hack the Algorithm: Code Playground`
- `Hack the Algorithm: Practice Centre`
- `Hack the Algorithm: AI Learning Assistant`

---

<h2 align="center"><img src="https://api.iconify.design/lucide/trending-up.svg?color=%2358a6ff" width="22" height="22" alt="" /> GitHub Repository</h2>

<p align="center">
  <a href="https://github.com/unkown812/hack-the-algorithms/stargazers"><img src="https://img.shields.io/github/stars/unkown812/hack-the-algorithms?style=social" alt="GitHub Stars" /></a>
  <a href="https://github.com/unkown812/hack-the-algorithms/network/members"><img src="https://img.shields.io/github/forks/unkown812/hack-the-algorithms?style=social" alt="GitHub Forks" /></a>
  <a href="https://github.com/unkown812/hack-the-algorithms/issues"><img src="https://img.shields.io/github/issues/unkown812/hack-the-algorithms?style=social" alt="GitHub Issues" /></a>
</p>

---

<p align="center">
  Built with <img src="https://api.iconify.design/lucide/heart.svg?color=%23f85149" width="14" height="14" alt="love" /> by <a href="https://github.com/unkown812">ukown812</a> • Licensed under the <a href="./LICENSE">MIT License</a>
</p>
