# Decisions

Things that were tried, turned out wrong, and were changed — and why. This file
exists so nobody pays for the same mistake twice.

Append new entries at the top of the relevant section. Never delete an entry:
a reversed decision is more useful than a silent one, because the next person
will have the same idea you did.

---

## Reversals — these contradict something you may read elsewhere

### Clickable Experience accordion, reverse-chronological sorting, Hero `ITS Computer Eng.`, and in-page MDX Case Studies — 2026-12-04

**Was:** `SIMPLE_EXPERIENCE` listed `2023 – 2027` (ITS Computer Engineering) above `2024 – 2025` (AIESEC in Surabaya) with a fragile `index === 2` emblem check, Hero showed `ITS` alone without major specificity, Experience rows were non-interactive, and `ProjectSheet` rendered only summary highlights/links without `.mdx` body documentation.

**Why it changed:** Owner asked to show Computer Engineering clearly on ITS (`ITS Computer Eng.`), fix the out-of-order timeline reverse-chronologically, keep Experience compact for initial skimming while making rows clickable for depth, add full project case studies without breaking single-page coherence on `/`, and push `a-stage` to `main`.

**Now:** `SIMPLE_EXPERIENCE` is sorted newest-first (`2026` Apple Academy → `2025 – Present` MIOT Lab → `2024 – 2025` AIESEC → `2023 – 2027` ITS Computer Engineering) with org-name matching in `ExperienceEmblem` and clickable accordion drawers exposing verified achievements and `ProjectSheet` shortcuts. `app/page.tsx` sanitizes `.mdx` bodies via `lib/project-markdown.ts` into `CatalogProject.markdownBody` (distinct from Contentlayer's `MDX` `body`), `ProjectSheet` renders structured headings/prose/lists/GFM tables under **Technical Case Study**, and `?project=<slug>` URL sync supports direct shareable links inside `/`.

### Split `b-stage` artifact branch and remixed `a-stage` into an original 12-col asymmetric corporate/agency Bento — 2026-12-04

**Was:** Option A used a 3-column equal vertical stack (`1fr 1fr 1fr`) mirroring `dousanmiao.com` 1:1 (tall iPhone Col 1, centered hero Col 2, Night Mode top-right brick Col 3), carried a compare pill, and linked `ProjectSheet` out to `/projects/[slug]` ("Full museum exhibit").

**Why it changed:** Owner wanted `fallback` and `b-stage` pushed as standalone reference/artifact branches, asked to drop the external exhibit link so everything stays cleanly in the new page, and asked to break the 1:1 Dousan layout clone into a genuinely distinct hierarchy tuned for corporate & agency 8–12 second skimming while using clean placeholders until final project assets arrive.

**Now:** On `a-stage`, `SimplePortfolio` uses an original 12-column asymmetric F-pattern grid (`7+5` Hero + 360° 3D Clay Bust → `8+4` AdaPenyu Dual-Device Flagship + Press → `4+4+4` Botcil / Dodoro / Spam Check → `6+6` WordCatch & VirtualButton placeholders), keeping our 4-layer Liquid-Glass optics, Night Mode, and zero-jitter static-slot neighbor repulsion intact. `ProjectSheet` keeps all inspection self-contained on `/` with clean placeholders for non-verified archive entries.

### Upgraded 2.5D shader plane to real 360° `.glb` bust, exact 4-layer Dousan glass, static-slot physics, and 80/20 Stage peek — 2026-12-04

**Was:** The 2.5D depth-parallax shader plane (`±5.5°` tilt) felt like a flat tilting image; Liquid-Glass missed Dousan's 4th `.glass-pill-shadow` layer and used cloudy Light Mode opacity; hover handlers attached to moving `motion.div` cards caused edge oscillation; and Option B's `100svh` Stage created a false floor hiding the Bento below.

**Why it changed:** Owner feedback (*"the 3d is not 3d eing"*, *"light mode physic and glasses not same as dousanmiao.com, our is a little buggy"*, *"in option b try 70/30 or 80/20 so if the next page little bit pop we tend to scroll"*).

**Now:** Generated a genuine 360°-rotatable PBR matte-clay mesh (`public/models/gung.glb`, `47,998` tris, `2.98 MB`) with `±28°` cursor head-tracking + unlimited 360° drag-spin + scroll-scrubbed Stage camera; rebuilt `dousan-glass.css` + `GlassPill.tsx` with exact 4-layer `dousanmiao.com` optics; split `<BentoPhysicsItem>` into non-moving static hit-zone slots + animated inner layers (including `hero` repulsion); and tuned `SenbuzyHeroStage` to `78svh` (`174px` Bento peek on `1440×900`, `74svh` mobile).

### Simple mode replaces procedural primitive 3D & raw photos with artsy clay 2.5D WebGL bust, official brand vectors, and dual-version comparison — 2026-12-04

**Was:** An interim pass placed a raw cutout photo (`me-big.png`) in a 12-col hero with a tech-stack pill wall; a subsequent procedural Three.js sphere/tube bust had lumpy hair, hollow torso seams, and distorted batik UVs; raw/AI project screenshots (`word-catch.png`, `virtual-button-wiring.png`, `turtle-contact-sheet.png`) clashed with the calm Dousan base; and Experience emblems used approximate paths (`AIESEC` ART4Earth focus).

**Why it changed:** Owner explicitly banned raw photos, rejected text-heavy AI-slop hierarchy and primitive 3D, uploaded a reference face photo for an artsy Senbuzy-grade 3D sculpt, asked for official ITS/Apple/MIOT/AIESEC marks + the `1,500+` participant scale, asked to promote `Botcil / Buddy` and replace bad/AI screenshots with clean placeholders, and requested two live layout versions (`Bento` vs `Senbuzy Stage → Bento`) to compare.

**Now:** Locked in [`SIMPLE_DESIGN_SYSTEM.md`](SIMPLE_DESIGN_SYSTEM.md): Simple mode restores the clean `dousanmiao.com` 3-column surface grammar (80/20 visual-to-text budget, zero desktop navbar, Light/Night mode, Liquid-Glass, neighbor-repulsion) with a WebGL 2.5D depth-parallax shader driving pixel-aligned sculpted Light & Night clay busts of Gung (`gung-3d-light.jpg` / `gung-3d-dark.jpg`, plus automatic `public/models/gung.glb` support), a live `A · Bento | B · Stage` comparison pill (`SenbuzyHeroStage.tsx`), verified official brand SVGs (`BrandIcons.tsx`), `Botcil / Buddy` promoted into Bento Col 3, upgraded Light/Night `Dodoro`, and cohesive architectural placeholders for unfinished screenshots.

### Simple mode adopts reverse-engineered `dousanmiao.com` 3-column bento physics, Liquid-Glass, and Light/Night Mode — 2026-12-03

**Was:** The 12-col asymmetric 8pt Apple Bento was light-only (`#F5F5F7`), had a static desktop `MuseumChrome` header, static hover states without cross-card physics, and a centered dialog `ProjectSheet`.

**Why it changed:** Owner explicitly asked to reverse-engineer `https://dousanmiao.com` — including its scroll animations, Night Mode, Liquid-Glass pills, micro-widgets, and neighbor-repulsion bento choreography — while keeping Gung's verified hardware mockups, AdaPenyu/iOS content, owner-only Creative mode, and `/admin`.

**Now:** `SimplePortfolio` uses Dousan's 3-column desktop bento with measured neighbor-repulsion spring physics (`Math.min(5000 / dist, 30)`, `spring(300, 25)`), radial converge mount entrance, class-based Light/Night Mode (`#F0F0F0` ↔ `#000000`, persisted in `localStorage("gung-theme")`, stripped whenever Creative mode mounts), Houdini CSS Liquid-Glass pills (`components/portfolio/dousan-glass.css` + `GlassPill.tsx`, leaving `app/globals.css` untouched), 5-layer progressive bottom viewport blur, interactive micro-widgets (`DarkModeCard` with radial dark flashlight, `AboutOrbitCard`, `FlightRouteCard`, scrubbable `BraunExperienceRuler`, live WITA `BaliClockCard`), scroll-linked `Experience.` progress rail, floating mobile `MobileGlassDock`, and a full-screen slide-up `ProjectSheet` with background recess and Prev/Next keyboard/button cycling. `lenis` remains unwired per `AGENTS.md`.

### Simple mode upgraded to 12-col 8pt Apple Bento with hardware mockups; Creative mode made owner-only — 2026-12-03

**Was:** The first light Simple pass used a 3-column equal bento with two dark contrast cards (`AdaPenyu for Mac` and `In the press`), unframed screenshots/icons (`WordCatch`, `Spam Check`, `Dodoro`), off-grid spacing/radii (`p-5`, `rounded-[30px]`, `gap-2.5`), and a public `Simple | Creative` toggle in the header, bento, and footer.

**Why it changed:** Owner feedback — visual hierarchy still competed across dark blocks and raw colorful cards, spacing drifted off a strict 4/8px scale, mockups needed real hardware framing, Creative mode should stay private to the owner for now, and managing MDX projects needed a dedicated `/admin` UI.

**Now:** `SimplePortfolio` follows a strict 4px/8px grid (`2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96` px) on `#F5F5F7` with pure white `#FFFFFF` cards, a single `#0071E3` Von Restorff primary CTA (`Copy email`), a unified MacBook + iPhone AdaPenyu flagship stage, and 2×2 hardware-framed supporting apps (iPad landscape bezel, iPhone 16 Pro Dynamic Island frames, dot-grid BLE hardware bench). Public Simple chrome drops the Creative toggle; Creative mode stays accessible to Gung via `/admin` (`Creative Museum ↗`) or `/?mode=creative`.

### Simple mode uses light tactile `Plus Jakarta Sans` bento instead of dark museum tokens — 2026-12-03

**Was:** First pass of `SimplePortfolio` reused the dark obsidian (`#07111A`) + brass (`#B3943E`) + uppercase `Barlow Condensed` + uppercase monospace aesthetic. Owner rejected it immediately (*"so bad ai sloopp font picking i sso bad"*), citing `bramchandra.vercel.app` and `dousanmiao.com` as references.

**Now:** Simple mode (`SimplePortfolio.tsx`, `ProjectSheet.tsx`, and Simple-mode `MuseumChrome.tsx`) uses a calm `#F2F2F2` light ground, pure `#FFFFFF` rounded-`[28px–30px]` borderless cards, two intentional dark contrast cards (`AdaPenyu for Mac` and `In the press`), and `Plus Jakarta Sans` (`font-jakarta`) in sentence case throughout (zero condensed all-caps, zero mono clutter), with clicking any card opening a light slide-up `ProjectSheet`. Creative mode (`/?mode=creative`) keeps the Digital Museum palette and architecture untouched.

### Homepage defaults to Simple mode, with a two-button switch to Creative — 2026-12-03

**Was:** `/` always opened on the Digital Museum entrance (`IntroPortal`) with no alternate recruiter view.

**Why it changed:** owner's call for iOS job readiness — hiring managers and recruiters need an immediate, scannable, zero-fluff summary (AdaPenyu with Nikoi & press, WordCatch, Core ML / SwiftUI work, and direct GitHub links) as the default landing view, while keeping the full Creative museum one click away via a dedicated two-button switch (`Simple` | `Creative`).

**Now:** `PortfolioHome` defaults to `SimplePortfolio` on `/` with plain native scrolling (`SmoothScroll` and `ChapterHold` stay unmounted). Clicking `Creative` (or visiting `/?mode=creative`) mounts the complete museum sequence (`IntroPortal` → `ClawdeliusMaximoules` → `ExhibitColonnade` → `ArchiveGateway`) with zero compromise to the museum's rules: `MuseumChrome` renders outside `#smooth-content` in `mix-blend-difference` with no navigation bar on the gallery wall.

### `ScrollSmoother` was banned, then required — 2026-08-16

**Was:** scroll-smoothing and scroll-hijacking were both excluded by the motion
constraints. The reasoning was sound: hijacked scroll is a hostile pattern.

**Why it changed:** the owner repeatedly reported the site "not smooth" despite
every chapter already being scrubbed. The cause was not GSAP. **A scrubbed
timeline can only be as smooth as the scroll value driving it**, and native wheel
scroll arrives in coarse discrete steps. Every pin, scrub, and parallax layer was
landing on stepped input.

**Now:** `ScrollSmoother` runs site-wide from `SmoothScroll.tsx`. It does not
hijack — page length, scrollbar, anchors, and keyboard scrolling are unchanged,
and reduced-motion users get the browser's own scrolling with no smoother created
at all.

**The cost:** one rule on the entire site. `position: fixed` elements must render
outside `#smooth-content`, because the content wrapper is transformed and a
transform becomes the containing block for fixed descendants. If a future
component "scrolls away" when it should stay put, this is why.

### One featured exhibit became a colonnade — 2026-08-16

**Was:** Chapter 02 required a *single* curated featured exhibit and explicitly
forbade a homepage carousel, to stop the homepage duplicating `/projects`.

**Why it changed:** owner's call. A single exhibit made the room feel like a
vestibule rather than a collection.

**Now:** six exhibits on plinths, walked along. **The old rule is void; the
intent it protected is not.** The colonnade shows one title at a time, at full
scale, does not autoplay, and still sends people to `/projects` for the archive.
Do not turn it back into a grid of cards.

### The homepage header was deleted — 2026-08-16

**Was:** `CreativeNav` on `/`.

**Why it changed:** a gallery does not hang a menu next to the art. The owner's
words were that it "just makes it worse."

**Now:** `MuseumChrome.tsx` — corner-only, `mix-blend-mode: difference` so it
stays legible over both the white wall and the obsidian field with no JS watching
the background. `CreativeNav` still serves `/projects`.

---

## Motion and 3D

### The archive exit is a door, not a title card — 2026-08-26

**Was:** the homepage exit was a flat framed card with a heading. It announced
the archive, but it did not give the visitor a believable architectural cue for
how to leave the museum.

**Now:** `ArchiveGateway` is a tall threshold built from the same shadow-box
geometry as the entrance: a recessed daylight plane, four depth faces, a front
architrave, and a projecting sill. A hinged leaf with inset panels and a brass
handle is left ajar on desktop; the collection label sits beside the opening.
The leaf opens farther and the threshold advances on click, then routes to the
archive. Compact and reduced-motion profiles keep the link static and native.

**Why:** the cue must survive both a recruiter skimming the page and a visitor
using a phone. The geometry is procedural and responsive rather than a generated
image, which keeps the door sharp at every viewport and consistent with the
existing museum palette.

**Follow-up:** the first dimensional cut was too stark: near-white surfaces,
hard shadows, an oversized black label, and a transform conflict that pushed the
sill toward the viewport edge. The current treatment uses warm plaster light,
two quiet inset panels, a smaller catalog label, gentler leaf angles and camera
travel, and a sill positioned by physical edges rather than competing transform
utilities. Keep that restraint if the threshold changes again.

### Do not drift the camera sideways in Chapter 01 — 2026-08-16

**Tried:** the push travelled only down the centre line, so real depth read as a
flat zoom. Lateral drift was added (`-9vmin` sideways, `2.5vmin` down, `4.5deg`
turn) on the theory that near layers must sweep across faster than far ones for
parallax to be perceived.

**Why it failed:** the theory is correct in general and wrong here. It threw the
specimen off-centre and the owner reported it twice — *"it zoom not in the
middle"*, then *"it toward more left thats why its now smooth."*

**Now:** the push is straight down the centre line, `perspective-origin: 50% 50%`.
Depth still reads, because the four mat walls sweep outward past the viewer on
their own. **Do not re-add the drift.**

The general principle still holds elsewhere — it is why the colonnade turns its
plinths toward the centre instead of only scaling them.

### Push the camera with `power3.out`, never linearly — 2026-08-16

Apparent size under perspective is `P / (P − z)`. If `z` moves linearly the
object crawls for two thirds of the travel and then explodes — the first cut felt
broken. `power3.out` sits within a few percent of the inverse of that curve and
reads as steady growth.

### Size every 3D scene in `vmin`, including depth — 2026-08-16

The first cut sized the room in `px`, so it composed correctly at exactly one
window size. Every length is now `vmin` — including `perspective` and z-depth —
and camera distances are function-based GSAP values re-read on
`invalidateOnRefresh`. Verified identical at 1440×900 and 2560×1440.

Mixing `px` depth with viewport-relative sizing is the single most common way a
perspective scene looks wrong on someone else's monitor.

### Cut the background late and fast, do not tween it across the scrub — 2026-08-16

The wall used to tween to obsidian across the whole push, passing through half-lit
grey for most of the journey. The light now cuts at ~50% through, over `0.12`
duration, after the moulding is past the viewer.

### A doorway needs walls that span the depth — 2026-08-16

**Tried:** building the door jambs as flat panels rotated to an angle.

**Why it failed:** they render as slivers. Rotating a flat plane does not give it
thickness.

**Now:** the shadow-box construction — an opening plane, a back plane at a real
`translateZ`, and four faces bridging the two. This is the same technique as
Chapter 01's frame, and it is the only one in this project that produces
believable depth.

---

## The archive room

### A `fixed` element first in the page silently breaks scroll-to-top — 2026-08-17

**Symptom:** arriving at `/projects` through the door dropped the visitor
wherever the previous page had been scrolled to, rather than at the top of the
room. Console carried `Skipping auto-scroll behavior due to 'position: sticky' or
'position: fixed' on element`.

**Cause:** Next's router scrolls the first element of the new segment into view,
and refuses when that element is fixed or sticky. `DoorwayArrival` and
`MuseumChrome` are both `fixed` and were rendered first.

**Now:** the room renders first and the overlays after it. Stacking is unaffected
— both are `fixed` with their own z-index, so DOM order never mattered visually.
It only ever mattered to the router.

**Watch for this anywhere else** a route's first child is a fixed overlay.

### Match the source and destination aspect ratios, then FLIP by hand — 2026-08-17

The register plate and the examination artwork are both **3:2 by construction**.
That is not a coincidence to preserve casually: because the rectangles are
similar, the inverse transform is one uniform scale plus two offsets, so the
artwork can travel from the row to the frame with no distortion and **no change
of crop mid-flight**. Different ratios would need a non-uniform scale, which
visibly squashes the image on the way.

Given that, the transition is plain `gsap.fromTo` rather than the Flip plugin —
three numbers computed from two `getBoundingClientRect` calls, fully
deterministic. Flip is still the right tool when the geometry is not known in
advance; it was not needed here.

Verified: the first frame measured `w:198, cx:1101, cy:1202`, identical to the
clicked plate, before growing to the frame.

### The frame DOES fly with the artwork — reversed 2026-08-17

**Was:** the bare picture travelled and the frame, mat, and light assembled
around it on arrival. The argument was that a frame moving with a picture reads
as one being *carried* rather than *hung*.

**Why it changed:** that argument only held while the wall showed unframed
thumbnails. Once the archive started hanging works in real gilt frames, the
object the visitor clicked was *already framed* — so a picture that flew out of
its frame and had a new one materialise around it read as a seam. Owner's words:
*"why the picture pop up first then the frame, can you make it seamless?"*

**Now:** the whole framed unit travels as one object, frame plate and picture
together, and the gilt is at full opacity from the first frame of the flight.
Only the light wash and the catalog label fade in behind it.

**What makes it work:** source and destination are the *same frame plate at the
same aspect ratio*, so the flight is one uniform scale and the picture stays
locked in its opening throughout. Measured across the flight: the frame starts at
exactly the wall frame's width and the picture-to-frame ratio holds at `0.474` on
every sampled frame.

**The general rule this leaves behind:** whatever the visitor clicked is what
should travel — the whole of it. Match the source element to the destination
element, not a part of one to the whole of the other.

### Accession numbers must survive filtering — 2026-08-17

They are built from the whole collection ordered oldest-first, not from the
filtered view. Numbering the visible rows meant a work changed its accession
number when you typed in the search box, which makes the number meaningless. It
is also why new projects never renumber existing ones.

### Tailwind only generates opacity modifiers in steps of five — 2026-08-17

`bg-archive-obsidian/88` produced **no background at all**. The examination
overlay's room-dim silently did nothing, which in turn made every light-on-dark
label in it invisible against the light wall behind.

The colour-opacity modifier is a lookup into `theme.opacity`, whose default scale
runs `0, 5, 10, … 95, 100`. Anything off that grid — `/88`, `/12`, `/8` — is not
a class, and Tailwind fails silently rather than erroring.

**Use a multiple of five, or an arbitrary value: `/[0.88]`.** Worth grepping for
when a colour mysteriously does not apply:

```bash
grep -oE '(bg|text|border)-[a-z-]+/[0-9]+' <file> | awk -F/ '{if ($NF%5!=0) print}'
```

### `-z-10` escapes its parent without a stacking context — 2026-08-17

The plaque behind the catalog label sits at `-z-10` so the text paints over it.
Its parent was only `relative`, which does not create a stacking context, so the
negative index resolved against the dialog instead and put the plate *behind the
backdrop* — invisible, while its screws (positive z) still showed.

`isolate` on the parent fixes it. Any negative z-index needs a stacking context
on the element you meant it to be relative to.

### Measure a frame's opening off its alpha channel — 2026-08-17

The owner's gilt frames are photographs with transparent centres, so artwork has
to be positioned *into the hole* rather than given a border. The openings are
neither centred nor the ratio you would guess: `FrameHorizontal.png` is 1200×675
but its opening is **1.563:1**, inset 28.17% left against 24.42% right.

Those numbers live in `lib/museum-frames.ts` and were measured, not eyeballed —
walk out from the centre of the PNG until the first pixel with alpha ≥ 24:

```js
while (left > 0 && alphaAt(left - 1, cy) < 24) left--;
```

**Re-measure whenever a frame plate is re-exported.** And note the consequence:
every surface that has to fly into the frame — the works on the wall, the
unphotographed placeholder — is cut to that same ratio, so the flight is a
uniform scale. Do not "tidy" the asymmetric insets.

### The archive is light, not dark — 2026-08-17

The first cut of the archive room used procedural dark marble. The owner's
reaction was "why sky?" — and they were right: stretched fractal noise reads as
cloud, not stone. Procedural marble is convincing at small scale and falls apart
full-bleed.

It now uses the owner's real gallery wall plate, which is *light*. That also
resolves the narrative better than the dark version did: you walk out of the
doorway's daylight into a lit room rather than a vault.

### The archive is a hang, not a list — 2026-08-17

It was first built as a register — one row per work, accession number, title,
thumbnail. Legible, and wrong: the owner's words were *"its not like a list
outside, more of a collection of something."*

Works now hang on the wall in real frames with a bronze plaque screwed beneath
each. Alternate pieces hang lower, because a gallery lines up on sight lines
rather than a baseline, and that stagger is most of what stops a multi-column
layout reading as a card grid.

### Light a gallery by taking light away — 2026-08-17

The colonnade lights whichever exhibit you are standing at. The first attempt
added a warm light cone over the chosen work, which did almost nothing: the hall
is a near-white room, and **you cannot make white brighter**. Additive light only
reads in a room that is not already at maximum brightness.

What works is the inverse — dim everything else. The unlit plinths drop to
`brightness(0.82) saturate(0.62)`, the room gained a soft falloff toward its
corners, and the cone became a supporting detail rather than the whole effect.

Second try laid a translucent dark rectangle over each unlit plinth. That has
visible straight edges and reads as a grey box, not shadow. **Dim with a
`filter` on the element**, never with an overlay.

### The guardian bust is gone — 2026-08-17

Owner's call. It had already needed two rescues — moved off-centre when it read
as a smudge, then composited with `mix-blend-multiply` because its PNG carries a
dark vignette. A prop that needs that much defending is not earning its place.

### Wayfinding does not repeat the room's own name — 2026-08-17

The entrance ended on the words "Featured projects" and the hall directly below
opened with the heading "Featured projects" — the same phrase twice with nothing
between it. That repetition was most of why the handoff felt cheap.

The entrance now points ("Into the hall", with a light rule falling from it) and
the room announces. A sign points at a room; it does not announce it. The hall
also arrives out of depth as you scroll into it — scaled back and settling
forward — so the two chapters read as one move rather than two stacked screens.

### The site was not rendering its own palette — 2026-08-17

The dark rooms were the bone wall plate under a 90% obsidian scrim. That
composites to **#1D262D** — 22 points off `archive-obsidian` (#07111A) on every
channel, and squarely the desaturated grey-blue the anti-pattern list rules out.
`DESIGN_SYSTEM.md` was documenting a colour the site did not render.

**Never build a ground by scrimming a light image.** The ground is the token,
painted flat. Anything on top of it is texture, in a blend mode that preserves
hue, or nothing at all.

### No background gradients, anywhere — 2026-08-17

Each dark room had a ceiling glow and a corner vignette, tuned slightly
differently. Owner's words: *"it make the theme not same like doesnt have
consitency."* Correct — the wall got lighter or darker depending on which door
you came through, so no two rooms looked like the same building.

**A wall is one surface.** If a room needs light, that light belongs to an
object in the room — a cast shadow, a lamp on an exhibit — never painted onto
the background. The wall plate itself is switched off for now too.

### Rooms alternate; no two in a row share a ground — 2026-08-17

Owner's words: *"blue is mostly what? remember the whity color."* The back half
of the site had gone dark and stayed dark, which loses the bone white that is
half the identity.

Contrast in this house is structural. The order is bone entrance, obsidian
arrival, bone hall, obsidian corridor, bone curator, obsidian archive, bone
reading room, obsidian desk. **A building that goes dark and stays dark is not a
museum, it is a theme.**

And contrast is not only colour — it is scale, weight, and density. A room with
one word at wall-text scale over a quiet catalog line has contrast even when
everything in it is the same colour.

### A room needs an object in it — 2026-08-17

Chapter 03 was a heading, a scroll-progress bar, and four text blocks that
swapped places. Owner: *"this page still look like website not anything."*

The diagnosis was concrete: **it was the only room in the building with no
object in it.** Every other room has a thing — a painting, plinths, a gilt
frame, a portrait. That one had typography and a loading bar, and a scroll
progress bar is about as "normal website" as a component gets.

It is now a corridor of Greek post-and-lintel gates at real depths, walked
through by the same camera push as the entrance. **If a chapter cannot name the
object you are looking at, it is a page, not a room.**

### The exit goes last — 2026-08-17

`ArchiveGateway` sat inside Chapter 02, so the order was entrance → hall → way
out → operating system. Everything past the door was effectively unreachable.
The door is rendered last from `app/page.tsx` now. **Never put the way out in
the middle of the building.**

### Walking to the next work is not the same move as arriving — 2026-08-17

Pressing an arrow in the examination overlay re-ran the whole opening animation,
so the frame faded out and back and the label jumped. Owner: *"its glitching
like being fade up and down."*

The frame is already hanging in front of you on a walk. It now stays completely
still and only the picture and label crossfade. Measured: frame width and
opacity constant across the swap.

### A room needs architecture, not just objects — 2026-08-18

The hall had works, plinths and a wall, and still read as "objects on a
gradient". What was missing was the room's *edges*: a ceiling, a cornice, and a
join where the wall meets the floor. Without those a visitor has nothing to
judge scale or distance against, so everything floats.

The other half of it is **occlusion**. The two foreground columns only started
selling depth once they rendered *in front* of the colonnade — a layer that is
supposed to be nearest the camera but paints behind everything is just wallpaper.

### The display stand must not outweigh the work — 2026-08-18

Each plinth was a 26vmin column carrying a much smaller picture, so the biggest
thing in the room was furniture. Plinths are low drums now, sized under the work
rather than over it. **In a gallery the eye should land on the art; if it lands
on the pedestal, the pedestal is wrong.**

### `gsap.matchMedia` with one non-matching condition never runs — 2026-08-18

**A silent bug that had been live for days.** This pattern appeared in
`ExhibitColonnade` and `ArchiveGateway`:

```js
gsap.matchMedia().add({ reducedMotion: "(prefers-reduced-motion: reduce)" }, (ctx) => {
  if (ctx.conditions.reducedMotion) return;
  // ...every parallax tween in the chapter
});
```

It reads like a guard. It is a trap: when the only condition does **not** match,
GSAP never invokes the callback at all. So on every machine *without* reduced
motion — nearly all of them — the entire block did nothing, and the parallax it
contained had never once run. Nothing errored, nothing warned; the effects
simply were not there.

Caught only by measuring: `getComputedStyle(el).transform` came back `"none"` on
elements that should have been mid-tween.

**Query for the state you want to animate in**, not the state you want to skip:

```js
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => { ... });
```

**And verify motion by measurement, not by eye.** A tween that never runs looks
exactly like a tween that finished.

### The foreground must never be the brightest thing — 2026-08-18

The hall's portico was bone marble at full brightness, so the architecture was
the brightest object on screen and the eye landed on columns instead of on the
painting. Owner: *"the white pipe is too bright, I need the focus on the
painting."*

It is now at `brightness(0.26)`, a near-silhouette. That fixes the focus and the
physics together: you are standing *behind* a colonnade looking into a lit room,
so the stone nearest you is backlit and should read dark. With it in shadow, the
gilt frame is the only warm thing on the screen.

**The general rule: whatever is nearest the camera is furthest from the light.**
A bright foreground reads as a poster of a room; a dark one reads as being in it.

### The curator's room stays bone — the fix was inside the frame — 2026-08-18

The portrait was tried on a dark wall for drama and put back on bone at the
owner's call, which was right: the room reads better light, and it restores the
contrast against the obsidian hall before it.

**What was actually wrong was never the wall.** The frame's interior was a bone
gradient, so on a bone wall the gilt surrounded a hole the same colour as
everything around it. The ground inside the frame is now a dark umber radial —
the ground an old-master portrait is actually painted on. The sitter separates,
the gilt reads as a frame around a picture rather than a decoration on a wall,
and a soft cast shadow puts it on the surface.

**The lesson:** when a framed object reads badly, check the ground *inside* the
frame before changing the room around it.

### Fake lighting is one soft circle; real lighting is three parts — 2026-08-18

Owner: *"the lighting its still look fake."* It was — a single soft radial blob
sitting behind the picture, which is exactly what stock "spotlight" effects look
like. Light in a room is not a glow around an object.

It is now three separate things, and they only work because the room is dark
enough for **additive** light to register:

1. **The beam** — a narrow trapezoid falling from the picture rail. Light is
   visible in the air of a dark room; that visible shaft is most of what sells it.
2. **The wash on the wall** — wider at the bottom than the top, because a beam
   spreads as it falls. A symmetrical circle is the giveaway.
3. **A tight hot spot** right behind the frame.

On the old bone wall none of this would have registered, which is why the fix
had to wait for the room to go dark.

### Stand close, and let the neighbours crop — 2026-08-18

The hall's works were sized so the whole wall fitted on screen, which reads as
looking at a photograph *of* a gallery. The bay is now wide enough that the
centre work fills most of the view and its neighbours are cut off by the viewport
edges. **A visitor at arm's length from a painting cannot see the whole wall** —
that crop says "close" far more convincingly than any scale animation.

Measured: the work went from 288px to 504px on a 1440px viewport.

### Opening a work continues the walk — 2026-08-18

Clicking through to an exhibit used to be a plain navigation, which threw away
all the proximity the hall had just built. The framed work now scales past the
viewer while the room darkens, then the route changes underneath — and the
exhibit page fades its own frame up from `scale: 0.965`, so the motion is picked
up on the other side. Measured: 504 → 522 → 565 → 646 → 781px, then the route
lands.

Same portal rules as the door: modified clicks fall through, reduced motion
navigates plainly, and the flash is portalled to `<body>` to escape
ScrollSmoother's transform.

### The hall went dark, and the tiled floor went away — 2026-08-18

Owner's call, and both halves were right.

**Dark:** gilt on obsidian is the strongest thing this build has produced, and
the hall was the last light room still fighting it. The bone portico now reads as
the lit foreground against a dark room, which is more contrast than the
all-bone version ever had.

**No tiles:** the receding floor grid genuinely carried depth — and it was still
the wrong tool. A tile grid is the most *literal* way to draw perspective, it
demands attention out of proportion to what it contributes, and it competed with
the works for the eye. The portico standing still while the room travels is a
stronger depth cue and costs nothing visually. **Depth you have to look at is
worse than depth you simply feel.**

Note this puts two obsidian rooms next to each other — the entrance already
resolves onto obsidian. That is deliberate: you emerge from the painting into a
dark hall, and the bone returns at the curator's note and the door.

### Move the room, not the objects — 2026-08-18

The owner's idea, and it is the single best structural call anyone has made on
this chapter: *"ruangannya geser ke kiri, bukan paintingnya yang geser,
pillarnya biarkan tetap."*

Every previous version tweened each work to a new position — which is a
carousel: objects rearranging themselves on a stage. Now the works hang at fixed
positions on one wall and **never move relative to each other**. Advancing
slides the entire room one bay left. The portico — two columns and the
entablature you stand behind — does not move at all.

Measured: the room travels −414px, the portico 0px.

**Why it works:** parallax is not "a layer moving slowly", it is two things at
different distances moving by *different amounts*. A fixed foreground against a
travelling room reads as you walking along a wall. One tween on one element
replaced six, and the depth is better than anything the per-object version
achieved.

This supersedes the note below about the focused work stepping forward: on a
flat wall every picture is the same size, because a wall does not enlarge one
picture. Focus is the centre bay, the lamp on it, and everything else dimmer.

### A label belongs under its own picture — 2026-08-18

The hall had one plaque parked at the bottom of the section. Owner: *"plakatnya
juga ga terlalu nyambung."* Right — it described whichever work happened to be
centred but was not attached to anything, so it read as page furniture.

Each work now carries its own plaque screwed to the wall directly beneath it,
and it travels with the room. Only the centred one carries the way in.

### Singular means bigger, not just brighter — 2026-08-18

The hall lit the focused work and desaturated its neighbours, and it still read
as "a row of five equals, one of which is lit". Owner: *"still it doesnt have
the monalisa vibe."*

The missing ingredient was **size**. A museum does not merely light its famous
picture — it gives it more wall than anything else. Three changes together:

- The focused work steps *forward* out of the line (`FOCUS_Z`), so perspective
  genuinely enlarges it. Measured: 346px against 212px for its neighbours.
- Neighbours are pushed much further back (`STEP_Z` 26 → 46).
- The focused work gets **its own darker panel of wall**, the way the Louvre
  gives the Mona Lisa a dedicated wall.

### An empty wall is the frame — 2026-08-18

Flanking columns were added to the exhibit room and then removed. With a single
work and nothing else in the room, the columns framed *empty wall* and turned a
showcase into a stage set. **The Mona Lisa's wall is bare** — the emptiness is
what does the work. Columns belong in the hall, where there is a room of things
for them to be part of.

### Paintings hang; objects stand — 2026-08-18

The hall stood its gilt-framed works on stone plinths. That is a category error,
and it is what made the room feel subtly wrong even after the architecture was
right: museums put **sculpture and artefacts** on plinths and **framed work** on
walls.

The decisive argument was consistency. In `/projects` these works hang on a
wall. In the exhibit room they hang on a wall. In the hall they stood on
pedestals — the same object given three treatments, which is precisely the
problem that putting them all in one frame was meant to solve.

**Now:** the plinths are deleted, and the works hang from a picture rail with
cast shadows on the wall behind them. Deleting the furniture also solved the
"stand outweighs the art" problem outright rather than mitigating it.

A plinth becomes correct again only if a room ever displays a physical artefact
instead of a picture.

### Carousels in this building wrap — 2026-08-18

The hall stopped at both ends, so the first work had nothing standing to its
left and the room looked half-built. Offsets are measured the short way around
the ring so it never spins the long way to get to a neighbour.

### Rooms cross-dissolve; they do not cut — 2026-08-18

The hall-to-relic crossing felt cheap even though both rooms stand on the same
obsidian. The ground was continuous; the *contents* were not. The hall's wall of
works was still fully lit as the relic's painting arrived at full opacity, so for
a moment two rooms occupied one screen, and then one of them was simply gone.

They now cross-dissolve over exactly the span between the relic entering the
viewport and its pin engaging. Measured, the opacities sum to **1.00 at every
sampled point** — never two rooms at once, never an empty screen.

Two things make it safe to run alongside the pinned arrival:

- It writes **only `autoAlpha`**. The pinned timeline owns `x` and `scale`, so
  the two triggers never contend for a property.
- The previous room is queried **off the document, not as a selector string**.
  `useGSAP`'s `scope` confines selector strings to the component's own root, so
  targeting the room before it by string silently matched nothing — the relic
  faded up correctly while the hall stayed at full opacity behind it, which is
  the exact overlap the tween existed to remove. **A scoped selector that matches
  nothing fails silently**, the same class of bug as the matchMedia trap above.

### The scroll cue is gone — 2026-08-18

The entrance ended on a small "INTO THE HALL" label. It was reported bad twice,
and measuring it showed why: at the end of the pinned push it sat 1,057px *above*
the viewport — it scrolled away with the pinned content and was not on screen at
the moment it was supposed to be useful. It was also a label rather than an
affordance: it named a destination without indicating an action.

It is deleted rather than repositioned. The entrance is a scrubbed camera push,
so the first flick of the wheel already moves the room — **the feedback is the
motion itself, and a museum does not sign the middle of a room.**

### The hall builds itself, every time — 2026-08-18

Owner's idea: *"i want the animation to be when on the page the hall like
building itself (the pillar)."* Arriving at a room that is simply already there
is the same event as scrolling to a section; a room that assembles is an arrival.

The architecture now raises in the order a real one is built, and the order
carries its own logic — you cannot put a lintel on nothing:

1. the columns rise out of the floor, revealed bottom-to-top;
2. the entablature drops onto them once they are standing;
3. the ceiling closes over it;
4. the picture rail is fixed to the wall;
5. the works are hung last.

**The columns are revealed with `clipPath`, not moved.** A column that slides up
from below is a column falling from the sky; revealing it from its base upward
is one being raised.

**And it is not a one-time reveal.** `once: true` meant the columns went up on
the first visit and simply stood there ever after, so returning to the room was
a duller event than arriving at it. It now uses
`toggleActions: "restart none restart reset"` — the hall rebuilds every time you
walk into it, from either direction. Verified across two separate entries.

### Which rooms are light and which are dark — 2026-08-18

Settled after several passes, and worth stating plainly because it was changed
more than once in both directions:

| Room | Ground | Why |
|---|---|---|
| Entrance | bone → obsidian | the wall you start on, resolving onto the arrival |
| **The hall** | **obsidian** | dark so the gilt frames are the only warm thing in it |
| Curator's note | bone | the human room; the fix there was the dark ground *inside* the frame, not the wall |
| **The door hall** | **bone** | the light beyond the opening is the entire point of the room |
| `/projects`, examination, exhibit | obsidian | one continuous vault, not three rooms |

The door hall was briefly taken dark on the theory that a doorway needs to be
lighter than the room it is in. That theory is sound and the diagnosis was still
wrong: what made it read as a flat beige box was that the *reveals* were bone as
well, so a bone opening sat in a bone wall with nothing between them. The room
stays light.

### Chapter snapping — attempted and backed out — 2026-08-18

**The goal is right and still unmet.** The owner's aim: *"each page is looked at
at full screen, so not half page half page."* Scrolling freely between rooms
means most of the time you see the bottom of one and the top of the next, which
is the single thing that most makes the site read as a web page with sections
rather than a building with rooms.

**What was tried:** a global `ScrollTrigger.create({ snap })` over the whole
homepage, snapping to `[data-chapter]` offsets.

**Why it was backed out:** it fought ScrollSmoother for the scroll position and
yanked the page to the very top from anywhere on the site — every single time,
including after fixing a `maxScroll` fallback that was returning a lone snap
point of `0`. A broken scroll is far worse than the problem it was solving.

**What is still true and worth keeping:** every room now carries
`data-chapter`, which is inert and costs nothing, so the next attempt does not
have to re-tag anything.

**Routes for the next attempt, in order of likely success:**

1. **Pin each chapter** with ScrollTrigger so a room holds the viewport for its
   whole duration and the next scrolls in over it. Heavier, but pinning is the
   thing ScrollSmoother is designed to cooperate with, and it removes the
   half-and-half state by construction rather than by correcting it afterwards.
2. `ScrollSmoother`'s own `snapTo` on the smoother instance, rather than a
   separate ScrollTrigger — one component owning the scroll position instead of
   two arguing about it.
3. Drop `ScrollSmoother` on the homepage and use native CSS `scroll-snap`, which
   cannot work while a transform-based smoother is moving the content.

**Do not** re-attempt a global snap ScrollTrigger alongside ScrollSmoother.

### Entering a room should be a move — 2026-08-18

The handoff from the entrance into the hall was a plain scroll from one section
to the next: the only place in the building where nothing happened. It is now
the same move as Chapter 01 — a camera pushing forward through an opening.

Only the **portico** travels: it starts small and distant and grows past the
viewer (`scale 0.78 → 1.3`) while the room behind it holds still. By the time
the hall fills the screen you are standing inside the colonnade.

Critically it scales the portico, **never the section**. Scaling a whole section
shrinks its type and its background together and reads as the page zooming —
that was tried and reverted earlier in this same chapter.

### No scrollbar — 2026-08-18

A gallery does not show you the mechanism you are walking on. The dark rounded
bar was the last piece of ordinary browser chrome on screen and is hidden
site-wide. Scrolling is untouched — wheel, trackpad, keyboard and anchors all
behave as before. This hides the indicator, not the ability.

## Route transitions

### Four rules learned building the door portal — 2026-08-16

Any future crossing needs all four:

1. **Let modified clicks through.** cmd/ctrl/shift/alt and middle button belong
   to the browser — new tab, new window. Reduced motion navigates plainly via the
   plain `<Link>`.
2. **`router.prefetch` the destination on mount**, or the light stalls while the
   route loads.
3. **Never decide server-rendered markup from `sessionStorage`.** Deciding whether
   to render the arrival overlay during the first client render made the client
   disagree with the server, which sends nothing — a hydration mismatch. Render
   the overlay always, hidden, and reveal it in a layout effect so nothing paints
   underneath.
4. **Guard single-use flags against StrictMode.** Development double-renders
   consumed the flag on the throwaway pass, so the animation silently never
   played. Remember the answer in a ref.

### Portal the flash overlay to `document.body` — 2026-08-16

A `position: fixed` flash rendered inside `ArchiveGateway` was pinned to the hall
instead of covering the viewport, because the section lives inside
`ScrollSmoother`'s transformed `#smooth-content`. Same root cause as the
site-wide fixed-element rule above.

---

## Content and composition

### Fewer, larger text elements — 2026-08-16

Chapter 03 carried six pieces of text per station: eyebrow, step index, system
label, statement, annotation, corner mark. It now carries a label, the word, and
the sentence. **A visitor walking a corridor reads one sign.**

Owner's framing: *"less is better just make the text bigger so they dont get
information overload."*

### The arrival names the person, not the concept — 2026-08-16

**Was:** the entrance resolved onto the word `ARCHIVE` at wall scale.

**Why it changed:** the word told the visitor what they could already see. The
entrance deliberately carries no name, so the arrival is the only place identity
can land.

**Now:** `GUNG FEBRIAN` at wall scale over the statement.

### A full screen holding one generic noun is a pause, not an arrival — 2026-08-16

An `EXHIBIT` title card had no job. It became a card that *names what follows* —
`FEATURED PROJECTS`, with the marble guardian behind it — and sits directly above
the colonnade it labels.

### The zoom must land on something — 2026-08-16

The specimen PNG carries a wide internal margin, so at native fit the arrival was
a small object on an empty field. The image is scaled `1.38` past its own margins,
and the mat walls carry front-to-back gradients rather than flat fills, so the box
reads as a lit cavity once you are inside it.

### Delete anything static — 2026-08-16

Owner's rule: *"if not animation or pop up and depth just delete that."* A
standalone featured-project block with no motion and no depth was removed rather
than restyled. `HeroWorkbench.tsx` and `MuseumHall.tsx` were **deleted, not just
unwired.**

---

## Craft fixes worth remembering

- **Procedural marble banded horizontally.** `feTurbulence baseFrequency` of
  `0.0016 0.05` produced stripes, not stone. `0.0055 0.022` at opacity `0.13`
  reads as veining.
- **The guardian bust read as a white smudge** when centred at low opacity. Moved
  to `left-[9%]` and raised from `0.22` to `0.38`.
- **A 96px paper band and top border on `.museum-featured`** read as a stripe
  between the entrance and the hall. Removed; the chapter paints its own field
  edge to edge.
- **Placeholder art must be a real file**, not an inline gradient. Procedural SVGs
  in `public/images/placeholders/`, named `*-PLACEHOLDER.svg`, marked
  `PLACEHOLDER` at every call site. An empty div is not a placeholder — it is a
  missing room.

---

## Process

### Style in the component, not the stylesheet — 2026-08-16

Owner's words: *"why use css we use react what?"* Roughly 540 lines of museum CSS
have been deleted from `app/globals.css` across two passes. Museum styling is
Tailwind in the JSX, with the palette as tokens in `tailwind.config.js`. GSAP
targets `data-museum="…"` attributes so motion and styling never depend on each
other's naming.

`app/globals.css` is legacy for the museum chapters and should keep shrinking.
`/projects` and `/contact` still depend on parts of it, so it needs auditing
per-route rather than bulk deletion.

### Running a production build kills the dev server

`next build` and `next dev` share `.next`, so a build mid-session produces 404s,
500s, and `MODULE_NOT_FOUND` in the running dev server. Recovery:

```bash
pkill -f "next dev"; rm -rf .next; npm run dev
```

This has cost time in three separate sessions. Build last, or accept the restart.

### The first holding replaces the identity landing — 2026-08-20

Owner's call: the `GUNG FEBRIAN` arrival card is gone. The entrance now pushes
through its frame directly into a standalone Clawdelius Maximoules room, which
moved ahead of the hall. It is neither embedded into `IntroPortal` nor repeated
later. This supersedes **“The arrival names the person, not the concept.”**

The entrance itself is now an aperture rather than a specimen: the Ionic image
was removed from the render. The owner restored the existing gilt `Frame1.png`
around the opening on 2026-08-21. Its back plane and all four cavity faces share
one uninterrupted `archive-obsidian` colour.

### Light first, catalog layout on scroll — 2026-08-20

The centred-to-left arrival read as a swipe after the relic became the first
room beyond the entrance. The room now shares the entrance's final obsidian
ground and begins empty. The room overlaps the entrance by `100svh`; at the end
of the camera push the entrance stage fades out, revealing Clawdelius already
at the viewport top instead of letting a section boundary rise from the bottom.
The arrival trigger uses `top 1px` so ScrollSmoother's sub-pixel settling still
crosses it without another wheel input. A
time-based arrival reveals the lamp from `0 → 1`, then fades and brightens the
painting at the center. After that arrival, a subtle
bottom-center scroll cue appears; a scrubbed catalog composition then moves the
painting left and reveals the plaque on the right. Lighting does not depend on
scroll; layout does.

One timeline owns both filter and lamp opacity. A first attempt split the light
across a pre-entry ScrollTrigger and the pinned timeline; the completed first
trigger kept writing its midpoint value and prevented the second from ever
reaching full brightness. Measured after the fix at 1200×750: frame x remained
`283.35px` throughout. This supersedes the hall-to-relic cross-dissolve and
centred-frame arrival, because the hall now follows the relic instead of
preceding it.

### The entrance frame is a plain black rectangle — 2026-09-03

Owner's call: Chapter 01 no longer presents the ornate gold `Frame1.png`, even
with a black filter. The entrance now uses a simple rectangular
`archive-ink` border around the same opening. The aperture, cavity depth, and
scroll motion remain unchanged; only the frame silhouette and material changed.

### A black rectangle still needs to be an object — 2026-09-03

The first plain-border pass had the correct restraint but read as a flat UI
outline beside the dimensional cavity. The silhouette stays rectangular and
ebonized, but the surround now has four concentric construction steps: a
drafting-steel outer edge, broad black rail, recessed obsidian cove, and a
hairline brass slip at the aperture. The slip is not a return to the gilt frame;
it is narrow enough to disappear at room distance and reveal itself on approach,
quietly connecting the threshold to the gold masterpiece beyond.

The frame no longer fades in on load. It is present when the wall appears and
does not move until the visitor scrolls, bringing Chapter 01 back into agreement
with the rule that the building holds still and the visitor travels.

### Depth belongs to the cavity, not the entrance rail — 2026-09-03

The stepped ebonized pass added a `1.5vmin` surround, four nested borders, a
brass slip, and `drop-shadow-xl`. It looked constructed while still, but every
layer and its shadow enlarged under perspective, becoming heavy bands that
overlapped the view during the camera push.

The surround is now a `0.75vmin` ink-black rail between two quiet drafting
hairlines. The brass slip and drop shadow are gone because the real shadow-box
faces already carry the depth. Once its horizontal rails have passed outside
the viewport, the remaining sides fade before the wall turns dark, so the
visitor passes it cleanly rather than watching it become an overlay.

Compact and reduced-motion fallbacks keep the light entrance wall rather than
jumping straight to obsidian. Without camera travel, the black surround vanished
into the old dark fallback and left only construction hairlines visible.

### Fixed CSS hardware bezels + brand-native stages replace baked-frame crossfades — 2026-12-05

**Was:** `AdaPenyuBentoStage` crossfaded screenshots with baked-in hardware
bezels on an emerald-tinted `#0B1210` card with inner HUD status capsules and an
SVG sync beam, while `Botcil / Buddy` rendered a static placeholder box and
imageless archive projects used generic icon + `"Visual preview coming"` tiles.

**Why it changed:** Crossfading images with different baked-in MacBook/iPhone
bezels caused visible bezel shifts, the emerald palette conflicted with
AdaPenyu's ocean-navy identity, inner HUD capsules cluttered the Bento card, and
generic icon placeholders made archive grids look unfinished.

**Now:**
- All showcase media lives in `public/showcase-assets/` (`01-adapenyu/` through
  `05-other/`) with `MANIFEST.json` recording verified brand tokens.
- `AdaPenyuBentoStage` renders **one fixed CSS MacBook Pro frame and one fixed
  Titanium iPhone 16 Pro frame** on AdaPenyu's ocean-navy (`#00263c` /
  `#0c2434 → #051320`) + layered ocean wave SVG stage, alternating between a
  balanced hero, iPhone Spotlight (Mac glides left & shrinks while iPhone grows
  forward cycling unframed iOS screens), and Mac Spotlight (the opposite).
