# Design System

Tokens and patterns. The source of truth for colour, type, geometry, spacing,
motion, and icons — nothing else should restate them.

Status: Phase 1 working contract; finalise after visual approval.
Last verified against the tree: 2026-08-17.

## Design tokens

### Color

Colors are Tailwind tokens under `theme.extend.colors.archive` in
`tailwind.config.js` — that file is the source of truth. Components use the
token names (`bg-archive-obsidian`), never raw hex.

| Token | Value | Role |
|---|---:|---|
| `archive-obsidian` | `#07111A` | Museum entrance field and dark exhibit surfaces |
| `archive-gallery` | `#F1F0EC` | Gallery wall — the cool bone white Chapter 01 opens on |
| `archive-paper` | `#E8E1D2` | Architectural plate, artwork surface, primary light text |
| `archive-ink` | `#111820` | Primary ink, frame moulding, hard contrast |
| `archive-brass` | `#B3943E` | Active state, controls, dimension lines, and accession accents |
| `archive-drafting` | `#77766F` | Secondary construction lines and metadata |
| `archive-mat-top` | `#E4DCCB` | Shadow-box interior, top face |
| `archive-mat-right` | `#DED6C4` | Shadow-box interior, right face |
| `archive-mat-left` | `#CFC7B4` | Shadow-box interior, left face |
| `archive-mat-bottom` | `#C4BCA9` | Shadow-box interior, bottom face |

The four mat tones are one surface under a single light source from above
right; they are shading, not four decorative colors, and must stay in that
order of value.

`archive-gallery` is deliberately a *cool* bone white rather than a warm cream.
It separates the wall from the warm `archive-paper` artwork hanging on it, so
the specimen reads as a physical object, and it avoids the warm-cream palette
that generic AI-generated design defaults to.

No cobalt, acid lime, or additional accent color may be introduced during the
revised Phase 1.

### Typography

| Role | Tailwind token | Family | Treatment |
|---|---|---|---|
| Monumental | `font-condensed` | Barlow Condensed 700 | The screen-filling word: `leading-[0.8]`, `tracking-[-0.045em]`, uppercase |
| Exhibit title | `font-condensed` | Barlow Condensed 600 | Monumental, compressed line height |
| Statement | `font-sans` | Inter | Direct, readable, medium weight |
| Catalog metadata | `font-catalog` | System monospace | Uppercase, compact scale, controlled tracking |

Every chapter needs one moment of hard contrast — typically a single word at
wall-text scale, `archive-paper` on `archive-obsidian`, with everything around
it quiet. A timid mid-tone layout is the failure mode to design against.

`font-display` (CalSans) is not used in the museum chapters; its rounded warmth
fights the engineering register. Do not introduce an ornamental classical serif
during Phase 1.

### Geometry

- Primary exhibit surfaces: square corners or maximum 8px radius.
- Pill controls: allowed only where the current navigation language requires them.
- Rules: 1px carbon/bone lines used to establish catalog structure.
- Shadows: only when required to separate a physical specimen from its field; never use soft card elevation.

### Spacing

- Base unit: 4px.
- Micro metadata gaps: 8–12px.
- Component interior spacing: 16–24px.
- Chapter rhythm: 48–96px, responsive to viewport.
- Outer page clearance: minimum 16px mobile and 28px desktop.

## Motion tokens

| Token | Value | Use |
|---|---:|---|
| `--motion-fast` | `180ms` | Focus and control feedback |
| `--motion-ui` | `320ms` | Hover/selection transitions |
| `--motion-reveal` | `800ms` | Non-scroll entrance sequence |
| Scroll scrub | `0.9`–`1` | Desktop museum handoff and camera push |
| Perspective | `110vmin` | Chapter 01 gallery room |
| Camera push | `98vmin` | Chapter 01 travel distance on z |
| Shadow-box depth | `26vmin` | Opening plane to artwork plane |
| Gateway perspective | `120vmin` | The doorway scene |
| Gateway depth | `18vmin` | Door opening plane to the daylight behind it |
| Colonnade step, lateral | `33vmin` | Distance between plinths across |
| Colonnade step, depth | `27vmin` | Distance between plinths back |
| Colonnade turn | `15deg` | Rotation toward the centre, per position |
| Smoothing | `1.1` | Site-wide `ScrollSmoother` |

