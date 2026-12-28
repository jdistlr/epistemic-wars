[Epistemic Wars](../README.md) / Engineering

# Engineering

**In development.** The repository serves two playable browser prototypes. The six core roles and the additional participant perspective are a [design specification](spielregeln.md) with a [paper playtest](erste-partie.md).

[Browser interface](design.md) · [Art direction](art-direction.md) · [Evidence model](epistemic-dynamics/README.md)

## Run locally

```sh
npm test
npm run serve
```

Open [the connected world](http://localhost:8080/) or [the decision preview](http://localhost:8080/next/). Both run as browser modules without a build step.

## Reading the study

The [study](audit.md) separates claims, evidence, decision rights and outcomes. The [research notes](research/README.md) distinguish observed material, fictional exercises and executed checks. The [rules for the table](spielregeln.md) have no matching runtime yet.

## Runtime boundaries

**World 0.6.2**  
[world.js](../src/world.js) validates and resolves moves in rotating order. A funded project uses the destination rule at delivery.

**World interface**  
[world-ui.js](../src/world-ui.js) handles selection, snapshots, comparison and rendering.

**Preview 0.7**  
[cases.js](../next/cases.js) supplies rights and deadlines. [engine.js](../next/engine.js) resolves form versions, a contract, a review and an objection in fixed actor order.

**Preview interface**  
[ui.js](../next/ui.js) switches perspective and manages the order queue and history.

**Economic example**  
[economics.js](../src/economics.js) powers the separate [revenue example](../welt.html).

The main branch test command discovers [the baseline tests](../tests/). The [archived preview tests](https://github.com/jdistlr/epistemic-wars/blob/4c222efe3d4e24390406e80a1282a5aa0d4937fc/tests/convergence.test.js) run in the corresponding design snapshot. Both test counts are documented with their scope in [validation](research/validierung.md).

## Implemented and proposed behavior

A comparison in either browser starts from a fixed game state. It cannot establish the probability of an outcome in a population. The preview has one provider. Check the [reproduced paths](research/validierung.md) before treating provider and sponsor outcomes as independent.

### Proposed simulation boundary

The [intake design](intakes.md) and [long-run experiments](research/langzeitversuche.md) are proposals. Neither runtime ingests external feeds or runs persistent populations.

Use the same transition rules for player decisions and autonomous policies. A controller chooses a legal action from the information visible to that actor. To take over, fork a saved state and change the controller for the selected actor. Keep the original run available for comparison.

Keep three distinct records.

- A source record captures origin, publication and observation times, version, related corrections, review status and dependencies between sources. A report of an allegation is evidence of its circulation.
- A scenario revision declares fictional roles, capabilities, information boundaries, deadlines, external events and alternative assumptions. Each input must indicate whether it is sourced, inferred or invented. Only reviewed mappings may schedule events. A signal can affect attention without changing evidence.
- A run records the scenario revision, engine and policy versions, initial assignments, random seed if applicable, event order, decisions and snapshots. A batch groups paired runs by initial conditions. New observations create new revisions without rewriting existing runs.

Compare one long history against independent restarts. Replay a saved state, switch only a role label, and run a matched pair with one changed right before measuring displacement or recovery. Keep the denominator and unresolved cases for every reported rate.

### Invariants for the next model

Keep actor identity, role, authority and control of a resource distinct. Give each claim revision stable parent references. Each transition must name the actor, affected decision, time, input revisions, effective rights and any triggering events. A correction produces a new revision. Decisions retain the version used at commitment.

Model competing reviews as separate jobs. A resubmission must identify shared evidence. Preserve capacity and budget on rejected orders. Run equivalent cases under the same transition rules before introducing a case-specific parameter. Test the smallest counterexample that distinguishes a missing relationship from a different initial value.

---

[Design history](https://github.com/jdistlr/epistemic-wars/tree/4c222efe3d4e24390406e80a1282a5aa0d4937fc/docs/epistemic-dynamics) · [Research](research/README.md) · [Repository](../README.md)
