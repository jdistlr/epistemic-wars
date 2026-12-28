[Epistemic Wars](../README.md) / Engineering

# Engineering

The repository serves two static games. The six core roles and the additional participant perspective are a [design specification](spielregeln.md) with a [paper playtest](erste-partie.md).

[Browser interface](design.md) · [Art direction](art-direction.md) · [Evidence model](epistemic-dynamics/README.md)

## Run locally

```sh
npm test
npm run serve
```

Open [the connected world](http://localhost:8080/) or [the decision preview](http://localhost:8080/next/). Both run as browser modules without a build step.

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

## Next model

Keep actor identity, role, authority and control of a resource distinct. Give each claim revision stable parent references. Each transition must name the actor, affected decision, time, input revisions, effective rights and any triggering events. A correction produces a new revision. Decisions retain the version used at commitment.

Model competing reviews as separate jobs. A resubmission must identify shared evidence. Preserve capacity and budget on rejected orders. Run equivalent cases under the same transition rules before introducing a case-specific parameter. Test the smallest counterexample that distinguishes a missing relationship from a different initial value.

---

[Design history](https://github.com/jdistlr/epistemic-wars/tree/4c222efe3d4e24390406e80a1282a5aa0d4937fc/docs/epistemic-dynamics) · [Research](research/README.md) · [Repository](../README.md)
