# Experience Map

Room by room: what is on screen, what moves, which component owns it, and what
is still a stand-in. This is the bridge between `CONCEPT.md` (why) and the code
(how).

Last verified against the tree: 2026-12-03.

---

## Homepage `/` — dual-mode shell (`PortfolioHome.tsx`)

`app/page.tsx` projects published MDX projects and renders `PortfolioHome`:

- **Default (`Simple`):** `MuseumChrome` (crisp obsidian top strip with the `Simple` | `Creative` two-button switch) + `SimplePortfolio` (native scroll — Identity, AdaPenyu spotlight with manual screenshot tabs & press links, filterable Selected Work, Stack & Background, minimal footer).
- **`Creative` (`/?mode=creative`):** `MuseumChrome` (`mix-blend-difference` corner chrome + top-center `Simple` | `Creative` toggle, outside `#smooth-content`) + `SmoothScroll` wrapping the 4 museum rooms + `ChapterHold`:

| # | Component | Room |
|---|---|---|
| — | `MuseumChrome` | Corner chrome + mode switch, outside the smooth wrapper |
| — | `SmoothScroll` | Site-wide `ScrollSmoother` wrapper (Creative mode only) |
| 1 | `IntroPortal` | The black-framed entrance aperture |
| 2 | `ClawdeliusMaximoules` | The standalone masterpiece room |
| 3 | `SelectedSystemsChapter` → `ExhibitColonnade` | The hall (6 works led by AdaPenyu, with active tool tags and direct bay ticks) |
| 4 | `ArchiveGateway` | The door out to `/projects` |
| — | ~~`OperatingSystemChapter`~~ | **`#unactive`** — built, not rendered. Restore by importing it in `PortfolioHome.tsx` |

The rendered order comes from `HOMEPAGE_ROOM_ORDER` in
`lib/portfolio-content.ts`; its regression test prevents the relic from drifting
back behind the hall.

---

## Chrome — `MuseumChrome.tsx`

Corner-only, no navigation bar. `mix-blend-mode: difference` in white, so it
stays legible over both the bone-white wall and the obsidian field with no JS
watching the background underneath it.

- Top left — gallery name, links to `/`.
- Top right — `Projects`, `Contact`. Brass on hover.

**Must render outside `#smooth-content`.** It is `position: fixed`, and
`ScrollSmoother` transforms the content wrapper, which would make that wrapper
its containing block and scroll it away with the page.

---

## Chapter 01 — the entrance — `IntroPortal.tsx`

### What is on screen

Opens on a cool bone-white wall holding one ebonized portrait frame and
nothing else — no image, name, metadata, or scroll cue. It is a genuine 3D
shadow box behind a restrained ebonized surround:

- A slim `0.75vmin` surround at `z: 0` around a
  `25.6vmin × 40vmin` opening: an `archive-ink` rail between two drafting
  hairlines, with no scalable shadow.
- An empty `archive-obsidian` back plane at `translateZ(-26vmin)`.
- Four obsidian faces bridge the depth. All five interior surfaces use the same
  colour so the recess reads as one continuous room.

The recess must stay one uninterrupted obsidian surface — no white interior or
contrasting side tones.

### What moves

A scrubbed `ScrollTrigger` pushes the camera straight down the centre line.

| Constant | Value | Meaning |
|---|---:|---|
| `PERSPECTIVE` | `110` (vmin) | Scene perspective; also set in the stage class |
| `CAMERA_PUSH` | `98` (vmin) | Distance travelled on `z` |
| Shadow-box depth | `26vmin` | Opening plane to back plane |

Eased `power3.out`, because apparent size under perspective is `P / (P − z)` —
a linear `z` crawls then explodes. Every length is `vmin` and the push is a
function-based GSAP value re-read on `invalidateOnRefresh`, so the composition
is identical at any window size.

After the frame's top and bottom have cleared the viewport, its remaining side
rails fade before perspective can turn them into heavy edge bands. The wall then
cuts to obsidian (fast, at ~50% through, so it never passes through half-lit
grey), followed by the cavity faces. The next room is the standalone Clawdelius
holding; there is no identity title card between them.

**The camera does not drift sideways.** An earlier pass added lateral drift to
make the parallax obvious; it threw the aperture off-centre and read as unsteady.
See `DECISIONS.md`. The depth reads from the cavity faces sweeping outward on their
own.

### Fallbacks

Below `900px` and under `prefers-reduced-motion`, the scene flattens via the
shared fallback classes — perspective off, the light entrance wall retained,
and the ebonized frame and opening visible immediately.

### Assets

The entrance frame is procedural and uses no image asset. `Frame1.png` and the
Ionic study remain on disk but are unused.

---

## Chapter 02 — the masterpiece — `ClawdeliusMaximoules.tsx`

### What is on screen

Clawdelius Maximoules hangs alone on obsidian beside its catalog plate. It stays
a standalone room immediately after the entrance.

### What moves