- `BotcilBentoStage` uses Botcil's `#EAF9FF` / `#0D141E` dot-grid and `#78D8F8`
  cyan OLED aesthetic, pairing live macOS `BocilDashboard` screens + a floating
  `botcil-robot-cutout.png` with blinking cyan eyes against real desk-robot
  photography.
- Every project without dedicated photography uses a minimalist single-letter
  initial monogram derived from its title (`S` for Sentinel, `A` for Albert,
  `T` for Thermal Chamber) across `SimplePortfolio`, `SimpleProjectsPage`, and
  `ProjectSheet`.

### Real-video one-device-at-a-time handoff replaces multi-image AdaPenyu slideshow — 2026-12-05

**Was:** `AdaPenyuBentoStage` sat on a blue ocean-gradient + wave-SVG card and
simultaneously shifted Mac and iPhone scales while rapidly crossfading static
screenshots every ~0.9s, creating unnatural visual blipping and a cluttered
brand-themed card wrapper.

**Why it changed:** Owner feedback: the blue themed card shell felt off-brand
for the clean gallery portfolio, rapid screenshot swaps + z-index shifts looked
blipped/unnatural, and real recorded iPhone & Mac screen walkthroughs convey the
product far better when presented one device at a time.

**Now:**
- The AdaPenyu Bento card and `ProjectSheet` container return to clean neutral
  monochrome studio surfaces (`#111214` on Bento; `#F3F3F3` / `#141414` in
  `ProjectSheet`).
