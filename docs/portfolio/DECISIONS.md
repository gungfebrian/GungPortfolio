# Engineering & Design Decisions

Decisions, reversals, and hard-won browser fixes for the live portfolio. Prepend
new entries at the top so fresh sessions never repeat an already-rejected idea
or reintroduce a fixed Safari/WebGL bug.

---

## Architecture & Cleanup

### Retire Digital Museum artifacts, modernize docs, and prune ~22 MB of dead assets — 2026-12-12

**Was:** Even after deleting legacy museum components from `/`, the repository
still carried `docs/museum/`, `docs/superpowers/`, `museum-art-direction`
skills, `.claude/RESUME.md`, `colors.archive` / `font-condensed` / `font-display`
in `tailwind.config.js`, museum OG card colors, `/?mode=creative` links in
`AdminDashboard.tsx`, retired exports in `lib/portfolio-content.ts`, dead helper
modules (`lib/museum-*.ts`, `lib/portfolio.ts`, `lib/archive-filters.ts`,
`Scene3D.tsx`, `mdx.css`), and ~22 MB of unreferenced museum images/fonts.

**Why it changed:** Owner confirmed the Colosseum / art-gallery museum concept
is permanently retired and asked for every doc, skill, OG image, config, and
artifact to reflect the real Monochrome Apple Minimalist + Liquid-Glass Bento
portfolio.

**Now:**
- Replaced `docs/museum/` and `docs/superpowers/` with concise `docs/portfolio/`
  (`README.md`, `DESIGN_SYSTEM.md`, `HANDOFF.md`, `DECISIONS.md`) and replaced
  `museum-art-direction` with `portfolio-art-direction` (`.agents/` + `.claude/`).
- Rebuilt `app/opengraph-image.tsx` as a standalone Monochrome Apple Keynote OG
  card (`#000000`, subtle studio halo, crisp white `GF.` mark) with zero
  `tailwind.config` dependency; pruned `colors.archive`, unused museum fonts, and
  dead plugins from `tailwind.config.js`.
- Removed dead museum code/tests/assets while preserving protected owner WIP
  (`BeyondTheCode.tsx`, `pnpm-workspace.yaml`, its UI/icon dependencies) and
  `Gung3DBustCanvas` error fallback images (`gung-3d-light.jpg`, `gung-3d-dark.jpg`),
  and added `lib/portfolio-content.test.ts` to verify live spotlight assets and
  experience data.

---

## Motion, Opening & Skeletons

### Zero-CLS route & media skeleton system across active routes — 2026-12-12

**Was:** Route transitions (`/`, `/projects`, `/projects/[slug]`, `/contact`)
and deferred dynamic chunks/media had no dedicated App Router `loading.tsx`
boundaries or geometry-matched skeleton primitives, risking layout shifts on
slower connections.

**Now:** Added shared monochrome Light/Night skeletons
(`components/portfolio/PortfolioSkeleton.tsx`) wired into `app/**/loading.tsx`
boundaries and deferred media surfaces, preserving exact card aspect ratios,
container widths, and `prefers-reduced-motion` safety for zero Cumulative Layout
Shift.

### 3-Act Keynote opening curtain synced to 3D bust readiness with zero dark-mode flash — 2026-12-07

**Was:** `/` loaded cold directly into an uncoordinated radial scatter of Bento
cards, while `public/models/gung.glb` popped in late and Night Mode briefly
flashed `#F0F0F0` before React hydrated `localStorage`.

**Why it changed:** Owner wanted a signature Keynote-grade opening that stays
strictly minimal within the Monochrome Apple / Liquid-Glass language and never
blocks repeat navigation.

**Now:**
- `OpeningSequence.tsx` renders a full-viewport `#F0F0F0` / `#000000` curtain
  showing only the geometric `GF.` monogram (`G` → `F` → spring `.`), split-mask
  `Gung Febrian`, and a `1.5px` hairline sweep (zero subtitle or location footer)
  while `Gung3DBust` streams `gung.glb` underneath (`onReady` syncs lift between
  `1160ms` and `1660ms`).