The room overlaps the entrance by one viewport and sits behind its final
obsidian stage. At the end of the portal push, that stage fades away instead of
scrolling a section edge upward, so Clawdelius already fills the viewport. A
time-based timeline then reveals the lamp from opacity `0 → 1`; after that
finishes, the centered framed work fades and brightens from
`brightness(0.22) saturate(0.55)` to full light while centered. A second,
scrubbed timeline then moves the painting left into its catalog position and
reveals the plate on the right. A tiny bottom-center scroll cue appears only
after lighting finishes, can advance the view when clicked, and fades over the
first moment of the catalog scroll. Reduced motion and compact layouts show the
finished composition immediately without the cue.

---

## Chapter 03 — the hall — `ExhibitColonnade.tsx`

### What is on screen

A dark gallery wall behind a fixed, shadowed portico. Every project hangs at a
fixed position on the same picture rail in the **same gilt landscape frame**
used by the archive. Each bay has a bronze label and three light layers: beam,
wall wash, and hot spot. Source data is `featuredExperiments` in
`lib/portfolio-content.ts` (Sea Turtle Photo-ID, Botcil / Buddy, and others).

The foreground portico uses two `ionic-column-PLACEHOLDER.svg` plates and one
`cornice-PLACEHOLDER.svg`. There is no marble wall, floor, guardian, or plinth.

### What moves

The works never move relative to one another. One tween translates the entire
hang by one bay; the foreground portico stays fixed, so the relationship reads
as walking along a wall rather than rearranging cards:

| Constant | Value | Meaning |
|---|---:|---|
| `BAY` | `72` (vmin) | Distance the room travels per selection |
| `WORK` | `56` (vmin) | Shared width of every framed work |

Movement is `power2.out` at `0.52s` with `overwrite: "auto"`, and `0s` under
reduced motion. The active bay resolves to
`brightness(1.05) saturate(1.05)` with all three lights visible; inactive bays
settle at `brightness(0.5) saturate(0.35)` with their lights off.

On entry the columns reveal from their bases, the entablature and ceiling
settle, then the rail and hang appear. During scroll the room and portico drift
slightly at different rates. The portico remains the stable foreground layer
during bay navigation.

### Interaction

Arrow keys, drag, click-to-focus, and prev/next controls all advance it. An
`aria-live` counter announces position. Nothing advances on its own.

### Assets

| Element | Status |
|---|---|
| `ionic-column-PLACEHOLDER.svg` | Two procedural foreground columns |
| `cornice-PLACEHOLDER.svg` | Procedural entablature spanning the viewport |
| Exhibit images | Real project screenshots in `FrameHorizontal.png`, not museum-treated |
| `plaque-PLACEHOLDER.svg` | Stretchable bronze plate beneath each work |

---

## The door — `ArchiveGateway.tsx`

### What is on screen

A doorway cut back into the far wall with real thickness — the same shadow-box
construction as Chapter 01. Opening plane, daylight on a back plane at
`translateZ(-18vmin)`, and four reveals bridging the depth. Rotating flat panels
at an angle instead only ever produces slivers; the walls have to actually span
the depth. The sign over it reads *See all projects*.

### What moves

**Approach** — scrubbed, deliberately shorter than Chapter 01's, because this is
an exit and should not hold the visitor hostage. The door travels `z: -26vmin →
14vmin` while the daylight goes `0.45 → 1` opacity and `0.9 → 1.25` scale.

**Departure** — clicking runs a timeline rather than navigating:

1. Door `z → 92vmin`, `power2.in`, `0.9s` — the opening passes the viewer.
2. Sign fades and scales to `1.45` — it passes you too.
3. At `0.42s`, a full-screen flash fades in over `0.5s`.
4. `onComplete` sets the handshake flag and calls `router.push("/projects")`.

`/projects` is prefetched on mount, so navigation lands under the white.

The flash is **portalled to `document.body`** — this section lives inside
`ScrollSmoother`'s transformed `#smooth-content`, and a transform becomes the
containing block for fixed descendants, so a flash rendered in place would be
pinned to the hall instead of covering the viewport.

### The other half — `DoorwayArrival.tsx` on `/projects`

Picks the same light up and opens out of it, then settles the page sections in.
The handshake is a single-use `sessionStorage` flag in `lib/museum-transition.ts`,
because the two halves live on different routes and cannot pass props — without
it, anyone arriving from a bookmark would get a flash of light for no reason.

Measured across the boundary: last frame on `/` at opacity `1.0`, first frame on
`/projects` at `0.878`, then opening out. No gap.

Four rules this had to learn the hard way are in `DECISIONS.md`.

---

## Chapter 03 — the operating system — `OperatingSystemChapter.tsx`

### What is on screen

Four stations from `OPERATING_SYSTEM_STEPS` in `lib/portfolio-content.ts`:

| Word | Statement |
|---|---|
| Perceive | Turn physical signals into usable observations. |
| Decide | Reduce uncertainty into an explicit system choice. |
| Control | Translate decisions into reliable physical or interface action. |
| Iterate | Compare behavior with evidence and refine the system. |

