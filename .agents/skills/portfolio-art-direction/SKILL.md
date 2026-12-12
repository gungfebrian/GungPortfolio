---
name: portfolio-art-direction
description: Use when changing any visual design, layout, motion, color, typography, 3D stage, hardware mockup, skeleton, or icon in the gungporto portfolio — carries the Monochrome Apple Minimalist + Liquid-Glass art direction, anti-slop rules, Safari WebKit invariants, and tech stack so a fresh session never drifts or regresses.
---

# Gung Portfolio — Art Direction

Standing visual and interaction direction for `gungporto` (`gungfebrian.site`).
Read before modifying anything that renders.

Detailed token tables, Bento specs, and decision history live in
`docs/portfolio/` — keep rules single-sourced:

| I need… | Read |
|---|---|
| Palette, typography, Bento geometry, opening, hardware & skeletons | `docs/portfolio/DESIGN_SYSTEM.md` |
| Current live architecture & verification status | `docs/portfolio/HANDOFF.md` |
| Past experiments, reversals & Safari/WebGL fixes | `docs/portfolio/DECISIONS.md` |
| Docs index & end-of-session checklist | `docs/portfolio/README.md` |

## The one-line brief

A **Monochrome Apple Minimalist + Liquid-Glass Bento** engineering portfolio:
quiet monochrome studio surfaces that let real Apple hardware mockups, a rigged
3D Clay Bust, and shipped products speak in 8–12 seconds.

## Palette & Surfaces

- **Canvas ground:** `#F0F0F0` (Light) / `#000000` (Night), synced via
  `localStorage("gung-theme")` and `html.dark` (pre-paint `<head>` script in
  `app/layout.tsx` prevents Night Mode flash).
- **Bento card surfaces:** `#FFFFFF` (Light) / `#161616` (Night), `rounded-3xl`
  mobile / `rounded-[32px]` desktop, hairline ring `black/[0.05]` / `white/10`.
- **Dark flagship card (AdaPenyu):** `#0E0F12` solid isolated studio stage (`isolate`).
- **Case studies (`ProjectSheet` & `/projects/[slug]`):** pure `#FFFFFF` (Light)
  / `#0A0A0A` (Night), seamless and borderless (`max-w-[980px]`).
- **Ink:** `#121212` / `#FFFFFF` primary, `#666666` / `#9E9E9E` muted.
- **Accents:** Restraint is the house style. `#3DDC84` emerald glass tint is
  reserved for intentional CTAs/press highlights (`GlassPill tint="green"`), and
  `#0071E3` for keyboard focus rings.
- **Tailwind 3.3 opacity rule:** Use multiples of 5 (`/5`, `/10`, `/80`) or
  explicit arbitrary values (`/[0.06]`, `/[0.88]`). Off-grid modifiers silently
  fail in Tailwind 3.3.

## Typography

- **Primary & display:** `Plus Jakarta Sans` (`font-jakarta`), sentence case
  throughout, tight negative display tracking (`-0.03em` to `-0.04em`).
- **Monospace:** `IBM Plex Mono` (`font-plex`) strictly for code blocks, slugs,
  and catalog metadata — never decorative UI chrome.
- **Never use** condensed display faces, CalSans, classical serifs, or uppercase
  all-caps headline walls.

## 3-Act Keynote Opening (`OpeningSequence.tsx`)

- Full-viewport monochrome curtain (`#F0F0F0` Light / `#000000` Night) revealing
  only the geometric `GF.` monogram (`G` → `F` → spring `.`), split-mask
  `Gung Febrian`, and a `1.5px` architectural hairline sweep — **no subtitles,
  no taglines, no location footers**.
- Synced to `Gung3DBust` `onReady` (`MIN_DWELL_MS = 1160`, `MAX_WAIT_MS = 1660`)
  so `public/models/gung.glb` is already live on frame 1 of the reveal.
- Sweeps upward (`y: 0% → -112%`, bottom corners softening to `44px`) while
  triggering `onRevealStart()` immediately so Act 3 Hero & Bento cascade overlaps
  with zero dead pause.
- Must bypass automatically on in-tab SPA return, `?project=<slug>` deep links,
  and `prefers-reduced-motion: reduce`; support click/tap/`Escape`/`Space`/`Enter`
  skip and `?intro=1` replay.

