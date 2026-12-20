# Code and tests

```sh
npm test
npm run serve
```

Open [localhost:8080](http://localhost:8080) to play. GitHub Pages serves the same static files from the repository root.

| File | Start here to |
| --- | --- |
| `src/board.js` | Change a rule, faction policy or case. |
| `src/board-ui.js` | Change how the game displays a turn, runs autoplay or compares moves. |
| `tests/board.test.js` | Check what changes when the same case follows a different route. |
| `signale.html` | Add a dated observation, its source and the question it raises. |
| `welt.html` | Inspect an example where different causes produce the same revenue. |

`boardTurn` copies the current state for a valid turn. The player goes first, the other factions respond, then alliance offers resolve. An illegal move or a move after the ending leaves the state untouched. Undo restores the previous snapshot. Comparisons start from the same snapshot and change one choice.
