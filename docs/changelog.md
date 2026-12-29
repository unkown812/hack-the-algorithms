# Changelog

## Phase 1 – Project Initialization (Complete)
- VS Code extension architecture (host + webview)
- Interactive dashboard UI
- Algorithm library & information management
- Binary Search initial implementation
- Unit tests for algorithm registry

## Phase 2 – Visualization & Execution (Complete)
- Reusable visualization engine (VisualizationEngine, ExecutionController, StepManager)
- Deterministic execution trace system (ExecutionStep, AlgorithmTrace)
- Sorting/searching visualizations (Bubble, Selection, Insertion, Merge, Quick Sort)
- Variable inspector, input validation, automated tests

## Phase 3 – C Code Reference (Complete)
- Reviewed C implementations for every algorithm (`src/core/code-data/`)
- Line-by-line explanations for sorting/searching algorithms
- C code learning components in the webview

## Phase 4 – Complexity Analyzer (Complete)
- Theoretical complexity analyzer with derivations
- Empirical benchmarking, growth visualisation
- Markdown/CSV/JSON reports with methodology labels

## Phase 5 – Code Execution Lab (Complete)
- Integrated C editor with line numbers & breakpoint gutter
- GCC detection & smoke test
- Compilation service (C standard/optimization/debug symbols)
- Real execution tracing (source line, variables, live array)
- Standard input panel with presets

## Phase 6 – Practice & Assessment (Complete)
- Practice centre, quizzes, challenges, mock exams, scoring rules
- Question bank: 79 curated questions × 10 categories
- Timed quizzes with unfinished session support

## Phase 7 – AI Learning Assistant (Complete)
- Provider-independent AI service layer (offline local knowledge base, OpenAI/Gemini/local)
- Conversational interface with history, suggestions, markdown answers
- Seven explanation modes switchable mid-conversation
- Local embedding index (hybrid keyword/semantic ranking)
- Ollama-compatible local model provider (no API key)

## Phase 8 – Audit Complete
- P0/P1 remediation applied; version `0.6.4` ready for release

## Upcoming (Phase 9)
- VS Code Marketplace publication
- Performance optimization (Web Workers)
- Accessibility improvements
- Internationalization
