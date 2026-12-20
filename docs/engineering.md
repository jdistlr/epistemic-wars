# Engineering

The game uses ES modules and standard browser APIs. GitHub Pages serves the repository root.

```sh
npm test
npm run serve
```

Open [localhost:8080](http://localhost:8080) for the game.

| Entry point | Responsibility |
| --- | --- |
| `src/board.js` | Scenario settings, legal moves, faction policies, state transitions and comparative endpoints. |
| `src/board-ui.js` | Board rendering, autoplay, history and next-move analysis. |
| `signale.html` | Source and interpretation register. |
| `welt.html` | Worked example of competing explanations for the same revenue figure. |

`boardTurn` returns the input for a finished board or an illegal move. Valid turns clone the board. The player moves first, the other factions respond in a fixed order, and coalition offers resolve at the end of each turn. The view retains past snapshots for undo.

An indicial entry should carry a primary source and a dated observation. Use explicit labels for calculated quantities and counterfactuals. A source may motivate a game rule. It does not calibrate its parameters by default.

Future expert controls can change engine assumptions through scenario settings. Keep the introductory turn sequence readable without exposing those controls.