- `AdaPenyuBentoStage` shows **one device at a time (Titanium iPhone 16 Pro
  first → photorealistic `mac-frame-shell.webp` MacBook Pro next)** playing
  tightly edited muted H.264 highlight reels (`adapenyu-ios-reel.mp4` and
  `adapenyu-mac-reel.mp4`). Both `<video>` elements stay permanently mounted
  with `preload="auto"` so transitions never unmount or flash.
- `WordCatch` (with its real orange-paw `wordcatch-real-icon.png`, cache-busted
  via filename) moves up into Row 3 alongside Botcil and Dodoro, while `Spam
  Check` pairs with `VirtualButton` in Row 4.

### Official open-source Apple hardware bezels + rack-focus cinematic reels replace homemade CSS frames — 2026-12-05

**Was:** iPhone and iPad mockups were hand-rolled with CSS `rounded-[32px]`
borders, the inactive AdaPenyu device faded completely to `opacity: 0`, and the
first video pass still carried raw screen-recording artifacts (red Dynamic
Island recording dot, `10%` red battery, flat unkeyframed pacing).

**Why it changed:** Owner audit flagged that homemade CSS bezels looked
amateur/non-iPhone, hiding the Mac completely lost multi-platform presence, and
flat raw screen recordings read like a student project rather than agency work.

