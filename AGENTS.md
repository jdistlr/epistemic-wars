# Repository guidance

- Use `epistemic-wars` for repository paths and **Epistemic Wars** as the visible name.
- Keep the engine deterministic and runnable in Node. Keep rule changes separate from UI changes and run `npm test` before publishing.
- Write the UI and player guides in plain German. Use English for implementation identifiers and engineering docs. Keep future expert controls out of the first-time path.
- Keep sources, observations and game assumptions distinct. Label simulated values as such.
- Follow the layout in [Oberfläche](docs/design.md). Check touch, keyboard and desktop behavior. Give each control a real action.
