---
name: museum-art-direction
description: Use when changing any visual design, layout, motion, color, type, or icon in the gungporto portfolio — carries the Digital Museum art direction, the anti-generic rules, and the tech stack so a fresh session does not re-derive or drift from them.
---

# Digital Museum — Art Direction

The standing art direction for `gungporto`. Read before touching anything that
renders.

This file is deliberately short and holds only the rules you would break without
knowing you broke them. **It states no values that live elsewhere** — token
tables, scope gates, and session state are owned by files in `docs/museum/`, and
copying them here is what made the docs drift the first time.

| I need… | Read |
|---|---|
| Why this exists, what would break it | `docs/museum/CONCEPT.md` |
| **What I'm allowed to build** | `docs/museum/ROADMAP.md` |
| Colour, type, spacing, motion values | `docs/museum/DESIGN_SYSTEM.md` |
| What's already been tried and reversed | `docs/museum/DECISIONS.md` |
| Room-by-room build detail | `docs/museum/EXPERIENCE_MAP.md` |
| Current state of the tree | `docs/museum/HANDOFF.md` |
| The index of all of it | `docs/museum/README.md` |

## The one-line brief

A Digital Museum of Machines — an archive of systems built to perceive, decide,
and act. Every page is a room in that museum, not a landing page.

## Non-negotiables

1. **Contrast is the house style.** Every chapter needs one moment that pops:
   typically a single word or short phrase at wall-text scale, paper on
   obsidian, with everything around it quiet. Timid mid-tone layouts are the
   failure mode to avoid.
2. **One subject per chapter.** A single specimen, centred, given room. Never a
   grid of cards competing for attention.
3. **Less text, larger.** If a line describes what the visitor is already looking
   at, delete the line, not the picture.
4. **Style in the component, not the stylesheet.** Layout is Tailwind classes in
   the JSX. `app/globals.css` is legacy for the museum chapters and should keep
   shrinking, never growing. Do not add new museum CSS there.
5. **Motion is GSAP, never CSS animation.** GSAP targets `data-museum="…"`
   attributes so styling and motion never depend on each other's naming.
6. **Size the scene in viewport units.** Any 3D or full-bleed composition uses
   `vmin` throughout — including `perspective` and z-depth — so it reads
   identically on a 13" laptop and a 32" monitor. Mixing `px` depth with
   viewport-relative sizing looks right at exactly one window size.
7. **No navigation bar on the homepage.** A gallery does not hang a menu on the
   wall. Corner chrome only, using `mix-blend-mode: difference` so it stays
   legible over both the white wall and the obsidian field without JS.
8. **Leave a room through something, never by cutting.** Chapter handoffs and
   route transitions pass through a frame, a door, or a light.
9. **Nothing moves by itself.** No autoplay, no ambient drift, no carousel
   advancing while the visitor reads.

## Colour

Use the Tailwind tokens under `theme.extend.colors.archive`, never raw hex:

`archive-obsidian` · `archive-gallery` · `archive-paper` · `archive-ink` ·
`archive-brass` · `archive-mat-top` / `-right` / `-left` / `-bottom` ·
`archive-drafting`

Values and their roles: `docs/museum/DESIGN_SYSTEM.md`. **Brass is the only
accent, and no other may be introduced.** The wall is deliberately a *cool* bone
white — not the warm cream that AI-generated design defaults to.

## Type

| Role | Token | Treatment |
|---|---|---|
| Monumental | `font-condensed` | The screen-filling word: tight leading, negative tracking, uppercase |
| Body / statement | `font-sans` | Plain, quiet, never competing |
| Catalog | `font-catalog` | Uppercase, wide tracking, tiny — labels, chrome, metadata |

`font-display` (CalSans) is **not** used in the museum chapters; its rounded
warmth fights the engineering register. Do not introduce a classical serif.

## Icons

Phosphor for new generic UI icons, at a single light weight per chapter. Shipped
`lucide-react` icons are not retrofitted. Brand marks are not icons.

## Anti-patterns

What keeps the work from reading as AI-generated:

- No gradient-mesh, aurora, or glassmorphism.
- No floating 3D blobs, orbiting icon rings, or stock "abstract tech" renders.
- No centered-hero-with-particles.
- No warm-cream + high-contrast-serif + terracotta palette.
- No emoji or decoration that carries no information.
- No marketing adjectives — *innovative*, *cutting-edge*, *world-class*.
- No copy that tells the visitor they are in a museum. The building is the
  argument.
- Every drafting line, tick, or label must reference something real — a
  dimension, an ID, a scale — never ornament.

## Tech stack

Next.js 14 App Router · React 18 · TypeScript · Tailwind 3.3 · GSAP 3.15 ·
Contentlayer · Rome · OpenNext to Cloudflare.

`Flip`, `SplitText`, and `ScrollSmoother` ship in the installed GSAP and are free
to use. **`ScrollSmoother` is active site-wide** via
`components/portfolio/SmoothScroll.tsx` — it is what makes the scrubbed chapters
feel continuous, because a scrubbed timeline is only as smooth as the scroll
value driving it. Two rules follow:

- Any `position: fixed` element must render **outside** `#smooth-content` (see
  `app/page.tsx`), or the transform on the content wrapper becomes its containing
  block and it scrolls away with the page.
- Reduced motion creates no smoother at all.

`lenis` is in `package.json` and imported nowhere; do not wire it up.

## Layout references

[The Triadic Ballet AI](https://www.thetriadicballetai.com/),
[Nabil Issa](https://nabilissa.com/), and
[Pear on Awwwards](https://www.awwwards.com/pear_no/) — for monumental type, one
dominant specimen, classical statuary over a flat field, corner-only chrome, and
scroll-scrubbed reveals. Do not borrow their Bauhaus primary shapes, video
backgrounds, or WebGL.

## Before you finish

Update the docs in the same pass as the code, every session. The checklist is at
the bottom of `docs/museum/README.md`; at minimum, `docs/museum/HANDOFF.md`.

**Check `docs/museum/DECISIONS.md` before changing any motion.** Camera drift in
Chapter 01, a single featured exhibit, and banning ScrollSmoother have all been
tried and reversed — the reasons are recorded so nobody pays twice.