**Now:**
- All iPhone, MacBook Pro, and iPad mockups across `SimplePortfolio`,
  `AdaPenyuBentoStage`, and `ProjectSheet` use official open-source Apple Design
  Resources transparent WebP hardware bezels (`jamesjingyi/mockup-device-frames`,
  stored in `public/showcase-assets/device-frames/` with pixel-measured screen
  openings in `frames-metadata.json` and wrapped in `AppleDeviceFrames.tsx`).
- `AdaPenyuBentoStage` keeps the MacBook Pro 16 visible on the left at lowered
  opacity (`0.36`, `blur(1.4px)`) while the iPhone 17 Pro takes foreground focus,
  then glides smoothly into Act 2 rack-focus (MacBook Pro 16 sharp center,
  iPhone 17 Pro dimmed right at `0.28` with zero overlap).
- All three AdaPenyu `.mp4` reels were re-rendered through a subpixel virtual
  camera rig with restored spotless iOS status bar (`max_red_px = 0`), cropped
  macOS toolbar, and cubic-bezier macro zooms into facial-scale polygons and
  Uber H3 clusters.

### Legacy museum deleted, `/projects/[slug]` migrated, and Safari video-blur washout fixed — 2026-12-05

**Was:** `app/page.tsx` rendered `PortfolioHome`, which statically imported 8
legacy museum rooms + GSAP `ScrollSmoother`, adding ~60 kB gzipped to `/` while
`/projects/[slug]` and `/contact` still rendered the old dark museum theme.
`AdaPenyuBentoStage` used CSS `filter: blur(1.4px)` on `<video>` wrappers,
causing Safari WebKit to wash out the dark card background to mid-grey. Row 4
still showed study projects (`Spam Check`, `VirtualButton`), while Dodoro and
WordCatch used static screenshots.

