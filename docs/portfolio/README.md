# Portfolio Documentation

One file per question. **Every fact lives in exactly one place** — link to the
owner doc instead of copying tables or status across files.

## Read in this order

| # | File | Answers |
|---|---|---|
| 0 | [`.agents/skills/portfolio-art-direction/SKILL.md`](../../.agents/skills/portfolio-art-direction/SKILL.md) | Standing visual, motion, Safari WebKit, and anti-slop rules (mirrored in `.claude/skills/portfolio-art-direction/SKILL.md`). |
| 1 | [`HANDOFF.md`](HANDOFF.md) | What is shipped, verified, and open right now. |
| 2 | [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Visual tokens, typography, asymmetric 12-col Bento, 3-Act Opening, Liquid-Glass, Apple hardware frames, and zero-CLS skeletons. |
| 3 | [`DECISIONS.md`](DECISIONS.md) | Engineering and visual decisions (and reversals) — **read before changing motion, Liquid-Glass, video, or 3D.** |

## Who owns what

- **Visual & component specs** — `DESIGN_SYSTEM.md` only.
- **Current state & verification** — `HANDOFF.md` (overwritten each session,
  never appended).
- **Decision history & reversals** — `DECISIONS.md` (prepended chronologically,
  never silently erased while the underlying subsystem is still active).

## End-of-session checklist

Update docs in the same pass as the code — **every session, not only large
ones**:

- [ ] `docs/portfolio/HANDOFF.md` — **always** overwrite with current branch,
  shipped state, latest verification results, and open follow-ups.
- [ ] `docs/portfolio/DECISIONS.md` — add an entry whenever you solve a subtle
  bug, change motion/physics, or reverse an earlier pattern.
- [ ] `docs/portfolio/DESIGN_SYSTEM.md` — update if palette tokens, Bento
  geometry, hardware frames, opening timings, or skeletons change.
- [ ] `.agents/skills/portfolio-art-direction/SKILL.md` (and `.claude/` mirror)
  — update only when a standing cross-session invariant changes.
