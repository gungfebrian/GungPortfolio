# Portfolio Design System

Single source of truth for the **Monochrome Apple Minimalist + Liquid-Glass
Bento** portfolio at `gungfebrian.site`.

---

## 1. Core Design Principles

1. **80 / 20 visual-to-text discipline.** Every Bento card is >= 75–85% visual
   (rigged 3D bust, official Apple hardware mockup, or showcase stage) and <=
   20% copy.
2. **Strict copy budget on `/`:**
   - Project card title: `1–3 words`.
   - Project card subtitle: `<= 6 words`, single line (never wraps).
   - Floating Liquid-Glass badge per card: **max 1** (top-right, `<= 3 words`).
   - Zero homepage paragraphs, zero eyebrow taglines, zero tech-stack badge walls.
3. **8–12 second recruiter scan path:**
   - **0–3s:** Geometric `GF.` Keynote curtain lifts cleanly onto the Hero
     (`Hi, I’m Gung. / I build iOS apps & vision systems.`) paired with the live
     rigged **3D Clay Bust** (`public/models/gung.glb`).
   - **3–8s:** Asymmetric showcase of **AdaPenyu** (MacBook Pro 16 + iPhone 17
     Pro rack-focus), **In the press** (3 national outlets), **Dodoro** (tall
     portrait iPhone), **WordCatch** (`Apple Vision · ML` landscape iPhone), and
     **Botcil / Buddy** (macOS dashboard + blinking OLED robot).
   - **8–12s:** Filterable **More projects** strip, clickable reverse-chronological
     **Experience.** accordion, and direct email/GitHub actions.
4. **Zero raw personal photos, zero colored status dots.** Identity is carried
   by the interactive 3D Clay Bust. Status indicators never use green/orange
   dots or vertical timeline dots; use subtle monochrome Lucide icons instead.

---

## 2. Color & Surface Tokens

| Role | Light Mode | Night Mode (`html.dark`) | Usage |
|---|---|---|---|
| Canvas ground | `#F0F0F0` | `#000000` | `body`, `/`, `/projects`, `/contact`, Opening Curtain |
| Bento card surface | `#FFFFFF` | `#161616` | `rounded-3xl` mobile / `rounded-[32px]` desktop |
| Dark flagship card | `#0E0F12` | `#0E0F12` | `AdaPenyu` isolated stage (`isolate`) + internal dim veils |
| Case-study canvas | `#FFFFFF` | `#0A0A0A` | `ProjectSheet.tsx` & `/projects/[slug]/wrapper.tsx` |
| Inset hardware well | `#F3F3F3` | `#141414` | Nested media/code containers & skeleton blocks |
| Hairline ring | `black/[0.05]` | `white/10` | Tailwind 3.3 safe opacity modifiers only |
| Primary ink | `#121212` | `#FFFFFF` | Headings, labels, interactive controls |
| Muted ink | `#666666` | `#9E9E9E` | Single-line subtitles, dates, secondary metadata |
| Primary glass accent | `#3DDC84` | `#3DDC84` | `GlassPill tint="green"` (`Send Email`, press highlight) |
| Focus outline | `#0071E3` | `#0071E3` | `focus-visible:outline-2` keyboard accessibility |
| 3D studio ground | `#EAEBE2 → #CFD7C9` | `#1F2723 → #0C0E0D` | Subtle radial sage-neutral clay studio stage |

- **Theme persistence:** `localStorage("gung-theme")`. A 1-line inline `<script>`
  in `app/layout.tsx` `<head>` applies `html.dark` before first paint so Night
  Mode renders with zero light flash (`darkDrops: 0`).
- **Tailwind 3.3 opacity safety:** Only use default multiples of 5 (`/5`, `/10`,
  `/80`) or bracketed decimals (`/[0.06]`, `/[0.88]`).

---

## 3. Typography, Spacing & Radii

- **Primary font:** `Plus Jakarta Sans` (`--font-jakarta` / `font-jakarta`)
  across all headings, body copy, navigation, and glass pills. Sentence case
  everywhere. Tight display tracking (`-0.03em` to `-0.04em`).
- **Secondary monospace:** `IBM Plex Mono` (`--font-plex-mono` / `font-plex`)
  reserved exclusively for MDX code blocks, slugs, and accession identifiers.
- **Spacing scale:** Strict `4px / 8px` grid (`4, 8, 12, 16, 24, 32, 48, 64` px).
- **Concentric radii:**
  - Bento cards: `32px` desktop (`rounded-[32px]`), `24px` mobile (`rounded-3xl`)
  - Inset cards & case-study frames: `24px` / `16px`
  - Hardware openings: pixel-measured superellipse percentages in `AppleDeviceFrames.tsx`
  - Liquid-Glass pills & switches: `9999px` (`rounded-full`)

---

