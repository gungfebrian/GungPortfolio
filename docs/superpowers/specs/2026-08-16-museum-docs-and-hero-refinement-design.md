# Museum Brand Docs, Worktree Integration, and Hero Refinement

Status: Owner-approved direction, August 16, 2026.

## Objective

Close out the Phase 1 three-chapter museum work that already exists on the
`codex/greek-museum-three-chapter` worktree branch, formalize the design
system with icon and brand-identity guidance so future work stays visually
consistent, and densify Chapter 01's architectural drafting detail to match
the reference direction (The Triadic Ballet AI: monumental contrast, layered
parallax) plus the owner's sketch/blueprint brief (construction lines,
dimension ticks, technical annotation, faint drafting grid).

This is a continuation of the approved
`docs/superpowers/specs/2026-08-15-greek-museum-three-chapter-design.md`
scope, not a new direction. No later homepage sections, project-route
redesign, or publication are included.

## Non-goals

- No new animation framework, state-management library, or icon-library-wide
  migration.
- No change to `components/sections/BeyondTheCode.tsx` or
  `pnpm-workspace.yaml` content — only lockfile regeneration touches
  `pnpm-lock.yaml`, and only to reconcile the merge.
- No rework of Chapter 02's carousel interaction, Chapter 03's four-state
  content, or project data.
- No publish.

## Part 1 — Design system documentation

Extend `docs/product/DESIGN_SYSTEM.md` (existing file, source of truth for
tokens and patterns) with three new sections, appended after "Pattern:
Operating System Plate" and before "Change policy":

### Icon System