Motion easing should feel precise. Avoid elastic and bouncy spring behavior.

Motion is authored in GSAP, never CSS animation, and targets `data-museum="…"`
attributes so styling and motion never depend on each other's naming.

**Perspective easing.** Apparent size under perspective is `P / (P − z)`, which
crawls and then explodes if `z` moves linearly. Push the camera with
`power3.out`, which sits within a few percent of the inverse of that curve, so
motion reads at a steady rate. Any scene using `perspective` must express every
length — including depth — in `vmin`, so the composition is identical at any
window size.

**Depth reads through differential rates, not through drift.** A camera that
travels straight down the centre line can look like a flat zoom, because every
layer grows about the same point. The general fix is to make near layers sweep
faster than far ones — which is why the colonnade *turns* its plinths toward the
centre rather than only scaling them, and why its five background layers each
scrub at their own rate.

**But do not solve it by drifting the camera sideways.** That was tried in
Chapter 01 and reverted: it threw the specimen off-centre and read as unsteady.
The entrance pushes straight down the centre line at `perspective-origin: 50%
50%`, and the depth reads from the four mat walls sweeping outward past the
viewer on their own. See `DECISIONS.md` before re-litigating this.

**Real depth, not layered fakery.** Any scene that claims depth uses an actual
perspective camera and real `translate3d` placement. A surface that needs
thickness — a frame, a doorway — is built as four faces bridging two planes.
Rotating a flat panel to an angle only ever produces a sliver.

## Pattern: Shadow Box

The construction that gives a frame or a doorway real thickness. Used by the
Chapter 01 frame and the exit gateway, and the only technique in this
project that produces believable depth.

### Required elements

- An **opening plane** at `z: 0` — the hole you look through.
- A **back plane** at a negative `translateZ` — the artwork, or the light beyond.
- **Four faces bridging the two**, each rotated `90deg` and translated so it
  spans the full depth. Not flat panels tilted to an angle; those render as
  slivers.
- Tonal separation on the four faces, consistent with a single light source,
  so the interior reads as a cavity once the camera is inside it. Chapter 01
  uses blue-black token surfaces with directional brightness; a gradient is not
  required.

### Accessibility

- Any artwork gets meaningful alt text; every structural face is `aria-hidden`.
- Reading order stays logical without the 3D positioning — this matters more here
  than usual, because the visual order is a transform.
- Below `900px` and under `prefers-reduced-motion`, the scene flattens to a
  static stacked layout with perspective off and everything visible immediately.

## Pattern: Entrance Aperture

### Purpose

Opens the site on a single framed recess and withholds everything else, so the
first holding after the push carries the weight. See `CONCEPT.md`.

### Required

- **One** aperture on the wall, and nothing else. No image, name, metadata, or
  scroll cue.
- The frame is a slim `0.75vmin` ebonized rectangle around the Shadow Box: an
  `archive-ink` rail between two quiet drafting hairlines. It has no drop shadow
  or brass slip; the cavity behind it supplies the physical depth.
- The push is straight down the centre line, eased `power3.out`, all lengths in
  `vmin`.
- The aperture and four cavity faces use one uninterrupted
  `archive-obsidian`; the ebonized surround provides hard contrast against the
  cool gallery wall.
- Once its top and bottom have cleared the viewport, the rail fades before the
  wall cuts to obsidian so perspective cannot magnify the remaining sides into
  overlapping edge bands.
- The push hands directly to the standalone masterpiece room.

### Deliberately not required

Earlier revisions demanded a collection label, exhibit ID, discipline, location,
status marker, thesis statement, and scroll cue on the opening screen. **All of
that was removed.** The entrance carries no text at all. Do not add it back.

## Pattern: Archive Tray

### Purpose

Lets visitors manually scan and open selected project exhibits.

### Required behavior

- Manual horizontal scroll.
- Previous/next controls update the featured project.
- Selecting a tray item updates the featured project in place.
- The featured media region supports manual horizontal inspection.
- Direct project links.
- Visible focus.
- 44px minimum controls.
- No autoplay.

