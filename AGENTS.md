# Repository guidance

- Keep `epistemic-wars` lowercase in repository paths only. Use `Epistemic Wars` as the product name in visible UI, documentation and headings.
- The engine must remain platform-neutral, deterministic and runnable in Node. Run `npm test` for every change. Keep UI updates independent of simulation rules.
- Preserve source provenance and make speculative assumptions explicit. Never label imported signals or model outputs as verified real-world measurements.
- Use the existing visual tokens and layout contracts in `docs/design.md`. Avoid decorative metrics, duplicated copy, unnecessary dependencies and inert interactions. Test touch, keyboard and desktop layouts.
- Keep README direct and GitHub-native. Detailed model explanations belong in `docs/model.md`; rules and controls in `docs/gameplay.md`.

- User-facing exploratory documentation and UI copy are German. Keep implementation identifiers, schema and internal engineering documentation in English. Separate accessible gameplay from future Full Advanced Mode.