## Liquid-Glass & Safari WebKit Invariants (`dousan-glass.css`)

- **Never alter or flatten the 4-layer `conic-gradient` specular Liquid-Glass
  visual texture.**
- Preserve Safari WebKit mask stability:
  - **Never** add `transform: translateZ(0)` to `.glass-pill-shadow::after` or
    `.glass-pill-surface::after` (causes Metal CALayer promotion that drops
    `mask-composite: xor/exclude` tiles on iOS Safari).
  - Keep explicit `mask-repeat: no-repeat` / `-webkit-mask-repeat: no-repeat`.
  - Keep `:hover` rules guarded inside `@media (hover: hover) and (pointer: fine)`.
  - Keep `BottomViewportBlur` (`BentoWidgets.tsx`) collapsed to **1** masked
    `backdrop-filter` layer.

## Official Apple Hardware Frames & Media (`AppleDeviceFrames.tsx`)

- Use official open-source Apple Design Resources transparent WebP bezels
  (`public/showcase-assets/device-frames/`, `screen-behind-bezel` layering).
  Never hand-roll CSS phone/laptop bezels.
- **Zero camera zoom/pan:** showcase videos play at constant **`1.0x` native
  full-screen framing** with spotless status bars (`max_red_px = 0`).
- **No dark inner boxes** framing portrait or landscape iPhones inside light
  Bento cards, `ProjectSheet`, or `/projects/[slug]`. Let hardware float cleanly
  directly on studio surfaces.
- **AdaPenyu dual-device rack focus:** both devices remain `opacity: 1` with
  dynamic `z-20`/`z-10` stacking and internal `#0E0F12` matte dim veils — never
  parent opacity fade (which bleeds through on overlap) and **never CSS
  `filter: blur(...)` on `<video>` elements** (causes Safari grey washout).
- All looping videos go through `<ViewportVideo>` (pauses offscreen via
  `IntersectionObserver`, pauses on hidden tabs, renders static poster under
  `prefers-reduced-motion`).

## 3D Clay Bust & Zero-CLS Skeletons

- **Identity is 3D Gung** (`public/models/gung.glb` via `Gung3DBust.tsx`). Never
  place raw personal cutout photos in the UI.
- **Zero preloaded 3D raster photos** in `Gung3DBust.tsx` — render a lightweight
  studio shimmer while `gung.glb` streams. Keep `gung-3d-light.jpg` /
  `gung-3d-dark.jpg` strictly as WebGL error fallbacks in `Gung3DBustCanvas.tsx`.
- **Zero-CLS skeletons** (`components/portfolio/PortfolioSkeleton.tsx` and
  `app/**/loading.tsx`): every route transition and deferred media slot reserves
  exact final geometry in Light/Night studio surfaces so content never jumps.

## Anti-Patterns (Strictly Forbidden)

- **No colored status dots** anywhere in public UI (no pulsing green "available"
  dots, no orange progress dots, no vertical timeline dots on `Experience.`).
- **No generic AI slop:** no gradient meshes, aurora backgrounds, floating blobs,
  orbiting icon rings, marketing buzzwords (*innovative*, *cutting-edge*), or
  tech-stack badge walls on homepage cards.
- **No text bloat:** keep homepage Bento cards >= 75–85% visual, 1–3 word titles,
  single-line subtitles (`<= 6` words), max 1 floating glass chip per card.
- **No black inner boxes** around portrait/landscape iPhones on light surfaces.
- **No Unicode `` or text-in-boxes** for org emblems — use crisp optical SVG
  marks in `components/portfolio/BrandIcons.tsx`.
- **No museum / gallery / Colosseum regressions:** never reintroduce gilt frames,
  marble plinths, shadow-box corridors, `archive-*` tokens, `/?mode=creative`,
  GSAP `ScrollSmoother`, or `lenis`.

## Tech Stack

Next.js 14 App Router · React 18 · TypeScript · Tailwind CSS 3.3 · Framer Motion
· Three.js / `@react-three/fiber` / `@react-three/drei` · Contentlayer MDX ·
Rome · Vercel.

## Before you finish

Update `docs/portfolio/HANDOFF.md` (and `DESIGN_SYSTEM.md` / `DECISIONS.md` when
tokens, layout, or motion change) in the same pass as the code.