### Visual treatment

- Rectangular obsidian image wells.
- Architectural-paper captions.
- Thin catalog rules.
- Antique-brass action controls.
- Existing real discipline labels.

The Archive Tray remains the visual language for the `/projects` collection. It
is no longer rendered on the homepage — the colonnade replaced it there.

## Pattern: Colonnade

### Purpose

Shows a collection without becoming a grid. Exhibits stand on plinths down a
hall; the visitor walks along them one at a time.

### Required behavior

- **One exhibit is whole at any moment**, at full scale, with its title readable.
  Neighbours are genuinely further away — placed with real `translate3d`, turned
  toward the centre, smaller and dimmer — not merely scaled copies.
- Arrow keys, drag, click-to-focus, and prev/next controls all advance it.
- An `aria-live` counter announces position.
- **No autoplay.** The visitor decides when to move.
- Background layers scrub at rates ordered by depth: wall slowest, floor fastest.
- Reduced motion places plinths instantly, with `0s` duration.

## Pattern: Threshold

### Purpose

Every exit from a room happens *through* something. A threshold is how the
visitor leaves — never a cut, never a text link on an empty field.

### Required elements

- A physical opening built as a Shadow Box, with light or the next space visible
  behind it, approached on a scrub.
- A monumental sign at doorway scale, not a button.
- On activation: the opening passes the viewer while the light beyond grows to
  fill the screen, and only then does navigation fire.
- The destination is prefetched on mount, so the navigation lands under the
  light.
- The far side picks the same light up and opens out of it.
- Minimum 44px interactive target and clear focus treatment.

### Required escapes

- Modified clicks — cmd, ctrl, shift, alt, middle button — fall through to the
  browser untouched.
- Reduced motion navigates plainly through the underlying `<Link>`.
- A full-screen overlay inside `#smooth-content` must be portalled to
  `document.body`, or the transform on the smooth wrapper pins it to the section.

The four bugs this pattern had to learn from are recorded in `DECISIONS.md`.

## Pattern: Examination

### Purpose

Bringing a visitor up to a single object. Used when opening a work from the
archive register. **Not a modal with a picture in it** — the room darkens, the
object comes up under its own light, and a catalog label states what it is.

### Required elements

- The room dimmed, not blanked: dark stone still visible behind the object.
- The work in a Shadow Box, with a soft light wash on the wall behind it.
- A **catalog label** carrying, in this order: accession number, title, year,
  discipline, condition, materials, statement, measured highlights, and a way
  through to the full record.
- Position in the collection, and a way to walk to the next object without
  leaving.

### Required behavior

- The object **travels from the thing the visitor clicked**. Source and
  destination must share an aspect ratio so the flight is a uniform scale with
  no re-crop — see `DECISIONS.md`.
- The frame assembles around the work *after* it lands, never flying with it.
- Escape closes; arrow keys walk the collection.
- Focus moves into the dialog on open, is trapped while open, and returns to the
  originating element on close.
- Body scroll is locked while open and restored exactly as it was.
- `role="dialog"` with `aria-modal` and a label naming the object.
- Reduced motion renders the final state with no travel.

### Accession numbers

Derived from real facts — the year the work is dated and its position in the
collection ordered oldest-first — never invented, and never renumbered by
filtering. A work with no date prints dots rather than a guess.

## Pattern: Operating System Plate

### Purpose

Explains the engineering loop as one continuous sequence: perceive, decide,
control, iterate.

### Required behavior

- Desktop may pin one chapter container while the four states progress.
- **Three pieces of text per station: a label, the word, the sentence.** Nothing
  else. An earlier version carried six — eyebrow, index, label, statement,
  annotation, corner mark — and read as clutter. A visitor walking a corridor
  reads one sign.
- States arrive out of depth and travel *past* the viewer on `z` rather than
  sliding sideways.
- Mobile is unpinned and reads as four stacked editorial plates.
- Reduced motion exposes all four states without transitional overlap.
- No additional project claims, metrics, video, canvas, or ambient animation.

## Icon System

