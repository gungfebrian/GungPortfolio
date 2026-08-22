> **SUPERSEDED — archived 2026-08-17.** Not current. Kept for provenance only.
> See `docs/museum/README.md` for the live documentation.

# Terminal Handoff — Phase 1

Last updated: 2026-08-16

## Read First

1. `.claude/skills/museum-art-direction/SKILL.md` — the standing art direction.
2. `AGENTS.md`
3. `docs/product/PORTFOLIO_PRD.md`
4. `docs/product/AI_CONTEXT.md`
5. `docs/product/DESIGN_SYSTEM.md`
6. `docs/product/ASSET_INVENTORY.md`
7. The active Phase 1 plan in `docs/superpowers/plans/`

## Approved Scope

Homepage Chapters 01–03 only. Do not redesign later sections or routes, and do
not publish, until the owner explicitly approves this checkpoint.

## What this session changed

The entrance was rebuilt twice. The version now in the tree is the third and the
one the owner directed.

**Chapter 01 — the painting is the door.** `components/portfolio/IntroPortal.tsx`
opens on a white gallery wall with a single framed specimen and no other content.
The frame is a real 3D shadow box: opening at `z:0`, artwork recessed `26vmin`
behind it, four mat walls bridging the planes. A scrubbed ScrollTrigger pushes
the camera forward through the opening, so the parallax is the perspective divide
rather than layers tuned to fake depth. You arrive on obsidian with one word,
`ARCHIVE`, at wall-text scale.

**Chapter 02 — the room on the other side.** New
`components/portfolio/MuseumHall.tsx` opens the chapter as a Greek marble hall:
inverted contrast (ink on marble, where the entrance was paper on obsidian), the
marble bust on the floor line breaking the baseline of a giant `EXHIBIT`. The
gateway to `/projects` was reduced to one doorway-scale line.

**The homepage header is gone.** `CreativeNav` is no longer rendered on `/`
(it still serves `/projects`). `components/portfolio/MuseumChrome.tsx` replaces
it: the gallery name top-left, `Projects` / `Contact` bottom-right, using
`mix-blend-mode: difference` so it stays legible over both the white wall and the
obsidian field with no JS watching the background.

**Styling moved out of the stylesheet.** ~210 lines of Chapter 01 CSS were
deleted from `app/globals.css`. Museum styling is now Tailwind in the JSX, with
the palette as tokens under `theme.extend.colors.archive` in
`tailwind.config.js`. GSAP targets `data-museum="…"` attributes so motion and
styling never depend on each other's naming.

## What was found and fixed along the way

- **The previous session left uncommitted work that reversed its own last
  commit.** `89e668b` densified the drafting plate; the working tree then
  stripped it all out for a quieter framed-plate hero. That in-flight version was
  never tested, built, or committed. It has now been superseded entirely.
- **Dead CSS.** `.museum-catalog`, `.museum-intro__thesis`, and
  `.museum-intro__cue` had no markup referencing them. Removed.
- **Perspective pacing.** Apparent size under perspective is `P/(P−z)`, which
  crawls then explodes if `z` moves linearly — the first cut of the push felt
  broken for its first two thirds. Pushing with `power3.out` tracks the inverse
  of that curve within a few percent and reads as steady growth.
- **Fixed px in a 3D scene.** The first cut sized the room in px, so it composed
  correctly at exactly one window size. Every length is now `vmin`, including
  `perspective` and depth, and the camera push is a function-based GSAP value
  re-read on `invalidateOnRefresh`. Verified identical at 1440×900 and 2560×1440.
- **A muddy grey wall mid-push.** The wall used to tween to obsidian across the
  whole scrub, passing through half-lit grey. The light now cuts late and fast,
  after the moulding is past the viewer.
- **A seam between the chapters.** `.museum-featured` carried a 96px paper band
  and a top border that read as a stripe between the entrance and the hall.
  Removed; `MuseumHall` paints its own field edge to edge.

## Second pass, same session — depth, meaning, and the colonnade

- **Parallax was invisible.** The camera only travelled down the centre line, so
  real depth read as a flat zoom. It now drifts `-9vmin` sideways, `2.5vmin`
  down, and turns `4.5deg` while it pushes. Near layers sweep across far faster
  than the artwork, which is the parallax a viewer actually perceives.