## 4. Asymmetric 12-Column Bento Layout (`/`)

Desktop (`lg:` >= `1024px`, `max-w-[1280px]`, `grid-cols-12`, `gap-6`) uses a
borderless layout with a minimal top chrome row (brand/status + live Bali WITA
clock + sliding Sun/Moon glass switch) and zero heavy navbar. Mobile (`< 1024px`)
adds the floating bottom `MobileGlassDock` (`Home`, `Projects`, `Experience`,
`Contact`).

```text
Row 1 (7 + 5):
┌──────────────────────────────────────┐  ┌────────────────────────────┐
│ Hero (col-span-7)                    │  │ 3D Clay Bust (col-span-5)  │
│ Borderless F-pattern H1 + kinetic    │  │ Rigged public/models/      │
│ "iOS apps" shimmer + Apple/ITS       │  │ gung.glb · cursor parallax │
│ credentials + Email / GitHub CTAs    │  │ + 360° drag + click bounce │
└──────────────────────────────────────┘  └────────────────────────────┘

Row 2 (8 + 4):
┌─────────────────────────────────────────────┐  ┌─────────────────────┐
│ AdaPenyu Flagship (col-span-8, #0E0F12)     │  │ In the press        │
│ Dual-device MacBook Pro 16 + iPhone 17 Pro  │  │ (col-span-4)        │
│ rack-focus video stage (z-20 / z-10)        │  │ 3 national outlets  │
└─────────────────────────────────────────────┘  └─────────────────────┘

Rows 3 & 4 (4×2 Portrait Left + 8 / 8 Landscape Stack Right):
┌────────────────────┐  ┌──────────────────────────────────────────────┐
│ Dodoro             │  │ WordCatch (col-span-8 · Apple Vision · ML)   │
│ (col-span-4,       │  │ Landscape iPhone 17 Pro · 1.0x gameplay reel │
│  row-span-2)       │  ├──────────────────────────────────────────────┤
│ Tall Silver        │  │ Botcil / Buddy (col-span-8)                  │
│ iPhone 17 Pro      │  │ Dot-grid macOS dashboard + blinking OLED     │
│ 1.0x spin reel     │  │ companion cutout                             │
└────────────────────┘  └──────────────────────────────────────────────┘

Below Bento:
  1. More projects — category filter pills + compact cards + Link to /projects
  2. Experience.   — 4 clickable reverse-chronological rows (zero dots/rails)
  3. Minimal footer — email + circular Liquid-Glass icon pills
```

- **Neighbor-repulsion physics (`SimplePortfolio.tsx`):** `<BentoPhysicsItem>`
  splits a static non-moving hit-zone wrapper from an animated inner card so
  pointer hover nudges neighboring cards smoothly without edge oscillation.
  Unlocked cleanly after Act 3 entrance settles (`1120ms`).

---

## 5. 3-Act Keynote Opening Sequence (`OpeningSequence.tsx`)

1. **Act 1 — Signature Arrival (`MIN_DWELL_MS = 1160`, `MAX_WAIT_MS = 1660`):**
   Full-viewport `#F0F0F0` / `#000000` studio curtain reveals the bespoke `GF.`
   SVG monogram (`G` rises → `F` follows → square period `.` springs in),
   split-mask `Gung Febrian`, and a `1.5px` hairline progress sweep while
   `Gung3DBust` streams `public/models/gung.glb` underneath (`onReady` sync).
2. **Act 2 — Curved Curtain Sweep (`LIFT_DURATION_MS = 780`, `cubic-bezier(0.76, 0, 0.24, 1)`):**
   Sheet lifts (`y: 0% → -112%`, bottom corners soften `0px → 44px`) while the
   centerpiece rides upward (`y: -44px`). Fires `onRevealStart()` immediately so
   Act 3 overlaps with zero dead pause; unmounts completely on completion.
3. **Act 3 — Coordinated Hero & Bento Cascade (`SimplePortfolio.tsx`):**
   Top glass bar (`0.26s`), line-by-line masked Hero `<h1>` (`0.22 / 0.30 /
   0.38s`), `KineticIosAppsWord` pastel shimmer (`420ms` post-reveal), bottom
   CTA strip (`0.46s`), and Bento cards (`0.20s → 0.52s`).
4. **Bypasses & controls:** Skips automatically on in-tab SPA return
   (`hasPlayedOpeningInTab`), `?project=<slug>` deep links, and
   `prefers-reduced-motion: reduce`. Dismisses immediately on click/tap or
   `Escape`/`Space`/`Enter`. Force-replays via `?intro=1`.

---

## 6. Liquid-Glass Chrome (`dousan-glass.css` & `GlassPill.tsx`)