**Now:**
- Deleted 25 unused legacy museum components and dropped GSAP + unused `CalSans`
  / `Barlow_Condensed` fonts from active routes (`/` First Load JS dropped from
  `242 kB` to `182 kB`).
- Migrated `/projects/[slug]` (with external `doc-mdx.css` to avoid React 18
  inline `<style>` hydration mismatches) and `/contact` to the Light/Night
  portfolio system, linked via a Liquid-Glass `More ↗` pill in `ProjectSheet`.
- Removed `filter: blur(...)` and `blur-3xl` GPU fog from AdaPenyu (`bg-[#0E0F12]
  isolate` + clean opacity/scale dimming) to eliminate Safari washout.
- Removed `VirtualButton` and `Spam Check` from homepage Bento highlights and
  upgraded Dodoro (`dodoro-ios-reel.mp4` in Silver iPhone 17 Pro) and WordCatch
  (`wordcatch-reel.mp4` in Landscape Silver iPhone 17 Pro) to offscreen-pausing
  cinematic video mockups.

### Zero-zoom `1.0x` reels, borderless tall/wide Bento geometry, zero colored dots, and Dousanmiao open animations — 2026-12-05

**Was:** Dodoro and WordCatch reels applied camera zoom-in/out ramps, sat inside
dark `#0E0F12` boxes inside white Bento cards in an equal 4+4+4 row, WordCatch
led with a `60 FPS` badge instead of Apple Vision ML, `Experience.` rendered a
vertical timeline rail with black dots, and colored status dots appeared on
AdaPenyu (`Nikoi trial · 233 tests`) and `Portfolio in progress`.

