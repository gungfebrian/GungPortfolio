# Gung Portfolio — AI Working Context

This file is a map, not a rulebook. It tells you where things are and how to
verify your work. **Rules live in exactly one place each** — do not restate them
here.

## Read first

1. `.claude/skills/museum-art-direction/SKILL.md` — the standing art direction.
   Loaded automatically; read it before touching anything that renders.
2. `docs/museum/README.md` — the index of every other doc and what it owns.

In a hurry, the three that matter most:

- `docs/museum/CONCEPT.md` — what this is and what would break it.
- `docs/museum/ROADMAP.md` — **what you are allowed to build right now.**
- `docs/museum/HANDOFF.md` — what is true as of the last session.

Before changing any motion, check `docs/museum/DECISIONS.md`. Several obvious
improvements have already been tried and reversed, with reasons.

## Scope

Approval-gated phases. **Documented is not authorised** — do not expand into a
later phase because its requirements already exist in `REQUIREMENTS.md`.

Current gate and the full list of what is off-limits: `docs/museum/ROADMAP.md`.

Do not modify, stage, or commit `components/sections/BeyondTheCode.tsx` or
`pnpm-workspace.yaml` — the owner's separate in-progress work.

## What the site is

A museum you walk through, not a page you scroll. Chapter 01 hangs one framed
specimen on a gallery wall and pushes the camera *through* the frame — the
painting is the door. Chapter 02 is the marble hall you arrive in, with exhibits
on plinths and a doorway out to `/projects`. Chapter 03 is the operating-system
sequence: Perceive → Decide → Control → Iterate.

The long version is `docs/museum/CONCEPT.md`; the room-by-room build is
`docs/museum/EXPERIENCE_MAP.md`.

## Tech stack

Next.js 14 App Router · React 18 · TypeScript · Tailwind 3.3 · GSAP 3.15
(`ScrollTrigger`, `useGSAP`, and `ScrollSmoother` active site-wide via
`components/portfolio/SmoothScroll.tsx`; `Flip` and `SplitText` are installed and
free to use) · Contentlayer for MDX · Rome for lint/format · OpenNext to
Cloudflare for deploys.

`lenis` is a dependency imported nowhere — do not wire it up.

**ScrollSmoother rule:** `position: fixed` elements must render outside
`#smooth-content` (see `app/page.tsx`), because the transformed content wrapper
becomes the containing block for fixed descendants.

## Verification

```bash
npm test
npx tsc --noEmit
npm run build
npm run dev
```

`next build` and `next dev` share `.next`, so building kills a running dev
server. Recover with `pkill -f "next dev"; rm -rf .next; npm run dev`.

## Before ending a session

Update the docs in the same pass as the code — **every session, not only large
ones.** The checklist of which file gets what is at the bottom of
`docs/museum/README.md`. At minimum, `docs/museum/HANDOFF.md`.

## Imported Claude Cowork project instructions
