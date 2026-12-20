# Repository guidance

- Use `epistemic-wars` for repository paths and **Epistemic Wars** as the visible name.
- Use German for the game, player guides and setting. Use English for implementation identifiers and engineering documentation.
- Treat [Spielwelt](docs/spielwelt.md) as the story reference, [Erste Partie](docs/gameplay.md) as the player guide and [Die sechs Machtzentren](docs/model.md) as the rules reference. Keep evidence and interpretation in [Quellen und offene Fragen](docs/audit.md).
- Preserve the four Tribes and distinguish evidence, public claims, resources and formal rights. Use fictional cases and label numeric assumptions as game values.
- Keep the engine deterministic and independent of the interface. Run `npm test` before publishing. Follow [Oberfläche](docs/design.md) for UI changes and check keyboard, touch and desktop layouts.
