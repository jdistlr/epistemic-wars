# Design Specification

## Visual direction

A night-time strategy console with editorial typography, warm graphite surfaces, restrained chart color and tactile controls. Title-case product wordmark; four colors belong to four faction identities, not arbitrary panel decoration. No borrowed proprietary interface or game assets.

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#101210` | app canvas |
| `--surface` | `#161a17` | action surface |
| `--line` | `#343c34` | structure |
| `--text` | `#e9ebe3` | content |
| `--muted` | `#a3afa3` | secondary content |
| `--accent` | `#dce7a4` | primary interaction, focus |

Faction colors are stable across actions, bars, scoreboards and charts. Fractions use monospace numerals; narrative uses the system UI font. No remote font dependency. The design is intentionally original yet informed by [Primer foundations](https://primer.style/product/getting-started/foundations/responsive/) and the design-first approach described in the [OpenAI frontend app builder skill](https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md).

## Layout contracts

- Campaign: setup → decision surface → outcome. On wide displays the region/arena field sits between faction states and operations. On narrow displays all three stack, preserving reading order and accessible controls.
- Mastermind: configuration first, experiment output second. A background worker avoids locking the interface; progress and cancellation are explicit. The result uses one quantitative visual per question and distinguishes model assumptions from outputs.
- Codex: story, four power logics, source notes and model limits; no duplicated strategy UI.

## Deslop checklist

- Do not invent decorative badges, redundant headings or fake live telemetry.
- Keep each control connected to a state transition; no placeholders masquerading as features.
- Avoid generic hero art, stock photos or excessive gradients where data is central.
- Use meaningful semantic controls, keyboard focus, readable contrast and reduced-motion preferences.
- Prefer succinct documentation and direct navigable links to long marketing sections; model assumptions must remain visible.

## Reference practices

Primer's responsive design guidance informs adaptive layout. [MDN Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Worker) informs isolated computation. [Diátaxis](https://diataxis.fr/) informs separating gameplay instructions, model reference and design rationale. The source material was researched as reference, not installed as external agent instructions.