- Standard: [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/react`)
  for any new, generic UI icon introduced from this point forward — nav
  controls, arrows, scroll cues, close/menu affordances, drafting-motif
  glyphs (ruler, compass, scan).
- Weight: `light` or `duotone` at thin stroke width, matching the
  pencil-and-ink linework aesthetic. Pick one weight and use it consistently;
  do not mix weights within one chapter.
- Existing `lucide-react` icons already shipped in components
  (`ArrowRight`, `ArrowUpRight`, `ArrowLeft`, `Search`, etc. across
  `components/portfolio/*` and `components/sections/*`) are not retrofitted.
  Only new icon usage adopts Phosphor.
- Brand logo components (`components/icons/TedxLogo.tsx`, `AiesecLogo.tsx`,
  `AppleLogo.tsx`) are marks, not generic icons, and are out of scope for
  either library.

### Brand Identity

- Positioning: "Digital Museum of Machines — an archive of systems built to
  perceive, decide, and act."
- Voice: precise, technical, understated. Catalog language (IDs, dimensions,
  discipline, status) carries authority instead of marketing adjectives.
- Visual identity pillars: one central architectural specimen per chapter,
  hard obsidian/paper contrast, catalog metadata as a design element rather
  than decoration, restrained brass for the only "active" accents.
- Explicit anti-patterns (what keeps the hero from reading as generic AI-tool
  output):
  - No gradient-mesh or aurora backgrounds.
  - No glassmorphism or frosted panels.
  - No floating 3D blobs, orbiting icon rings, or stock "abstract tech"
    renders.
  - No centered-hero-with-particles template.
  - No emoji or decorative flourishes that carry no information.
  - Every drafting line, tick, or label must reference something real
    (a dimension, an ID, a scale) — never purely ornamental.

### Layout Inspiration

- References: [The Triadic Ballet AI](https://www.thetriadicballetai.com/)
  and [Nabil Issa](https://nabilissa.com/).
- Borrowed techniques: monumental typography with masked line reveals, one
  dominant central specimen, layered elements moving at different parallax
  rates during a pinned transition, chapter-to-chapter handoffs, static
  typographic passages between orchestrated sequences for pacing.
- Explicitly not borrowed: Bauhaus primary-color geometric shapes, video
  backgrounds, `ScrollSmoother`/scroll-hijacking, Simplex Noise, WebGL/canvas
  — already excluded by the "Motion implementation constraints" section of
  the three-chapter spec; this section records why (source-of-inspiration
  traceability), it does not loosen those constraints.

Add one pointer line to `AGENTS.md` (it stays a router document, not a
content dump): note that new UI icons follow the Phosphor standard in
`docs/product/DESIGN_SYSTEM.md`.

## Part 2 — Integrate the worktree branch

`codex/greek-museum-three-chapter` (based on `UpdateV2` at `66e26be`) already
implements the approved three-chapter spec: pinned obsidian→paper Chapter
01→02 handoff with pillar fragmentation into the doorway frame, a single
featured exhibit plus "Enter the project archive" gateway for Chapter 02, and
a four-state pinned Operating System sequence for Chapter 03. 10/10 tests
pass on that branch. It does not modify `components/sections/BeyondTheCode.tsx`
or `pnpm-workspace.yaml` (verified via `git diff UpdateV2..codex/greek-museum-three-chapter`).

Steps:

1. In the primary worktree, `git stash push -u` the current uncommitted
   owner edits (`BeyondTheCode.tsx`, `pnpm-lock.yaml`, untracked
   `pnpm-workspace.yaml`).
2. In the `codex/greek-museum-three-chapter` worktree, commit its two
   pending uncommitted fixes (`app/globals.css` specimen-reveal overflow fix,
   `IntroPortal.tsx` desktop media-query addition) as one small commit —
   they are bug fixes to the existing implementation, not new scope.
3. Merge `codex/greek-museum-three-chapter` into `UpdateV2`.
4. Pop the stash back on top of the merge.
5. Run `pnpm install` to regenerate a consistent `pnpm-lock.yaml` covering
   both the owner's lockfile edits and the merged branch's dependencies
   (no new dependencies are expected; this reconciles formatting/ordering).
6. Delete the stray `output/` Playwright artifact directory and confirm it's
   covered by `.gitignore` (add an entry if not).

## Part 3 — Chapter 01 drafting density refinement

Current state (`IntroPortal.tsx` / `.museum-plate__drafting` in
`app/globals.css`): one horizontal guide, one vertical guide, two dimension
callouts (`height`, `capital`), two datum circles. This reads as sparse
against the "classical architectural elevation plate" brief: dense
construction lines, dimension lines with ticks, small technical annotations,
a faint blueprint grid.

Changes, scoped to `IntroPortal.tsx` and `app/globals.css` only (no new
component, no new animation system):

- Add a faint repeating blueprint-grid background to the obsidian field:
  1px lines at low opacity (`rgb(119 118 111 / 8%)` or similar), large cell
  size (~48–64px), applied via `background-image` linear-gradients — no
  canvas, no per-frame cost.
- Add 2 more construction guide lines (one additional horizontal, one
  additional vertical) at different offsets than the existing pair, so the
  plate reads as a real drafting grid rather than a crosshair.
- Add one more dimension line with tick marks (e.g. `SHAFT / B` alongside
  the existing `CAP / A` and `H / 01`), plus one more small annotation label
  (scale notation, e.g. `SCALE 1:12` — already present in the figcaption,
  promote a short form into the drafting layer itself for visual density).
- Extend the existing GSAP entrance timeline's guide/dimension stagger
  (`.museum-guide--horizontal, .museum-dimension--capital` /
  `.museum-guide--vertical, .museum-dimension--height`) to include the new
  elements by class, not by rewriting the timeline structure.
- Verify computed contrast: paper (`#E8E1D2`) on obsidian (`#07111A`), ink
  (`#111820`) on paper, and brass (`#B3943E`) accents against both fields
  meet WCAG AA for their respective text sizes.
- No change to the parallax rate structure in the Chapter 01→02 handoff
  timeline unless browser QA in Part 4 shows it reading flat; if retuned,
  changes stay within the existing `handoff` timeline in `IntroPortal.tsx`.

## Part 4 — Verification

Run, in order, after the merge and refinement changes:

```bash
npm test
npx tsc --noEmit
npm run build
```

Then browser QA using `claude-in-chrome` (available this session):

- Desktop: Chapter 01 entrance, handoff midpoint, Chapter 02 exhibit +
  gateway, all four Chapter 03 states.
- 390px mobile: all three chapters.
- `prefers-reduced-motion`: full static content, no pin/scrub/overlap.
- Keyboard focus on nav, media controls, exhibit link, gateway link.
- No page-level horizontal overflow at 390px.
- No console errors; ScrollTrigger instances clean up on unmount.

Stop after this checkpoint and present the result for owner approval. Do not
publish.

## Component boundaries (unchanged from the three-chapter spec)

- `IntroPortal.tsx` owns Chapter 01 and its handoff.
- `HeroWorkbench.tsx` owns the single featured exhibit.
- `SelectedSystemsChapter.tsx` owns Chapter 02 composition and archive
  gateway.
- `OperatingSystemChapter.tsx` owns Chapter 03.
- `lib/portfolio-content.ts` owns approved content.
- `lib/portfolio.ts` owns small testable motion/content utilities.
- `app/globals.css` owns the homepage visual system.
- `docs/product/DESIGN_SYSTEM.md` owns brand/icon/layout-inspiration
  documentation; `AGENTS.md` only points to it.

Do not modify `components/sections/BeyondTheCode.tsx` or
`pnpm-workspace.yaml` content.