Standard: [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/react`)
for any new, generic UI icon introduced from this point forward — nav
controls, arrows, scroll cues, close/menu affordances, drafting-motif glyphs
(ruler, compass, scan).

Weight: `light` or `duotone` at thin stroke width, matching the
pencil-and-ink linework aesthetic. Pick one weight and use it consistently;
do not mix weights within one chapter.

Existing `lucide-react` icons already shipped in components (`ArrowRight`,
`ArrowUpRight`, `ArrowLeft`, `Search`, etc. across `components/portfolio/*`
and `components/sections/*`) are not retrofitted. Only new icon usage
adopts Phosphor.

Brand logo components (`components/icons/TedxLogo.tsx`, `AiesecLogo.tsx`,
`AppleLogo.tsx`) are marks, not generic icons, and are out of scope for
either icon library.

## Brand Identity

Positioning: "Digital Museum of Machines — an archive of systems built to
perceive, decide, and act."

Voice: precise, technical, understated. Catalog language (IDs, dimensions,
discipline, status) carries authority instead of marketing adjectives.

Visual identity pillars: one central architectural specimen per chapter,
hard obsidian/paper contrast, catalog metadata as a design element rather
than decoration, restrained brass reserved for the only "active" accents.

Explicit anti-patterns — what keeps the hero from reading as generic
AI-tool output:

- No gradient-mesh or aurora backgrounds.
- No glassmorphism or frosted panels.
- No floating 3D blobs, orbiting icon rings, or stock "abstract tech" renders.
- No centered-hero-with-particles template.
- No emoji or decorative flourishes that carry no information.
- Every drafting line, tick, or label must reference something real (a
  dimension, an ID, a scale) — never purely ornamental.

## Layout Inspiration

References: [The Triadic Ballet AI](https://www.thetriadicballetai.com/) and
[Nabil Issa](https://nabilissa.com/).

Borrowed techniques: monumental typography with masked line reveals, one
dominant central specimen, layered elements moving at different parallax
rates during a pinned transition, chapter-to-chapter handoffs, static
typographic passages between orchestrated sequences for pacing.

Explicitly not borrowed: Bauhaus primary-color geometric shapes, video
backgrounds, Simplex Noise, WebGL/canvas.

**`ScrollSmoother` is in use site-wide** — 2026-08-16, owner's call, reversing an
earlier ban. Full reasoning in `DECISIONS.md`. The one rule it imposes on
everything: **`position: fixed` elements must render outside `#smooth-content`**,
because the content wrapper is transformed and a transform becomes the containing
block for fixed descendants. Site chrome is a sibling of the smooth wrapper in
`app/page.tsx`.

## The wall

Every room stands on `components/portfolio/GalleryWall.tsx`. It is **one flat
token colour and nothing else** — no gradient, no vignette, no ceiling glow, and
currently no wall plate.

- The ground is `archive-obsidian` or `archive-gallery`, applied flat, so what
  renders is exactly what the palette above documents.
- **Never build a ground by scrimming a light image.** The previous build
  composited to `#1D262D`, 22 points off the token on every channel.
- **Rooms alternate.** No two rooms in a row share a ground. Contrast here is
  structural, not decorative.
- If a room needs light, that light belongs to an object in it — a cast shadow,
  a lamp on an exhibit — never to the background.

## Contrast is not only colour

A room can be one colour throughout and still have hard contrast, through:

- **Scale** — one word at wall-text size against a catalog line at 0.66rem.
- **Weight** — condensed bold against thin mono.
- **Density** — a crowded plaque beside a wall with one object on it.
- **Light** — the lit exhibit against the dimmed ones either side of it.

A layout that is timid in all four is the failure mode, and adding a second
accent colour is never the fix.

## Change policy

- Spacing and type scale may be refined after visual review.
- **Color roles, motion character, geometry constraints, and the no-autoplay rule
  require explicit owner approval to change.**
- This file owns tokens and patterns. It does not own scope (`ROADMAP.md`), the
  concept (`CONCEPT.md`), or the record of what was already tried
  (`DECISIONS.md`) — do not restate those here.
- The short, always-loaded subset of these rules lives in
  `.claude/skills/museum-art-direction/SKILL.md`. That file **points at** this
  one for tokens rather than copying the tables, because copied tables drift.