- **The zoom landed on blank paper.** The specimen PNG carries a wide internal
  margin, so at native fit the column was a small object on an empty field. The
  image is now scaled `1.38` past its own margins, and the four mat walls carry
  front-to-back gradients instead of flat fills, so the box reads as a lit
  cavity once you are inside it.
- **`ARCHIVE` named nothing.** The word told a visitor what they could already
  see. The entrance deliberately carries no name, so the arrival is now where
  the identity lands: `GUNG FEBRIAN` at wall scale over the statement.
- **The `EXHIBIT` screen had no job.** A full viewport carrying one generic noun
  was a pause, not an arrival. `MuseumHall` is now a title card that names what
  follows — `FEATURED PROJECTS`, with the marble guardian behind it — and it
  sits directly above the colonnade it labels.
- **`HeroWorkbench` is no longer rendered.** It was replaced by
  `components/portfolio/ExhibitColonnade.tsx`: exhibits standing on plinths down
  a hall, walked through as a carousel. Each plinth is placed with a real
  `translate3d`, so the ones either side are genuinely further away — smaller,
  turned toward the centre, dimmer. Arrow keys, drag, click-to-focus, and
  prev/next all work. The component file still exists but is unused; delete it
  once the owner is sure.
- **Placeholder art is now real files**, not inline gradients:
  `public/images/placeholders/*-PLACEHOLDER.svg`, procedural SVG marble for the
  wall and floor, marked `PLACEHOLDER` at every call site.

## Third pass, same session — smoothness, the corridor, and the door

- **"Still not smooth" was not a GSAP problem.** Every chapter was already
  scrubbed, but a scrubbed timeline is only as smooth as the scroll value driving
  it, and native wheel scroll arrives in coarse steps. `ScrollSmoother` now runs
  site-wide from `components/portfolio/SmoothScroll.tsx`, so every pin, scrub, and
  parallax layer inherits the easing at once. This reverses a documented
  constraint — see the note in `DESIGN_SYSTEM.md` under Layout Inspiration.
- **The hero drift was removed.** An earlier pass drifted the camera sideways to
  make parallax obvious; it threw the specimen off-centre and read as unsteady.
  The push is straight down the centre line again. The depth still reads, because
  the four mat walls sweep outward past the viewer on their own.
- **Chapter 03 was rebuilt** in Tailwind and the museum type. It carried six
  pieces of text per station (eyebrow, index, label, statement, annotation,
  corner mark); it now carries a label, the word, and the sentence. Stations
  arrive out of depth on z and pass the viewer rather than sliding. Another ~327
  lines of legacy CSS left `globals.css`.
- **The gateway is a doorway now.** `components/portfolio/ArchiveGateway.tsx`
  replaces the line of text with a door cut back into the wall — same shadow-box
  construction as Chapter 01, light on the back plane, four reveals bridging the
  depth, approached on a scrub. It bookends the entrance: you come in through a
  painting and leave through a door.
- **Site chrome moved to the top corners** and must stay outside
  `#smooth-content`.
- **`HeroWorkbench.tsx` and `MuseumHall.tsx` were deleted**, not just unwired.

## Fourth pass — walking through the door

Clicking "See every system" used to cut straight to `/projects`, which broke the
promise the doorway makes. It is now one continuous move across two routes.

- **Departure** — `ArchiveGateway.tsx` intercepts the click, pushes the door's
  `z` past the viewer while the daylight beyond it fills the screen, then calls
  `router.push`. `/projects` is prefetched on mount so the navigation lands under
  the white. Modified clicks (cmd/ctrl/shift/alt, middle button) are left to the
  browser, and reduced motion navigates plainly through the plain `<Link>`.
- **Arrival** — `DoorwayArrival.tsx` on `/projects` picks the same light up and
  opens out of it, then settles the page sections in.
- **The handshake** — `lib/museum-transition.ts` holds a single-use
  `sessionStorage` flag, because the two halves live on different routes and
  cannot pass props. Without it, anyone arriving from a bookmark or search result
  would get a flash of light for no reason.

Two bugs found and fixed while building it:

- **Hydration mismatch.** Deciding whether to render the arrival overlay from
  `sessionStorage` during the first client render made the client disagree with
  the server, which sends nothing. The overlay is now always rendered and always
  starts hidden; `useGSAP` turns it opaque in a layout effect, before paint, so
  there is still no frame of the page showing underneath.
