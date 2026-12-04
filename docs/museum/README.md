# Museum docs

One file per question. **A fact lives in exactly one of these** — if you find
yourself writing something that is already in another file, link to it instead.
Duplicated facts are how this documentation drifted the first time.

## Read in this order

| # | File | Answers |
|---|---|---|
| 0 | `.claude/skills/museum-art-direction/SKILL.md` | The rules you would break without knowing. Loaded automatically. |
| 1 | [`CONCEPT.md`](CONCEPT.md) | What is this, what does it feel like, what would break it |
| 2 | [`ROADMAP.md`](ROADMAP.md) | **What am I allowed to build right now** |
| 3 | [`HANDOFF.md`](HANDOFF.md) | What is true as of the last session |
| 4 | [`EXPERIENCE_MAP.md`](EXPERIENCE_MAP.md) | Room by room: what is on screen, what moves, which component owns it |
| 5 | [`DECISIONS.md`](DECISIONS.md) | What was already tried and reversed — **read before changing motion** |
| 6 | [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Creative museum colour, type, geometry, spacing, motion, icons |
| 6b | [`SIMPLE_DESIGN_SYSTEM.md`](SIMPLE_DESIGN_SYSTEM.md) | Simple mode tokens, 80/20 visual budget, icons, and 3D Gung spec |
| 7 | [`ASSET_INVENTORY.md`](ASSET_INVENTORY.md) | What art is real, placeholder, or missing |
| 8 | [`REQUIREMENTS.md`](REQUIREMENTS.md) | Functional, accessibility, performance, content rules |
| 9 | [`changelog/`](changelog/) | Dated records of what changed in a session, `dd-mm-yy.md` |
| 10 | [`PRODUCTION_READINESS.md`](PRODUCTION_READINESS.md) | Production repair checklist and verification evidence |

In a hurry: **CONCEPT → ROADMAP → HANDOFF.** That is the concept, the permission,
and the current state.

## Who owns what

- **Tokens** — `DESIGN_SYSTEM.md` only. `tailwind.config.js` is the machine copy;
  the doc explains the roles. Never paste the palette table anywhere else.
- **Scope and permission** — `ROADMAP.md` only. If another file states a scope
  gate, the roadmap wins.
- **Current state** — `HANDOFF.md`, overwritten each session, never appended.
- **History** — `DECISIONS.md`, appended, never deleted.

## When you finish a session

Update in the same pass as the code:

- `HANDOFF.md` — always. Every session, not only the large ones.
- `DECISIONS.md` — if you tried something that did not work, or reversed a rule.
- `ASSET_INVENTORY.md` — every placeholder you left behind.
- `DESIGN_SYSTEM.md` — any colour, type, spacing, or motion token.
- `EXPERIENCE_MAP.md` — if a room gained, lost, or changed a component.
- `CONCEPT.md` — rarely, and only with the owner. Changing the concept is not a
  documentation task.

## `archive/`

Superseded reports, kept for provenance, **not current**:

- `2026-08-14-frontend-audit.md`, `2026-08-14-design-qa.md` — from the abandoned
  cobalt/chartreuse workbench direction. Nothing in them describes this site.
- `2026-08-16-session-log.md` — the four-pass narrative that `HANDOFF.md`
  replaced. Its durable content now lives in `DECISIONS.md`.

`docs/superpowers/plans/` and `docs/superpowers/specs/` are likewise historical
and already marked superseded at the top of each file.
