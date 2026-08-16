# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
narrative session logs belong in `archive/`.

Last updated: 2026-08-17.

---

## Where things stand

Homepage Chapters 01–03 are built and working, including the door portal into
`/projects`. **`/projects` is now the archive room** — rebuilt on 2026-08-17
after the owner pulled it forward from Phase 2 (`ROADMAP.md` records the scope
change). Opening a work brings you up to it under gallery light rather than
navigating away.

The archive uses the owner's own art: `bg1.png` for the gallery wall and
`FrameHorizontal.png` for every frame. Works **hang** on the wall in real frames
with a bronze plaque beneath each, rather than listing as a register.

New this session:

| File | What it is |
|---|---|
| `components/portfolio/ArchiveHall.tsx` | The archive room: live count, catalog controls, the hang |
| `components/portfolio/ExaminationOverlay.tsx` | Stepping up to a single work |
| `lib/archive.ts` + `lib/archive.test.ts` | Accession numbers, disciplines, materials (8 tests) |
| `lib/museum-frames.ts` | The owner's frame plates and their measured openings |
| `public/images/placeholders/plaque-PLACEHOLDER.svg` | Rough bronze wall plaque |
| `public/images/placeholders/unphotographed-work-PLACEHOLDER.svg` | Catalog plate for works with no photograph |

`CreativeNav` is no longer rendered anywhere — the search moved into the room and
the corner chrome is now shared with the homepage.

**Nothing is committed.** Everything is in the working tree on `UpdateV2`.

## Verification — last run on this tree

```bash
npm test          # 18/18 pass
npx tsc --noEmit  # clean
npm run build     # succeeds
```

Browser-verified at 1440×900 and 390×844: no console errors, no horizontal
overflow. The examination FLIP was measured starting at exactly the clicked
plate before growing into the frame — opening to opening. Escape, arrow
keys, focus trap, focus return, and scroll lock/restore all confirmed working.

Build warnings, all pre-existing and non-blocking: `DYNAMIC_SERVER_USAGE` on
`/api/views`; the `//image` field in `content/projects/embbed.mdx`; missing
Upstash env vars; missing `metadataBase`; stale Browserslist data.

> Running `npm run build` kills a running dev server — they share `.next`.
> Recover with `pkill -f "next dev"; rm -rf .next; npm run dev`.

## Fixed this session

- **`/projects` first-load JS went 230 kB → 152 kB.** The page was a client
  component reading `allProjects`, which ships every project's compiled MDX body
  to the browser. It is a server component now and projects nine catalog fields
  per work. This was a long-standing issue, not one introduced here.
- **Arriving at `/projects` no longer lands mid-page.** Next refuses to
  auto-scroll when the first element of a route is `fixed` — see `DECISIONS.md`.

## Known problems still open

- **The door is in the wrong place.** `ArchiveGateway` sits inside Chapter 02, so
  the exit is offered one room before the homepage tour ends. Structural, needs
  the owner's call — `CONCEPT.md` §6.
- **The stylistic cut moved one level deeper.** `/projects/[slug]` and
  `/contact` still use the previous visual language, so a visitor who examines a
  work and opens its full record leaves the building at that point.
- **`content/projects/embbed.mdx` has `//image:` instead of `image:`** — a
  two-character typo that hides `sentinel.jpg` behind the unphotographed
  placeholder and causes the standing build warning. Content is the owner's, so
  it was left alone.
- **Three works have no photograph** — SignLens, Hydra, and Sentinel Avoider —
  and show the "not yet photographed" catalog plate. Chapter 02's stone and
  plinths are still placeholder too. See `ASSET_INVENTORY.md`.
- **Only the landscape frame is used.** `Frame1`, `Frame2`, and `Frame 3` are
  portrait, and every work is currently a landscape screenshot, so putting them
  in portrait frames would crop badly. They are available the moment portrait
  artwork exists.
- **`app/globals.css` still holds dead CSS.** The `.projects-*` and
  `.project-log-*` rules are now unused too, since `/projects` no longer uses
  them — but `/contact` and `/projects/[slug]` still depend on parts of the file,
  so it needs auditing per-route rather than bulk deletion.
- **The bust's dark vignette** relies on `mix-blend-multiply`, which works on the
  marble field but fails on darker surfaces. A cut-out with real transparency is
  the durable fix.
- **`ScrollSmoother` interacts with anything `position: fixed`.** If a component
  looks like it "scrolls away" when it should stay put, that is why.

## Next checkpoint

1. Decide whether `/projects/[slug]` comes into the museum language — that is
   where the cut now sits. **Needs owner approval.**
2. Decide where the homepage door goes: end of the tour, or where it is.
3. Replace placeholder stone and plinths when the owner's plates land.
4. Audit dead CSS in `app/globals.css`, per-route — the projects rules are now
   safe to remove.
5. Stop and ask before touching later homepage chapters, `/contact`, or
   publishing.

## Docs

Restructured 2026-08-17: `docs/product/` is gone, everything is under
`docs/museum/`, one file per question. See `README.md` in this folder for what
each file owns. `docs/superpowers/plans/` and `specs/` are historical artefacts
from earlier directions and should not be followed.

---

## Paste into a new terminal agent

```text
Read .claude/skills/museum-art-direction/SKILL.md, then AGENTS.md and docs/museum/README.md. The site is a museum you walk through: Chapter 01 pushes the camera through a framed painting into an obsidian hero, Chapter 02 is a marble hall of exhibits on plinths with a door out to /projects, Chapter 03 is the operating-system sequence, and /projects is the archive room where works hang in real gilt frames on the owner's gallery wall and clicking one brings you up to it. Approved scope is homepage Chapters 01-03 plus /projects — see docs/museum/ROADMAP.md. Style in Tailwind in the component, motion in GSAP on data-museum hooks, viewport units for any 3D scene, fewer and larger text elements. Check docs/museum/DECISIONS.md before changing any motion — several obvious ideas have already been tried and reversed. Preserve components/sections/BeyondTheCode.tsx and pnpm-workspace.yaml. Do not publish or expand to /projects/[slug] or /contact without my approval. Start with git status, then tests and typecheck before changing anything.
```