- **StrictMode ate the flag.** Development double-renders consumed the single-use
  flag on the throwaway pass, so the animation never played. The answer is now
  remembered in a ref.

Measured across the boundary: the last frame on `/` sits at opacity 1.0 and the
first frame on `/projects` picks up at 0.878, then opens out — no gap.

Note this is the **first change to a route outside the homepage.** It is limited
to adding the arrival overlay; nothing about the `/projects` design was touched.

## Known problems still open

- **The bust's dark vignette** is handled with `mix-blend-multiply`, which works
  on the marble field but will fail on any darker surface. A cut-out with real
  transparency is the durable fix.
- **`app/globals.css` still holds a lot of dead CSS** from earlier directions —
  `.intro-portal`, `.archive-specimen*`, `.portfolio-nav*` rules the homepage no
  longer uses. `/projects` and `/contact` still depend on parts of that file, so
  it needs auditing per-route rather than bulk deletion.
- **`/projects` and `/contact` have not been touched** and still use the old
  visual language, so leaving the homepage is a hard stylistic cut.
- **ScrollSmoother interacts with anything `position: fixed`.** If a future
  component looks like it "scrolls away" when it should stay put, this is why.
- **Build warnings (pre-existing, non-blocking):** `DYNAMIC_SERVER_USAGE` on
  `/api/views`, the extra `//image` field in `content/projects/embbed.mdx`,
  missing Upstash env vars, missing `metadataBase`, stale Browserslist data.
- **Running a production build kills the dev server**, since `next build` and
  `next dev` share `.next`. Restart `npm run dev` after any build.

## Placeholders left behind

Tracked in full in `docs/product/ASSET_INVENTORY.md`. The short version: the
marble in Chapter 02 is layered gradients, not photography, and the plinths and
secondary exhibit imagery are stand-ins. The owner is designing the real plates
later.

## Next checkpoint

1. Replace the placeholder marble and plinths when the owner's plates land — see
   `docs/product/ASSET_INVENTORY.md`.
2. Audit the dead CSS in `app/globals.css` per-route.
3. Decide whether `/projects` and `/contact` come into the museum language, so
   leaving the homepage is not a hard cut. **Needs owner approval** — outside the
   approved Phase 1 scope.
4. Stop and request owner approval before touching later homepage sections, the
   project routes, or publishing.

## Resources used

- Reference sites: [The Triadic Ballet AI](https://www.thetriadicballetai.com/)
  (Webflow + GSAP 3.15 with ScrollSmoother, SplitText, Flip — monumental type,
  corner-only chrome, scrubbed reveals) and
  [Pear on Awwwards](https://www.awwwards.com/pear_no/) (classical statuary as
  raw material over a flat field with technical grid overlays).
- `Flip`, `SplitText`, and `ScrollSmoother` ship in the installed GSAP 3.15 and
  are free since 3.13 — but `ScrollSmoother` and scroll-hijacking remain excluded
  by the motion constraints in `DESIGN_SYSTEM.md`, and nothing here uses them.
  `lenis` is a dependency imported nowhere; leave it alone or remove it.

## Preserve Unrelated Owner Changes

Do not modify, stage, or commit these unless the owner explicitly expands scope:

- `components/sections/BeyondTheCode.tsx`
- `pnpm-workspace.yaml`

## Verification

```bash
npm test
npx tsc --noEmit
npm run build
npm run dev
```

Last run on this tree: tests 10/10 pass, `tsc` clean, build succeeds with only
the known warnings above.

## Paste into a New Terminal Agent

```text
Read .claude/skills/museum-art-direction/SKILL.md, AGENTS.md, docs/product/DESIGN_SYSTEM.md, docs/product/ASSET_INVENTORY.md, and docs/product/TERMINAL_HANDOFF.md. Continue the approved Phase 1 extension only: homepage Chapters 01–03. The homepage is a museum you walk through — Chapter 01 pushes the camera through a framed painting into an obsidian hero, Chapter 02 is the marble hall you arrive in. Style in Tailwind in the component, motion in GSAP on data-museum hooks, viewport units for any 3D scene, fewer and larger text elements. Preserve components/sections/BeyondTheCode.tsx and pnpm-workspace.yaml. Do not publish or expand to later sections without my approval. Start with git status, then tests and typecheck before changing anything.
```
