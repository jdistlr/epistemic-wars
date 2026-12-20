# Engineering

## Run the game

Use Node.js with its built-in test runner and Python 3 for the local server. The game has no build step or runtime dependencies.

```sh
npm test
npm run serve
```

Open [localhost:8080](http://localhost:8080). The default case is the science audit. Use `?case=company` for the company case. GitHub Pages serves the repository root.

## Read the code

| File | Responsibility |
| --- | --- |
| `src/board.js` | Case settings, legal moves, faction policies, state transitions and outcomes. |
| `src/board-ui.js` | Board, turn controls, autoplay, undo and comparison. |
| `src/board.css` | Layout, focus and motion. |
| `tests/board.test.js` | Replayable paths through review, access, public correction and the seat offer. |
| `signale.html` | Published register of observations and open questions. |
| `src/economics.js` | Separate worked example for the revenue signal page. |

`boardTurn` checks the move against the current board. For a legal turn it clones the state, applies the scheduled event, plays the player move, applies the other faction moves in order and resolves alliance offers. Undo restores a prior snapshot. `finishBoard` uses that same transition for every comparison. The view renders results from the engine.

When changing a rule, replay an example in both cases. Check that the observed result matches the player guide and that the [model description](model.md) distinguishes actual behavior from the [source notes](audit.md).
