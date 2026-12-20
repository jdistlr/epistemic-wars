# Engineering

```sh
npm test
npm run serve
```

Open [localhost:8080](http://localhost:8080). GitHub Pages serves the same static entry point. The game has no build step or runtime dependencies.

- `src/world.js` owns the connected world, move validation, actor policies and transitions. Explicit orders and autonomous decisions use the same turn function.
- `src/world-ui.js` holds the selected perspective, prepared moves and snapshot history. It renders events for the board, the scene log and the projected comparison.
- `tests/world.test.js` verifies cross-arena propagation, access constraints, counter-mobilization, a change of perspective and the numeric state bounds.
- `signale.html` holds real observations. The separate revenue example uses `src/economics.js`.

Ordering is deterministic. Actor priority rotates by round. A planned move is validated again after earlier actors move. A stale action emits a blocked event. Projects resolve at the end of the following round under the destination's current rules. Event records contain actor, round, relevant sites and before/after details where available. Keeping presentation downstream of those records allows later animation and branching without changing the model.
