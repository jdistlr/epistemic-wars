# Model Reference

## Purpose and scope

An exploratory, agent-based game engine for inspecting how competing power logics interact across epistemic, administrative, industrial and narrative systems. It does not identify real people, measure actual populations or estimate real-world event probabilities. It is not a calibrated model of global politics.

The structure follows the spirit of the [ODD protocol](https://www.usgs.gov/publications/odd-protocol-describing-agent-based-and-other-simulation-models-a-second-update): describe purpose, entities, scheduling, feedback and initialization independently of the UI.

## Entities and state

- Four factions with fixed doctrine, strategic priorities, credibility, capital and regional activation capacity.
- Seven fictional macro-regional nodes, each with a six-arena influence matrix. Each arena row sums to 100. Region links are an illustrative topology, not measured connections.
- Local trust, evidence quality and polarization (`heat`) on bounded 0–100 indices. Regional weights are model inputs, not population weights.
- Events from an editable scenario library; source references provide provenance, not validation of numerical effects.

## Scheduling

Each turn: inject an event, choose regional arena and action, execute faction actions, propagate a fraction via node links, apply heat/gap feedback and activation decay, regenerate capital, snapshot. Player moves first in Campaign; autonomous Mastermind rotates first mover. Events use a seeded pseudorandom generator; injected impulses apply at their requested round. A trust value below 15 globally terminates the trial as collapse.

Agent decisions score candidate actions against strategy priorities, resources, local conditions and seeded stochastic exploration. They are rule-based agents, not remote LLM calls. The engine is deterministic for the same config, seed and decisions.

## Measures

| Index | Construction |
| --- | --- |
| Industrial | 0.53 × global funding influence + 0.30 × AI infrastructure influence + 0.17 × activation |
| Bureaucratic | 0.45 × peer-review influence + 0.55 × credentials influence |
| Narrative | Influence share in the public arena |
| Activation | Regional execution capacity, weighted across nodes |
| Symbolic gap | Narrative − 0.5 × activation; positive suggests attention outpaces modeled activation |

Narrative actions provide rapid influence but reduce trust, evidence and activation. Audit and replication raise evidence. Cooperation shares limited influence while improving trust. Signatures express distinct strengths. Activation gates how gains are converted into influence, while accumulated polarization and symbolic gap erode trust. Spillover depends on modeled compute and friction; initial values are deliberately synthetic.

Strategy score starts at 50 for every tribe and combines changes in global influence (1.6), mean of faction's two focus arenas (0.8), credibility (0.25), activation (0.22). Ties share winning mass. These weights are explicit design choices, not discovered empirical coefficients.

## Experiment protocol

Mastermind runs N seeded trials per scenario, using common seeds for control variants. Result distributions include trial-win frequency (ties split), collapse incidence, median and 10th/90th percentiles, regional averages, trajectories and final power vectors. Percentiles summarize variation conditional on the assumptions; they are not uncertainty estimates for the real world.

A manually imported impulse is bounded to ±15 units per metric, includes an HTTP(S) source and explicit target round, region and arena. Its effect is considered hypothetical. Example: [impulses.example.json](../data/impulses.example.json). No external service receives imported data.

## Validation and extensions

`npm test` covers share conservation, resource bounds, four playable factions, determinism, scenario sensitivity, accounting of ties/collapses and import schema. The model still needs empirical calibration, stronger sensitivity analysis, stress testing and balancing before use beyond a speculative game. Live collection, provenance verification, data-quality scoring, country-level resolution and calibrated cross-domain coupling are intentionally not implemented.