Four-layer specular glass capsule (`glass-pill-root`, `glass-pill-shadow`,
`glass-pill-surface`, `glass-pill-content`) with Houdini `@property` conic rim
angles (`--glass-angle-1`, `--glass-angle-2`) and Light, Night, and Emerald
(`tint="green"`) variants.

**Non-negotiable Safari WebKit invariants:**
- Do **not** alter the `conic-gradient` specular texture or shadow layering.
- Never apply `transform: translateZ(0)` to `.glass-pill-shadow::after` or
  `.glass-pill-surface::after` (prevents iOS Safari Metal CALayer mask drops).
- Always keep explicit `mask-repeat: no-repeat` / `-webkit-mask-repeat: no-repeat`.
- Always guard `:hover` rules behind `@media (hover: hover) and (pointer: fine)`.
- Keep `BottomViewportBlur` (`BentoWidgets.tsx`) to **1** masked blur layer.

---

## 7. Official Apple Hardware Frames & Video (`AppleDeviceFrames.tsx`)

- **Bezels:** Official open-source Apple Design Resources transparent WebP files
  in `public/showcase-assets/device-frames/` (`iPhone 17 Pro Silver`, `iPhone 16
  Pro Black`, `iPhone 17 Pro Landscape`, `MacBook Pro 16 Silver`, `iPad Pro 11
  Landscape`), measured pixel-for-pixel in `frames-metadata.json`.
- **Layering:** `screen-behind-bezel` — media sits at `z-0` inside the measured
  superellipse opening while the bezel image sits at `z-20`. Uses phrasing-only
  `<span>`/`<Image>`/`<video>` so frames stay valid HTML inside `<button>` cards.
- **Framing:** Constant **`1.0x` native full-screen framing** (zero camera
  zoom/pan, zero dark inner boxes on light cards).
- **Playback (`ViewportVideo`):** Automatically pauses offscreen
  (`IntersectionObserver`, threshold `0.15`) and on hidden tabs
  (`visibilitychange`), falling back to a crisp poster `<Image>` when
  `prefers-reduced-motion` is enabled.
- **AdaPenyu (`AdaPenyuBentoStage.tsx`):** Both devices stay `opacity: 1` with
  dynamic `z-20` (active) / `z-10` (inactive) and internal `#0E0F12` dim veils.
  Zero CSS `filter: blur(...)` on live `<video>` elements.

---

## 8. 3D Clay Bust (`Gung3DBust.tsx` & `Gung3DBustCanvas.tsx`)

- Streams `public/models/gung.glb` inside a dynamically imported R3F/Three.js
  canvas (`ssr: false`) with cursor parallax, 360° drag-to-rotate, click bounce,
  procedural studio lighting (`0 KB` HDRI), and offscreen pause via
  `IntersectionObserver`.
- **Zero preloaded raster fallback photos** in `Gung3DBust.tsx` — shows only a
  lightweight pulsing studio halo while WebGL initializes (`onReady` signals
  `OpeningSequence`). `gung-3d-light.jpg` and `gung-3d-dark.jpg` remain strictly
  inside WebGL error/context-lost fallback paths in `Gung3DBustCanvas.tsx`.

---

## 9. Zero-CLS Skeletons (`PortfolioSkeleton.tsx` & `app/**/loading.tsx`)

- Route-level loading boundaries (`app/loading.tsx`, `app/projects/loading.tsx`,
  `app/projects/[slug]/loading.tsx`, `app/contact/loading.tsx`) and inline media
  placeholders (`components/portfolio/PortfolioSkeleton.tsx`) mirror exact final
  container heights, aspect ratios, and Light/Night studio surfaces (`#F0F0F0` /
  `#000000`, `#FFFFFF` / `#161616`, `#F3F3F3` / `#141414`) with reduced-motion
  safety (`motion-reduce:animate-none`) to eliminate Cumulative Layout Shift.

---

## 10. Iconography & Case-Study Surfaces

- **Brand emblems (`components/portfolio/BrandIcons.tsx`):** Bespoke optical
  SVGs (`GfMark`, `AppleMark`, `SwiftMark`, `SwiftUIMark`, `VisionMark`,
  `Esp32Mark`, `AppStoreGlossyMark`, `GitHubMark`, `LinkedInMark`, `ItsEmblem`,
  `MiotEmblem`, `AiesecEmblem`). Zero Unicode ``, zero text-in-boxes.
- **UI icons:** `lucide-react` at consistent `1.75px` stroke weight.
- **Opened case studies (`ProjectSheet.tsx` & `app/projects/[slug]/wrapper.tsx`):**
  Seamless borderless `#FFFFFF` / `#0A0A0A` canvas (`max-w-[980px]`), grand-scale
  floating Apple hardware, Liquid-Glass `<GlassPill>` view tabs, and `More ↗`
  handoff from the slide-up sheet to the static MDX page. Imageless archive
  records render clean single-letter initial monograms.
