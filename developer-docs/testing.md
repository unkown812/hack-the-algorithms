# Testing

- **Unit tests:** Vitest (`vitest.config.ts`), 89 new tests including mocked providers, no real API calls in CI.
- **Coverage:** `tsc --noEmit` type-check, ESLint, Prettier formatting.
- **Integration:** Playground bridge handles PLAYGROUND_MESSAGE_SET, PRACTICE_MESSAGE_SET, AI_MESSAGE_SET.
- **Mock evaluators:** QuestionRegistry, AnswerEvaluator, Algorithms registry.
- **Test case management:** exact whitespace-normalised and numeric comparison modes, hidden evaluation tests.
