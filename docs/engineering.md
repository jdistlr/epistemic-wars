# Engineering

## Local development

```sh
npm test
npm run serve
# http://localhost:8080
```

No dependency installation or bundling is required. GitHub Pages serves the repository root directly from `main`. The UI uses HTML, CSS and native ES modules; Monte Carlo experiments run in a Web Worker. Campaign state is stored in the browser, with no telemetry or account requirement.

## Codebase

| Path | Responsibility |
| --- | --- |
| `data/world.js` | Scenario, tribe, arena and source definitions |
| `data/impulses.example.json` | Valid example of a sourced hypothetical impulse |
| `src/archive.js`, `src/archive-ui.js`, `src/archive.css` | Archive episode rules, accessible presentation, and layout |
| `src/engine.js` | DOM-independent deterministic transition and aggregation functions |
| `src/worker.js` | Reproducible simulation scheduler |
| `prototypes/falllabor.html` | Shared authored case machine and playable scenes |
| `welt.html`, `src/economics.js` | Sourced evidence and a deterministic revenue bridge |
| `src/evidence.js` | Rendering and scenario selection for the evidence page |
| `src/app.js` | Interaction, rendering and local state |
| `src/style.css` | Visual system and responsive layout |
| `tests/` | Archive paths, state and access rules, macro invariants, evidence arithmetic and input validation |

See the [model reference](model.md), [game design](gameplay.md) and [design specification](design.md) for the corresponding contracts. The engine is exploratory rather than empirically calibrated; the impulse interface permits structured external observations, but no live ingestion is currently configured.

For static Pages deployments, bump the asset version query strings in HTML and ES module imports together with the application version. Engine save-schema versions are independent of asset versions.
