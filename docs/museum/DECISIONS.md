# Decisions

Things that were tried, turned out wrong, and were changed — and why. This file
exists so nobody pays for the same mistake twice.

Append new entries at the top of the relevant section. Never delete an entry:
a reversed decision is more useful than a silent one, because the next person
will have the same idea you did.

---

## Reversals — these contradict something you may read elsewhere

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

### The frame does not fly with the artwork — 2026-08-17

The work travels; the frame, mat, light, and label assemble around it once it has
arrived. A frame that moves with the picture reads as a picture being *carried*.
A frame that appears around a picture that has landed reads as one being *hung*.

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