Each station carries **a label, the word, and the sentence** — nothing else. The
previous treatment had six pieces of text per station (eyebrow, index, label,
statement, annotation, corner mark). A visitor walking a corridor reads one sign.

### What moves

Stations are absolutely stacked with `transformPerspective: 1000`, all but the
first starting at `z: -340, yPercent: 6, autoAlpha: 0`. As the sequence scrubs,
the outgoing station travels *toward and past* the viewer (`z: 300, yPercent:
-6`) while the incoming one arrives from depth. They pass you rather than
sliding sideways.

Mobile is unpinned and reads as four stacked plates. Reduced motion exposes all
four without transitional overlap.

---

---

## `/projects` — the archive room — `ArchiveHall.tsx`

`app/projects/page.tsx` renders `ArchiveHall`, then `DoorwayArrival`, then
`MuseumChrome`. **That order is load-bearing** — see `DECISIONS.md`.

### What is on screen

The owner's gallery wall — warm bone stone, faint drafting lines, an Ionic
column standing at the right edge. You walk out of the doorway's daylight into a
*lit* room.

- **The loud moment is the count.** A monumental two-digit number beside "Works
  on the rail". It is live — filtering changes it — so the biggest element on the
  screen is also the one carrying the most information.
- **Catalog controls**: discipline filters and a search field, both at catalog
  scale, on a hairline rule. The search moved *into the room* from the old
  `CreativeNav`; the museum has no navigation bars.
- **The hang**: every work in a real gilt frame, with a bronze plaque screwed on
  the wall beneath carrying its accession number, title, discipline and year.
  Alternate pieces hang lower — a gallery lines up on sight lines, not on a
  baseline, and that stagger is most of what keeps a multi-column layout from
  reading as a card grid. Works settle onto the wall as they come into view.

### Interaction

Each work is a real `<a href="/projects/[slug]">`, so crawlers and modified
clicks get the exhibit page. A plain click is intercepted and **examines** the
work instead.

The picture sits *inside the frame's opening*, positioned by the measured insets
in `lib/museum-frames.ts` — the frame PNG has a transparent centre and paints on
top. That inner element is `data-museum="work-plate"`, and it is what flies into
the examination frame.

### Assets

`bg1.png` for the wall and `FrameHorizontal.png` for every frame, both the
owner's. The plaque is a rough procedural bronze plate, and works with no
photograph fall back to a catalog plate — three need it today. See
`ASSET_INVENTORY.md`.

---

## Examining a work — `ExaminationOverlay.tsx`

### What is on screen

The room darkens, and the work comes up under its own light:

- The same gilt frame the work hangs in on the wall, with a soft gallery wash
  behind it and the room dropped to 90% obsidian over the wall plate.
- The artwork in the frame's opening, at 1.563:1.
- A **catalog label engraved on a bronze plaque**: accession number in brass, the
  title at wall scale, then Year / Discipline / Condition / Materials, the
  statement, and the highlights as measured facts. Four screws at its corners are
  drawn in the component, not the SVG, so stretching the plate never ovalises
  them.
- `Open the full exhibit →` to `/projects/[slug]`.
- Prev / next / position counter, and a close control.

### What moves

1. The backdrop fades up over `0.45s`.
2. The artwork **FLIPs from the frame opening the visitor clicked** —
   `0.78s`, `power3.inOut` — opening to opening, so it is one uniform scale.
3. The frame, mat, and light fade in at `0.5s`; the label lines rise at `0.58s`.

The frame assembles *after* the artwork lands, on purpose. See `DECISIONS.md`.

### Behaviour

- Escape closes; ← and → walk the collection without closing.
- Tab is trapped inside the dialog; focus moves to the close control on open and
  **returns to the exact row** on close.
- Body scroll is locked while open and restored on close.
- `role="dialog"`, `aria-modal`, labelled by the work's title.
- Reduced motion renders the final state with no travel.

Verified at 1440×900 and 390×844: no horizontal overflow, dialog scrolls
internally on small screens.

---

## Site-wide — `SmoothScroll.tsx`

`ScrollSmoother` at `smooth: 1.1`, `smoothTouch: 0`, `normalizeScroll: true`,
`ignoreMobileResize: true`, wrapping `#smooth-wrapper` / `#smooth-content`.
No smoother is created at all under reduced motion.

It is what makes every scrubbed chapter feel continuous — a scrubbed timeline is
only as smooth as the scroll value driving it, and native wheel scroll arrives in
coarse steps. See `DECISIONS.md` for why this reversed an earlier ban.

**The one rule it imposes on the whole site:** `position: fixed` elements must
render outside `#smooth-content`.

---

## Not rendered

- `ExperimentRail.tsx` — still in the tree, rendered nowhere on the homepage.
- `CreativeNav.tsx` — no longer on `/`; still serves `/projects`.
- `HeroWorkbench.tsx`, `MuseumHall.tsx` — deleted.
