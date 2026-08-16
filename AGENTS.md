# Gung Portfolio — AI Working Context

Before changing product behavior, page structure, visual design, content, or motion, read these documents in order:

1. `docs/product/PORTFOLIO_PRD.md`
2. `docs/product/AI_CONTEXT.md`
3. `docs/product/DESIGN_SYSTEM.md`
4. The active phase plan under `docs/superpowers/plans/`

The portfolio is intentionally built in approval-gated phases. Do not expand into later phases simply because the requirements are already documented.

Current approved scope: **Phase 1 extension — homepage Chapter 01, Chapter 02, and Chapter 03 only.**

The owner approved Chapter 03 on August 15, 2026. Chapter 02 is now a single
featured exhibit plus a gateway to `/projects`; it must not duplicate the full
project archive as a homepage carousel.

New generic UI icons (nav controls, drafting motifs, scroll cues) follow the
Phosphor standard documented in `docs/product/DESIGN_SYSTEM.md` under Icon
System. Existing `lucide-react` icons already shipped are not retrofitted.

Before ending a session, update `docs/product/TERMINAL_HANDOFF.md` with the
current implementation state, what changed, and the next checkpoint — every
session, not only large ones. This is how the next agent (or the owner)
picks up context without re-deriving it.

Do not publish or redesign later routes until the current checkpoint is approved by the owner.
