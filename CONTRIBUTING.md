# Contributing

1. Fork and create a focused change.
2. Implement the model as a pure function in src/physics.mjs or a dedicated module.
3. Add numerical tests for typical cases, limits and conservation laws where applicable.
4. Register the lab in src/labs.mjs with a stable ID, category, labelled parameters, readings and drawing function.
5. Explain units, assumptions and what the diagram represents.
6. Run npm test and npm start; check narrow and wide layouts, keyboard operation, pause and reset.
7. Submit a pull request with screenshots and scientific references when appropriate.

Do not introduce tracking, API keys, proprietary assets or a mandatory backend.
Prefer original diagrams, readable source, deterministic models and accessible controls.