- Act 2 sweeps the sheet upward (`780ms`, `cubic-bezier(0.76, 0, 0.24, 1)`, bottom
  corners softening to `44px`) while firing `onRevealStart()` immediately so Act
  3 Hero & Bento cascade overlaps with zero dead pause; unmounts on completion.
- A 1-line inline pre-paint `<script>` in `app/layout.tsx` `<head>` (with
  `suppressHydrationWarning` on `<html>`) + `themeHydrated` guard in
  `SimplePortfolio.tsx` holds `html.dark` from Frame 0 (`darkDrops: 0`).
- Bypasses automatically on in-tab SPA return, `?project=<slug>` deep links, and
  `prefers-reduced-motion: reduce`; supports instant click/tap/`Escape`/`Space`/`Enter`
  skip and `?intro=1` replay.

---

## Liquid-Glass & Safari WebKit

### Preserve exact Liquid-Glass `conic-gradient` texture; fix iOS Safari WebKit mask-layer triggers surgically — 2026-12-06

**Was:** On real iOS Safari (`gungfebrian.site`), `.glass-pill-surface::after`
intermittently dropped its `mask-composite: xor/exclude` mask tile on
non-`<button>` pills (`<a>`, `<span>`, `<div>`), leaking the `conic-gradient`
into the pill interior. An earlier attempt replaced the `conic-gradient` rim
altogether and was immediately reverted at owner's request (*"aku suka glassnya,
fix edge case bukan ganti glassnya"*).

**Now (zero visual/texture change to `components/portfolio/dousan-glass.css`):**
- Removed `transform: translateZ(0)` on `.glass-pill-shadow::after` and
  `.glass-pill-surface::after` so WebKit does not promote each masked
  pseudo-element into a Metal CALayer that drops `mask-composite: exclude` tiles.
- Added explicit `mask-repeat: no-repeat` / `-webkit-mask-repeat: no-repeat`.
- Guarded `:hover` rules (`backdrop-filter: blur(0.01em)` & `--glass-angle-1`)
  behind `@media (hover: hover) and (pointer: fine)` so touch taps on iOS never
  trigger stuck hover transitions that invalidate masks.
- Collapsed `BottomViewportBlur` (`BentoWidgets.tsx`) from 5 stacked fixed
  `backdrop-filter` layers to **1** masked blur layer to free iOS Safari's GPU
  tile pool.

---

## 3D Clay Bust, Hardware Frames & Video

### Zero preloaded 3D raster photos, solid non-bleeding AdaPenyu rack-focus, and seamless borderless opened views — 2026-12-05

**Was:** `Gung3DBust.tsx` preloaded `gung-3d-light.jpg` and `gung-3d-dark.jpg`
before WebGL mounted; `AdaPenyuBentoStage.tsx` dimmed the inactive device with
parent CSS `opacity` while keeping the iPhone fixed at `z-20`, causing ghost
bleed-through over the MacBook on narrow screens; opened views wrapped hardware
in double-bordered gray boxes with flat tab pills.

**Now:**
- Removed both preloaded raster `<img>` tags from `Gung3DBust.tsx` (verified
  zero preloaded 3D rasters via Performance API), rendering a lightweight studio
  shimmer while `gung.glb` loads. Raster images remain solely inside WebGL
  error/context-lost fallbacks in `Gung3DBustCanvas.tsx`.
- Kept both devices in `AdaPenyuBentoStage.tsx` solid (`opacity: 1`), swapped
  dynamic stacking (`z-20` active / `z-10` inactive), and applied internal
  `#0E0F12` matte dim veils for clean depth separation with zero see-through.
- Stripped nested border boxes from `ProjectSheet.tsx` and
  `app/projects/[slug]/wrapper.tsx`, floating enlarged hardware on pure
  `#FFFFFF` / `#0A0A0A` (`max-w-[980px]`) with Liquid-Glass `<GlassPill>` tabs.

### Zero-zoom `1.0x` reels, asymmetric `4×2 + 8/8` Bento geometry, zero colored dots, and Dousanmiao open animations — 2026-12-05

**Was:** Dodoro and WordCatch reels applied camera zoom ramps inside dark
`#0E0F12` boxes in an equal 4+4+4 row; WordCatch led with a `60 FPS` badge;
`Experience.` rendered a vertical scroll rail with black dots; and green/orange
status dots appeared on badges.