**Why it changed:** Owner review rejected the zoom camera motion (*"keliatan
jelek"*), dark inner border boxes around iPhones inside light cards, equal-width
portrait framing for iPhones, `60 FPS` positioning on WordCatch, timeline dots
on `Experience.`, and green/orange status dots, referencing
`dousanmiao.com/#/private-space` for open/entrance motion polish.

**Now:**
- Re-encoded `dodoro-ios-reel.mp4` (`1.74 MiB`) and `wordcatch-reel.mp4`
  (`1.92 MiB`) at constant **`1.0x` native full-screen framing** (zero zoom/pan,
  `max_red_px = 0`, `max_green_px = 0`, 11-frame cross-dissolves, `?v=2`).
- Removed dark `#0E0F12` inner boxes behind Dodoro and WordCatch across the
  homepage Bento, `ProjectSheet`, and `/projects/[slug]`.
- Re-laid Row 3 & 4 into an asymmetric **tall portrait (`lg:col-span-4
  lg:row-span-2` for Dodoro) + wide landscape stack (`lg:col-span-8` WordCatch
  over `lg:col-span-8` Botcil)** so portrait and landscape hardware sit at
  natural proportions directly on clean studio surfaces.
- Repositioned WordCatch around **`Apple Vision · ML`** / on-device ML hand
  tracking across Bento pill, captions, and `content/projects/word-catch.mdx`.
- Removed the vertical scroll rail & black dots from `Experience.` (also
  dropping `useScroll`/`useTransform`, cutting `/` First Load JS to `178 kB`)
  and stripped all green/orange status dots (replacing `Portfolio in progress`
  indicators with a subtle monochrome `<Wrench />` icon).
- Upgraded `ProjectSheet` and `/projects/[slug]` with Dousanmiao-inspired open
  and route-entrance animations: dimmed backdrop, rounded-to-full-bleed sheet
  glide, sliding Sun/Moon `GlassPill` switch + `×` top-right chrome, horizontal
  title + status pill header, `<AnimatePresence mode="wait">` cross-project
  swaps, and staggered showcase elevation.

### Zero preloaded 3D raster photos, solid non-bleeding AdaPenyu rack-focus, and seamless borderless opened views — 2026-12-05

**Was:** `Gung3DBust` preloaded two raster portrait images (`gung-3d-light.jpg`
and `gung-3d-dark.jpg`) before WebGL mounted; `AdaPenyuBentoStage` dimmed the
inactive device with parent CSS `opacity` while keeping the iPhone fixed at
`z-20`, causing the iPhone to ghost transparently over the MacBook on narrow
mobile screens and mid-transition; opened sheets and `/projects/[slug]` wrapped
hardware inside double-bordered gray boxes with flat tab pills.

**Now:**
- Removed both preloaded raster `<img>` elements from `Gung3DBust.tsx` (verified
  `loaded3dRaster: []` via Performance API), showing a lightweight studio
  shimmer while `gung.glb` streams in.
- Kept both devices in `AdaPenyuBentoStage.tsx` 100% solid (`opacity: 1`),
  swapped dynamic stacking (`z-20` active / `z-10` inactive), applied internal
  `#0E0F12` matte studio veils for separated dimmed depth ("mengabu", zero
  see-through bleed even mid-transition on mobile), enlarged both devices, and
  lengthened the Keynote glide to `1.12s`.
- Stripped all nested border boxes from `ProjectSheet.tsx` and
  `app/projects/[slug]/wrapper.tsx`, enlarged floating hardware on a unified
  seamless white/obsidian canvas (`max-w-[980px]`), and converted all view
  switchers and pagination buttons to homepage Liquid-Glass `<GlassPill>`
  capsules.

### Keep exact Liquid-Glass `conic-gradient` texture; fix iOS Safari WebKit mask-layer triggers surgically — 2026-12-06

**Was:** On real iOS Safari (`gungfebrian.site`), `.glass-pill-surface::after`
intermittently dropped its `mask-composite: xor/exclude` mask tile on
non-`<button>` pills (`<a>`, `<span>`, `<div>`), leaking the `conic-gradient`
into the pill interior. An earlier attempt replaced the `conic-gradient` rim
altogether and was reverted at owner's request (*"aku suka glassnya, fix edge
case bukan ganti glassnya"*).

**Now (zero visual/texture change to `dousan-glass.css`):**
- Removed `transform: translateZ(0)` on `.glass-pill-shadow::after` and
  `.glass-pill-surface::after` (prevents WebKit from promoting each masked
  pseudo-element into its own Metal CALayer where `mask-composite: exclude`
  drops tiles).
- Added explicit `mask-repeat: no-repeat` / `-webkit-mask-repeat: no-repeat`.
- Guarded `:hover` rules (`backdrop-filter: blur(0.01em)` & `--glass-angle-1`)
  behind `@media (hover: hover) and (pointer: fine)` so touch taps on iOS never
  trigger stuck hover transitions that invalidate masks.
- Collapsed `BottomViewportBlur` (`BentoWidgets.tsx`) from 5 stacked fixed
  `backdrop-filter` layers to 1 masked blur layer to free iOS Safari's GPU tile
  pool.

### 3-Act Keynote opening curtain synced to 3D bust readiness with zero dark-mode flash — 2026-12-07

**Was:** `/` loaded cold directly into an uncoordinated radial scatter of Bento
cards (`BENTO_RADIAL`), with no signature arrival, while `gung.glb` popped in
late after the cards settled and Night Mode flashed `#F0F0F0` before React
hydrated `localStorage`.

**Why it changed:** Owner requested a dramatically better opening sequence
(*"now is no opening at all right make it much much better"*) without breaking
the monochrome Apple / Liquid-Glass design language or blocking interaction.

**Now:**
- Added `components/portfolio/OpeningSequence.tsx` — a 3-Act architectural
  curtain (`#F0F0F0` Light / `#000000` Dark) that reveals the geometric `GF.`
  monogram (`G` → `F` → spring `.`), split-mask `Gung Febrian`, and a `1.5px`
  hairline sweep (kept strictly minimal with zero subtitle or location footer
  per owner feedback) while `Gung3DBust` streams `public/models/gung.glb`
  underneath (`onReady` callback syncs curtain lift between `MIN_DWELL_MS =
  1160` and `MAX_WAIT_MS = 1660`).
- Unified the lift phase (`780ms`, `cubic-bezier(0.76, 0, 0.24, 1)`): the sheet
  sweeps off the top (`y: 0% → -112%`, bottom corners softening to `44px`,
  hairline bottom edge) while the centerpiece stays crisp and rides upward with
  `-44px` parallax (avoiding the pre-lift dim ghost caught on our first CDP QA
  pass).
- Replaced `BENTO_RADIAL` scatter in `SimplePortfolio.tsx` with a coordinated
  Act 3 reveal timed to the rising curtain edge: top glass strip (`0.26s`),
  line-by-line masked Hero `<h1>` (`0.22 / 0.30 / 0.38s`), `KineticIosAppsWord`
  shimmer (`420ms` post-reveal), bottom CTA strip (`0.46s`), and vertical Bento
  cascade (`0.20s → 0.52s`), unlocking desktop hover neighbor-repulsion springs
  at `1120ms`.
- Added a static pre-paint `<script>` in `app/layout.tsx` `<head>` (with
  `suppressHydrationWarning` on `<html>`) plus a `themeHydrated` guard in
  `SimplePortfolio.tsx` so Night Mode holds `html.dark` continuously from Frame
  0 with `darkDrops: 0`.
- Bypasses automatically on in-tab SPA return from `/projects`,
  `?project=<slug>` deep links, and `prefers-reduced-motion: reduce`; supports
  instant click/tap/`Escape`/`Space`/`Enter` skip and `?intro=1` replay.
