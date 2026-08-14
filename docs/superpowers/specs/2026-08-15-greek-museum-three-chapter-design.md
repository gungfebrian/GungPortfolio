# Greek Engineering Museum — Three-Chapter Design Specification

Status: Owner-approved direction, August 15, 2026.

## Objective

Transform the homepage into a three-chapter, scroll-led entrance to Gung
Febrian's engineering archive. The experience borrows the cinematic pacing,
central specimen composition, masked typography, layered depth, and chapter
handoffs observed in [The Triadic Ballet AI](https://www.thetriadicballetai.com/)
and [Nabil Issa](https://nabilissa.com/), while remaining an original Greek
architectural archive rather than a Bauhaus or architecture-studio imitation.

The approved homepage sequence is:

1. Chapter 01 — Museum Entrance
2. Chapter 02 — Featured Exhibit and Project Archive Gateway
3. Chapter 03 — Operating System

No later homepage chapters, project-route redesign, or publication are included.

## Experience thesis

**A classical engineering museum whose exhibits perceive, decide, and act.**

The page should feel cinematic because of pacing, contrast, scale, and spatial
handoffs—not because every element moves. Static editorial passages provide
breathing room between the orchestrated transitions.

## Art direction

### Visual signature

The signature object is an Ionic column presented as a classical architectural
elevation plate. It combines a transparent pencil-and-ink specimen with UI-drawn
construction lines, dimension lines, ticks, datum marks, scale notation, and
technical annotations.

Create a new versioned asset under `public/images/artifacts/`. Preserve the
existing marble pillar asset. The new asset contains only the column drawing:
no text, grid, labels, background, watermark, decorative ruins, or mythology
props. Interface code owns all drafting information.

### Contrast and palette

- Obsidian navy `#07111A` is the Chapter 01 field and dark exhibit surface.
- Architectural paper `#E8E1D2` is the drafting plate and Chapter 02 field.
- Charcoal ink `#111820` carries titles and primary rules.
- Antique brass `#B3943E` marks active dimensions, registration, and actions.
- Drafting gray `#77766F` carries secondary guides and metadata.

No gradients, grain wallpaper, glassmorphism, extra accent colors, soft card
shadows, or ornamental classical styling.

### Typography

Keep the current condensed display, sans-serif, and monospace families. Use the
display face at architectural scale and treat `GUNG / FEBRIAN` as part of the
spatial composition. Use compact monospace text only for real catalog data,
dimensions, and navigation state.

## Chapter 01 — Museum Entrance

Chapter 01 is a full-viewport obsidian field. Oversized paper typography sits
behind a centered, tall drafting plate. The Ionic elevation drawing occupies the
plate as the primary specimen. Asymmetrical catalog labels identify collection,
artifact, discipline, location, scale, and status.

The initial reveal proceeds in one sequence:

1. Monumental title lines resolve from clipped masks.
2. The drafting plate opens vertically.
3. The column elevation resolves from capital to shaft to base.
4. Construction lines, dimensions, and annotations register into place.

The hero remains completely legible before scrolling. Decorative rules are
hidden from assistive technology; the specimen keeps meaningful alt text.

## Chapter 01 → Chapter 02 handoff

Desktop uses one pinned ScrollTrigger timeline and native page scrolling. The
title, plate, specimen segments, annotations, and dimension lines move at
different restrained rates to establish depth. The pinned element itself is not
transformed.

Near the midpoint, the column separates into capital, shaft, and base. These
segments move toward the edges of the composition and become Chapter 02's
architectural doorway frame. The obsidian field opens into architectural paper;
Chapter 02's catalog line and featured exhibit resolve only after the field
handoff is readable.

Mobile is unpinned with a short reveal and direct vertical transition. Reduced
motion presents the fully resolved entrance and doorway without scrub, scale,
rotation, or overlapping content.

## Chapter 02 — Featured Exhibit and Museum Gateway

Chapter 02 is curated, not an index. It presents Sea Turtle Photo-ID as one
featured exhibit with:

- A large manual horizontal media strip.
- Project title, discipline, tools, and concise truthful description.
- A direct `Open exhibit` link to the project detail.
- No autoplay, project switching, previous/next project controls, or six-entry
  homepage rail.

The former `ARCHIVE / 06 ENTRIES — SELECT A SYSTEM TO INSPECT` rail is removed
from the homepage. Project data and `/projects` remain intact.

Below the exhibit, a monumental architectural doorway carries the action
`Enter the project archive`. The doorway links to `/projects` and clearly
communicates that the full project collection is a deeper museum space. It is
not a decorative card and must retain visible keyboard focus.

Chapter 02 motion is restrained: media reveals through a measured aperture,
the doorway gains depth through two or three transform layers, and annotations
translate slightly as the section enters. The section must remain usable without
motion.

## Chapter 03 — Operating System

Chapter 03 explains Gung's engineering loop as one continuous architectural
sequence:

1. **Perceive** — turn physical signals into usable observations.
2. **Decide** — reduce uncertainty into an explicit system choice.
3. **Control** — translate decisions into reliable physical or interface action.
4. **Iterate** — compare behavior with evidence and refine the system.

Desktop uses one pinned chapter container with four sequential states. A single
system trace travels through the states while monumental words translate across
the plate. Small supporting copy enters only when its state is active. Layered
guides move at different distances, but there is no continuous idle animation.

Mobile presents four stacked editorial plates with gentle image/text reveals and
no pinning. Reduced motion shows all states immediately.

Chapter 03 contains no invented metrics, clients, awards, outcomes, or new
project evidence.

## Navigation

The fixed homepage navigation exposes three chapter positions:

- Entrance
- Featured Exhibit
- Operating System

Navigation remains compact and does not become a progress dashboard. Current
chapter state may change through text, rule, or brass marker; color is not the
only indicator.

## Motion implementation constraints

- Continue with React-safe GSAP through `useGSAP`, scoped selectors, and cleanup.
- Use ScrollTrigger for pinned sequences, parallax layers, and reveal timing.
- Preserve native browser scrolling; do not add ScrollSmoother or another
  smooth-scroll layer.
- Split title markup semantically or use SplitText only if it introduces no new
  dependency and reverts cleanly.
- Use Flip only for a genuine layout-state transition; do not add it merely to
  match a reference technology list.
- Do not use Simplex Noise, canvas, WebGL, video, or continuous ambient motion.
- Animate transform and opacity. The only non-compositor transition is the
  intentional chapter background-color handoff.
- Pin only Chapter 01's desktop handoff and Chapter 03's desktop sequence.
- Avoid simultaneous large animations; static spacing and typography carry the
  cinematic pauses.

## Responsive and accessibility contract

- Support 390px mobile width without page-level horizontal overflow.
- Interactive targets are at least 44px.
- Maintain semantic headings and logical reading order.
- All navigation, media, exhibit, and archive actions have visible focus.
- Decorative grids, ticks, scan lines, and drafting labels are `aria-hidden`.
- Meaningful images use specific alt text.
- `prefers-reduced-motion` removes pinning, scrubbed motion, and transitional
  overlap while preserving complete content.

## Component boundaries

- `IntroPortal.tsx` owns Chapter 01 and its handoff.
- `HeroWorkbench.tsx` owns the single featured exhibit.
- `SelectedSystemsChapter.tsx` owns Chapter 02 composition and archive gateway.
- `ExperimentRail.tsx` remains in the codebase but is not rendered on the homepage.
- New `OperatingSystemChapter.tsx` owns Chapter 03.
- `lib/portfolio-content.ts` owns approved content.
- `lib/portfolio.ts` owns small testable motion/content utilities.
- `app/globals.css` owns the homepage visual system.

Do not introduce a state-management library, a second animation framework, or
changes to `components/sections/BeyondTheCode.tsx` and `pnpm-workspace.yaml`.

## Verification and approval checkpoint

Run repository tests, TypeScript, production build, and browser QA. Browser QA
must cover:

- Desktop entrance, handoff midpoint, Chapter 02 exhibit/gateway, and all four
  Chapter 03 states.
- 390px mobile versions of all three chapters.
- Keyboard focus and direct links.
- Reduced motion.
- Page-level horizontal overflow.
- Console errors and ScrollTrigger cleanup.

Do not publish. Stop after presenting the local desktop/mobile checkpoint for
owner approval.