**Why it changed:** Owner review rejected zoom ramps, dark inner border boxes on
light cards, cramped portrait framing, timeline dots, and colored status dots.

**Now:**
- Re-encoded `dodoro-ios-reel.mp4` (`1.74 MiB`) and `wordcatch-reel.mp4`
  (`1.92 MiB`) at constant **`1.0x` native full-screen framing** (`?v=2`, zero
  zoom/pan, spotless status bars `max_red_px = 0`).
- Removed dark `#0E0F12` inner boxes around Dodoro and WordCatch across the
  Bento, `ProjectSheet`, and `/projects/[slug]`.
- Re-laid Rows 3 & 4 into tall portrait left (`lg:col-span-4 lg:row-span-2`
  Dodoro) + wide landscape stack right (`lg:col-span-8` WordCatch over
  `lg:col-span-8` Botcil).
- Positioned WordCatch around **`Apple Vision · ML`** on-device hand tracking.
- Removed vertical timeline rail & black dots from `Experience.` and stripped
  all green/orange status dots across the public site.
- Added Dousanmiao-style dimmed backdrop, rounded-to-full-bleed sheet glide,
  sliding Sun/Moon `GlassPill` switch, and `<AnimatePresence mode="wait">`
  cross-project swaps to `ProjectSheet` and `/projects/[slug]`.

### Official open-source Apple hardware bezels + Safari `<video>` blur fix — 2026-12-05

**Was:** Device frames were hand-rolled CSS borders, and `AdaPenyuBentoStage`
applied CSS `filter: blur(1.4px)` on `<video>` wrappers, causing Safari WebKit
to wash out the `#0E0F12` card background to mid-grey.

**Now:**
- All iPhone, MacBook Pro, and iPad mockups use official open-source Apple
  Design Resources transparent WebP bezels (`public/showcase-assets/device-frames/`,
  pixel-measured in `AppleDeviceFrames.tsx`, `screen-behind-bezel` layering).
- All looping videos run through `<ViewportVideo>` (offscreen `IntersectionObserver`
  + hidden-tab `visibilitychange` pausing + reduced-motion poster).
- Zero CSS `filter: blur(...)` or `blur-3xl` GPU fog on live `<video>` stages.

### Real 360° clay `.glb` bust, static-slot neighbor repulsion, and clickable Experience — 2026-12-04

**Was:** An interim 2.5D shader plane felt flat, attaching hover handlers to
moving `motion.div` Bento cards caused edge oscillation, and `SIMPLE_EXPERIENCE`
rows were static and misordered.

**Now:**
- Rigged `public/models/gung.glb` renders inside Three.js / R3F with cursor
  parallax, 360° drag rotation, click bounce, and `0 KB` procedural lighting.
- `<BentoPhysicsItem>` separates a non-moving hit-zone slot from an animated
  inner card so hover repulsion (`Math.min(5000 / dist, 30)`, `spring(300, 25)`)
  never jitters.
- `SIMPLE_EXPERIENCE` is reverse-chronological (`2026` Apple Academy → `2025`
  MIOT Lab → `2024` AIESEC → `2023` ITS Computer Engineering) with clickable
  accordion drawers and in-page `ProjectSheet` shortcuts.

### Wide-screen Bento scaling, retired homepage `More projects` shelf, `Gung` bust badge, and full report-backed case studies — 2026-12-26

**Was:** Containers capped at `max-w-[1440px]` left wide margins on 1080p/27"/4K
monitors, a 3-card `More projects` shelf sat between Dodoro/Botcil and
`Experience.`, the 3D bust card carried a `3D · Drag` badge, `ProjectSheet`
stripped Markdown images & didn't show tech-stack badges, and flagship MDX docs
contained only short summaries.

**Now:**
- Expanded containers progressively above `1440px` (`2xl:max-w-[1680px]`,
  `min-[1920px]:max-w-[1880px]`, `min-[2400px]:max-w-[2160px]`; case studies
  `max-w-[980px] 2xl:max-w-[1160px]` with `70ch` prose measure; `/projects` 4
  columns at `1920px+`) and scaled hero type & hardware stages at `2xl`/`1920px+`
  while keeping MacBook Pro `1440px` pixel-identical.
