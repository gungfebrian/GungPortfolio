# Handoff — Current State

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* Decision history belongs in
[`DECISIONS.md`](DECISIONS.md); visual rules live in
[`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

Last updated: 2026-12-18.

---

## Branches & Deployment State

- **`main`** — live production portfolio at `gungfebrian.site` (deployed via
  Vercel using `vercel.json` with `npm ci --legacy-peer-deps`).
- **`a-stage`** — active asymmetric 12-column Bento development branch.
- **`b-stage`** — standalone archived comparison branch (`d6e364c`).
- **`fallback`** — pre-redesign rollback snapshot (`0bff106`).

---

## Live Architecture

### Routes

- **`/` (`app/page.tsx` → `SimplePortfolio.tsx`):**
  - **3-Act Keynote Opening Curtain (`OpeningSequence.tsx`):** Full-viewport
    monochrome curtain (`#F0F0F0` / `#000000`) synced to `Gung3DBust` `onReady`
    (`1160ms` min dwell, `1660ms` ceiling), sweeping cleanly upward into the
    coordinated Hero & Bento cascade. Zero Night Mode flash via the pre-paint
    `<head>` script in `app/layout.tsx` + `themeHydrated` guard.
  - **Asymmetric 12-Column Bento:**
    - Row 1 (`7+5`): Borderless F-pattern Hero + rigged Three.js Clay Bust
      (`public/models/gung.glb`, zero preloaded raster fallback photos).
    - Row 2 (`8+4`): **AdaPenyu** (`AdaPenyuBentoStage.tsx`, `#0E0F12` solid
      `z-20`/`z-10` MacBook Pro 16 + iPhone 17 Pro rack-focus with internal dim
      veils) + **In the press** (3 national outlets).
    - Rows 3 & 4 (`4×2` + `8` / `8`): Tall portrait **Dodoro** (`1.0x` Silver
      iPhone 17 Pro reel), landscape **WordCatch** (`Apple Vision · ML`, `1.0x`
      Landscape iPhone 17 Pro reel), and **Botcil / Buddy** (`BotcilBentoStage.tsx`
      macOS dashboard + blinking OLED robot).
  - **Below Bento:** Filterable More Projects grid, clickable reverse-chronological
    `Experience.` accordion (zero dots/rails), and minimal footer.
  - **In-Page Case Studies (`ProjectSheet.tsx`):** Slide-up seamless white/obsidian
    drawer with `?project=<slug>` URL sync, keyboard navigation (`←`, `→`, `Esc`),
    Liquid-Glass `<GlassPill>` view switchers, and `More ↗` handoff to full MDX.
- **`/projects` (`SimpleProjectsPage.tsx`):** Full searchable & discipline-filterable
  index of all published MDX projects.
- **`/projects/[slug]` (`app/projects/[slug]/page.tsx` + `wrapper.tsx`):** Static
  SSG MDX documentation pages on pure `#FFFFFF` / `#0A0A0A` surfaces (`doc-mdx.css`)
  with optional deduplicated Upstash Redis view counts (`/api/incr`).
- **`/contact` (`app/contact/page.tsx`):** Direct email copy/launch and social
  profiles matching the Light/Night Liquid-Glass design system.
- **`/admin` (`AdminDashboard.tsx`):** Local MDX project studio (`Portfolio ↗`
  quick link, image upload, publish toggle, live preview).
- **OpenGraph Card (`app/opengraph-image.tsx`), Sitemap (`app/sitemap.ts`), Manifest (`app/manifest.ts`) & 404 (`app/not-found.tsx`):**
  Monochrome Apple Keynote OG card (`#000000`, subtle studio halo, crisp white
  `GF.` mark, `"Gung Febrian"`, `"iOS apps & vision systems."`,
  `"gungfebrian.site"`), prioritized `sitemap.xml` with `lastModified` /
  `changeFrequency`, standalone Web App Manifest + Light/Dark `viewport`
  `themeColor` in `app/layout.tsx`, and a branded Liquid-Glass 404 page.

### Performance, Media & Zero-CLS Skeletons

- **Bundle, Font, CSS & Caching Gains (`next.config.mjs`, `app/layout.tsx`, `app/globals.css`):**
  - Stripped ~2,100 lines (`~45 KB` raw) of retired museum CSS from `app/globals.css` (built CSS across all routes: `17.57 KB` gz, `0` museum selectors).
  - Removed unused `Inter` and `IBM_Plex_Mono` font preloads from root layout; `/` now preloads exactly 1 `Plus_Jakarta_Sans` `.woff2` (`27.5 KB`).
  - Dynamic-imported `ProjectSheet` (`ssr: false` with `ProjectSheetSkeleton`) on `/` and `/projects`, and removed `framer-motion` from `/contact`: First Load JS dropped to **`/` `173 kB`**, **`/projects` `157 kB`**, **`/contact` `111 kB`** (`-34 kB`).
  - Added `images.formats: ["image/avif", "image/webp"]`, `optimizePackageImports: ["framer-motion", "@react-three/drei"]`, and `Cache-Control: public, max-age=31536000, immutable` on `/models/*` and `/showcase-assets/*`.
- **3D WebGL & Media Runtime Efficiency (`Gung3DBustCanvas.tsx`, `AppleDeviceFrames.tsx`, `AdaPenyuBentoStage.tsx`, `BotcilBentoStage.tsx`, `MobileGlassDock.tsx`):**
  - Fixed `Gung3DBustCanvas` Suspense fallback (`fallback={null}` instead of `shaderStage`), stopping `961 KB` of unused raster JPEGs from downloading on normal loads and ensuring `onReady()` waits for `gung.glb`.
  - Paused WebGL `frameloop` and background videos whenever offscreen, tab-hidden, or covered by `ProjectSheet`; cached bust bounding rect instead of calling `getBoundingClientRect()` on every `pointermove`; capped mobile DPR to `[1, 1.5]` and removed dead `SkeletonUtils` / shadow flags.
  - Fixed `<ViewportVideo>` eager-download bug (`isInView` initialized `false`, dropped HTML `autoPlay`, `preload="none"` until entering viewport), deferred AdaPenyu MacBook video, gated Botcil inactive slides & infinite blinks on `IntersectionObserver` + `visibilitychange`, and gated `MobileGlassDock` scroll listener to `< 1024px`.
  - Cold-load network transfer on `/` dropped from **`15.60 MB` → `4.63 MB` (`-70.3%`)**.
- **Liquid-Glass Safari WebKit Stability (`dousan-glass.css` + `BentoWidgets.tsx`):**
  Preserves exact 4-layer `conic-gradient` specular texture while keeping
  `transform: translateZ(0)` off masked pseudo-elements, explicit
  `mask-repeat: no-repeat`, hover media guards, and a 1-layer `BottomViewportBlur`.
- **Zero-CLS Skeletons (`PortfolioSkeleton.tsx`, `app/**/loading.tsx`):**
  Geometry-matched route skeletons (`/`, `/projects`, `/projects/[slug]`, `/contact`), unified single-path `BustStageSkeleton` (zero chin/collar alpha overlap seams), tone-aware `DeviceScreenSkeleton` (`data-skeleton-tone="dark"` suppresses light-mode shimmer glare on AdaPenyu's always-dark card), `MediaWellSkeleton`, and `ProjectSheetSkeleton`. Fixed `app/projects/layout.tsx` (`bg-[#F0F0F0] dark:bg-black`) and added `themeHydrated` guards across all sub-routes (`darkDrops: 0`).

### Museum Retirement & Cleanup (2026-12-12)

- Retired `docs/museum/`, `docs/superpowers/`, `.agents/skills/museum-art-direction/`,
  `.claude/skills/museum-art-direction/`, and `.claude/RESUME.md`; replaced with
  `docs/portfolio/` and `portfolio-art-direction` skills.
- Removed dead museum utilities, CSS, tests, and ~22 MB of unreferenced museum
  assets (`public/images/Background/`, `Frame/`, `artifacts/`, `placeholders/`,
  `public/fonts/CalSans-SemiBold.ttf`, `components/portfolio/Screenshot/`,
  `lib/museum-*.ts`, `lib/portfolio.ts`, `lib/archive-filters.ts`,
  `components/3d/Scene3D.tsx`, `app/projects/[slug]/mdx.css`).
- Cleaned `tailwind.config.js` (dropped `colors.archive`, museum fonts, and dead
  plugins), pruned museum exports from `lib/portfolio-content.ts`, removed dead
  `/?mode=creative` buttons from `AdminDashboard.tsx`, and added
  `lib/portfolio-content.test.ts` validating active spotlight assets and
  experience data.
- Preserved protected owner WIP files (`components/sections/BeyondTheCode.tsx`,
  `pnpm-workspace.yaml`), their imported UI/icon helpers, and `Gung3DBustCanvas`
  WebGL error fallback images (`gung-3d-light.jpg`, `gung-3d-dark.jpg`).

---

## Verification — Latest Run

```bash
npm test                                    # 32/32 pass
npx tsc --noEmit                            # clean (0 errors)
npm run build                               # clean, 18 Contentlayer docs, 32/32 routes (/ 173 kB, /projects 157 kB, /contact 111 kB)
./node_modules/.bin/rome check ...          # clean (0 errors on modified files)
```

Headless Chrome CDP production QA (`next start -p 3019`, cache disabled):
- Cold-load `/` transfer: **`4.63 MB`** (`-70.3%` vs `15.60 MB`), `0` 4xx/5xx, `0` console errors, **`0` CLS**, `0` unused bust fallback JPEGs, `0` eager below-fold MP4s, `immutable` cache headers verified.
- All 4 routes (`/`, `/projects`, `/projects/ada-penyu`, `/contact`) verified with `darkDrops: 0`, zero `#07111A` museum flashes, `web-desktop.png` `200 OK` inside `ProjectSheet`, and `/opengraph-image` `1200×630` visually verified.
- Live stalled-network skeleton captures visually verified for `BustStageSkeleton` (Desktop Light/Dark & Mobile), AdaPenyu dark-tone `DeviceScreenSkeleton`, Dodoro & WordCatch iPhone skeletons, and Botcil loading state.

---

## Still Open (Optional Future Work)

1. **Real archive photography:** Add verified screenshots/photos for older
   hardware/archive projects currently rendered with clean single-letter
   monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`,
   `Hydra`, etc.).
2. **Remote `/admin` persistence:** Optionally back `/api/admin/*` with GitHub
   API commits or object storage if remote production editing is ever desired.
