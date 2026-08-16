# Roadmap and Scope Gate

The single source of truth for **what is approved to build right now**. If any
other file disagrees with this one, this one wins.

Last updated: 2026-08-17.

---

## Current gate

> **Approved: homepage Chapters 01–03, plus the `/projects` archive room.**
> Chapter 03 was approved by the owner on 2026-08-15.
> `/projects` was approved by the owner on 2026-08-17 — see the scope change
> below. Nothing has been approved for publication.

**Do not**, without the owner explicitly saying so:

- Build later homepage chapters (04 experiments, 05 contact).
- Redesign `/projects/[slug]`, `/contact`, or the About chapter.
- Publish or deploy.
- Expand scope simply because a later phase is already documented in
  `REQUIREMENTS.md`. **Documented is not authorised.**

### Scope change, 2026-08-17 — `/projects` was pulled forward

The archive index was Phase 2. The owner brought it into the current gate
directly ("now the project page, start the project"), together with a specific
requirement: opening a work should feel like **examining an object**, not
navigating to a page.

What that authorised, and nothing further:

- `/projects` rebuilt as the archive room — `ArchiveHall.tsx`.
- The examination overlay — `ExaminationOverlay.tsx`.
- Catalog logic — `lib/archive.ts`.
- `CreativeNav` dropped from `/projects` in favour of the shared corner chrome.

`/projects/[slug]` was **not** touched. The overlay's "Open the full exhibit"
link still lands on the old exhibit page, so there is a stylistic cut one level
deeper now instead of one level up. That is the next thing to decide.

### Owner changes to leave alone

Do not modify, stage, or commit these. They are the owner's separate in-progress
work:

- `components/sections/BeyondTheCode.tsx`
- `pnpm-workspace.yaml`

---

## Phase 1 — Entrance, hall, operating system  *(current)*

The entrance, the collection, and the engineering loop, plus the door between
the homepage and the archive.

**Exit gate — owner approves:**

- Desktop entrance and arrival.
- Mobile entrance and arrival.
- The transition midpoint.
- The hall and its gateway.
- Chapter 03 desktop and mobile sequence.

**Still open before this gate can be called:**

1. The door sits between Chapter 02 and Chapter 03, so the exit is offered one
   room early. Structural — see `CONCEPT.md` §6.
2. Placeholder marble, plinths, and exhibit imagery replaced with real plates —
   see `ASSET_INVENTORY.md`.
3. Dead CSS in `app/globals.css` audited per-route.
4. A decision on whether `/projects` and `/contact` join the museum language, so
   walking through the door is not a hard stylistic cut. **Needs owner approval;
   outside this phase.**

## Phase 2 — Archive index

`/projects`. Search and filter behaviour first, archive-index visual system
second. URL/query persistence, empty states, and a reset action. Keyboard and
touch stay fast.

## Phase 3 — Project exhibits

`/projects/[slug]`. A shared exhibit shell; priority projects rewritten with real
evidence — role, context, constraints, architecture, key decisions, outcomes.
Related-project navigation that is genuinely related, not random.

## Phase 4 — About and contact

Field-note biography rather than a résumé dump. Capabilities and current
interests. A short, reliable contact journey.

## Phase 5 — Hardening and publication

Full accessibility review. Measured performance work, once real tracing is
available. Dependency modernisation. Production publish and smoke tests.

---

## Future homepage chapters *(sketched, unapproved)*

- **Chapter 04 — Current experiments.** Smaller prototypes, field notes, work in
  progress.
- **Chapter 05 — Contact accession.** A concise invitation and contact routes.

---

## Delivery rules

- Work proceeds in phase checkpoints, with local visual QA before publication.
- Later-phase requirements in `REQUIREMENTS.md` are **context, not
  authorisation.**
- Stop and ask before touching later homepage sections, the project routes, or
  publishing.