- Archived the `More projects` section to git branch `draft/more-projects-home`
  and `docs/portfolio/drafts/more-projects-section.md`, replacing it on `/` with
  a centered `Show all projects (17) ↗` Liquid-Glass pill directly below Dodoro
  and Botcil (redirecting `#mobile-projects` to the flagship AdaPenyu Bento row).
- Simplified the 3D bust top-right pill from `3D · Drag` to `Gung`, and updated
  the homepage press card dynamically to all 4 verified outlets (adding CNBC
  Indonesia).
- Built `TechStackBadges.tsx`, upgraded `lib/project-markdown.ts` to render
  Markdown figures, 2-up/3-up galleries, tables, and blockquotes identically in
  `ProjectSheet` and `/projects/[slug]`, curated 29 EXIF-normalized WebP/PNG
  assets from Gung's internship report, logbook, and Downloads folders, and
  authored deep, honest case studies for `ada-penyu`, `botcil-buddy`,
  `word-catch`, `virtual-button`, `dodoro`, and `on-device-spam-check`.

### Real Botcil hardware-in-motion reels (SDR BT.709) on Bento, `ProjectSheet`, and `/projects/botcil-buddy` — 2026-12-27

**Was:** Botcil's homepage card showed a static robot PNG cutout with CSS-animated
eyes, and its opened `ProjectSheet` / `/projects/botcil-buddy` showcase only
cycled static dashboard and workbench photos even though real 4K footage existed
of Botcil responding to voice commands, animating OLED eyes, and driving forward
on its N20 gear-motor wheels.

**Now:**
- Tone-mapped source iPhone Dolby Vision HLG clips via Apple's native
  `avconvert` (`Preset1920x1080`) into true SDR BT.709 and encoded 3 muted
  `+faststart` H.264 reels + poster frames in `public/showcase-assets/02-botcil/`:
  - `botcil-robot-reel.mp4` (`2.0 MB`, `14.37s`, `608×1080`): capacitive tap →
    `"Listening"` → `"Thinking..."` → `"Speaking"` (`^ ^`) → live transcript →
    forward wheel drive → July 10 showcase booth → 4K macro OLED blink.
  - `botcil-booth-clip.mp4` (`578 KB`, `8.5s`, `648×864`): steady showcase desk
    with blinking Botcil + crouching/standing quadruped companion.
  - `botcil-bench-motion.mp4` (`810 KB`, `5.5s`, `608×1080`): workbench N20
    drivetrain pivoting + OLED eye tracking.
- Upgraded `BotcilBentoStage.tsx` to pair `BocilDashboard` with a floating 9:16
  `<ViewportVideo>` hardware card (`preload="none"` until scrolled into view,
  `paused={activeSlug !== null}`), unifying all four flagship Bento cards with
  real, offscreen-pausing motion.
- Made **`Live Robot`** the default tab in both `ProjectSheet.tsx` and
  `app/projects/[slug]/wrapper.tsx` with manual clip-switcher pills (`Voice &
  Drive`, `Showcase Booth`, `Bench Pivot`) and no auto-cut timer mid-video.

---

## Durable Platform & Tooling Rules

- **Tailwind 3.3 opacity modifiers:** Default scale only includes multiples of 5
  (`0, 5, 10, …, 100`). Off-grid values like `/8` or `/88` silently generate no
  CSS — always use multiples of 5 or explicit arbitrary notation (`/[0.08]`,
  `/[0.88]`).
- **Negative z-index requires `isolate`:** Any child using `-z-10` needs
  `isolate` on its intended parent so it never escapes behind page backdrops.
- **Stable accession IDs:** `buildAccessionMap()` in `lib/archive.ts` sorts
  oldest-first across the full published collection so search/filtering or adding
  new projects never renumbers existing records.
- **Next.js `.next` contention & port `3000` safety:** `next build` and
  `next dev` share `.next`. Always inspect port `3000` (`lsof -i :3000`) before
  killing a dev server, and run `rm -rf .next` when recovering a broken dev
  instance after a production build.
