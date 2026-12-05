# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-12-05.

## Branches & Live State (`main` = `a-stage`)

Four remote branches exist on `origin`:
- **`main`** (fast-forwarded from `a-stage`): live production portfolio (`gungfebrian.site`, deployed via Vercel with `vercel.json` `npm ci --legacy-peer-deps`).
- **`a-stage`**: active asymmetric 12-column Bento branch.
- **`b-stage`**: standalone artifact branch preserving the 80/20 Senbuzy Stage → 3-column Bento composition (`d6e364c`).
- **`fallback`**: pre-session rollback snapshot (`0bff106`).

### What is shipped on `/` & supporting routes

- **Performance & Full Legacy Museum Cleanup:**
  - Deleted 25 unused legacy museum components (`components/portfolio/*` and `components/sections/*`, keeping `components/sections/BeyondTheCode.tsx` and `pnpm-workspace.yaml` completely untouched).
  - Removed all GSAP / `ScrollSmoother` / `MuseumChrome` / `PortfolioHome` imports from active routes and trimmed unused `CalSans` & `Barlow_Condensed` font loaders from `app/layout.tsx`.
  - `/` First Load JS dropped from **`242 kB` → `178 kB`** (`-64 kB` gzipped).
  - Migrated `/projects/[slug]` (`app/projects/[slug]/wrapper.tsx` + `doc-mdx.css`) and `/contact` (`app/contact/page.tsx`) to our fast Light/Night Apple-minimalist design system (`gung-theme` `localStorage` persistence).
- **Zero-Zoom Official Apple Hardware Mockups (`public/showcase-assets/` + `AppleDeviceFrames.tsx`):**
  - 100% official open-source Apple Design Resources transparent WebP bezels (`jamesjingyi/mockup-device-frames`, `12.7–15.4 KB` each): iPhone 17 Pro Silver (portrait + landscape), iPhone 16 Pro Black Titanium, MacBook Pro 16 Silver, and iPad Pro 11 M4/M5 Space Black.
  - Shared `<ViewportVideo>` pauses videos automatically offscreen (`IntersectionObserver`) and on hidden tabs (`visibilitychange`).
  - `dodoro-ios-reel.mp4` (`1.74 MiB`, `10.0s`) and `wordcatch-reel.mp4` (`1.92 MiB`, `10.0s`) re-encoded at locked **`1.0x` native full-screen framing** (zero camera zoom/pan, spotless Dynamic Island with `max_red_px = 0`, `max_green_px = 0`, smooth 11-frame cross-dissolves, `?v=2` cache-bust).
- **Asymmetric Portrait + Landscape Flagship Bento Grid (`SimplePortfolio.tsx`):**
  - **Row 1 (`7+5`):** Borderless F-pattern Hero (`Portfolio in progress · refreshing project visuals` uses a clean monochrome `<Wrench />` icon, zero colored status dots) + rigged Hunyuan3D-2.1 clay 3D bust (`public/models/gung.glb`).
  - **Row 2 (`8+4`):**
    - **AdaPenyu (`AdaPenyuBentoStage.tsx`):** Safari-safe crisp `#0E0F12` dark card (`Nikoi trial · 233 tests` clean text glass pill, zero green dot) with dual-device rack-focus (dimmed left MacBook Pro 16 + sharp iPhone 17 Pro, swapping to sharp center MacBook Pro 16 + dimmed right iPhone 17 Pro).
    - **In the press:** 3 national outlets (`detikINET`, `kumparanTEKNO`, `SuaraGarut.ID`).
  - **Row 3 & 4 (`4×2` tall portrait left + `8` / `8` wide landscape stack right — ZERO black border boxes):**
    - **Dodoro (`lg:col-span-4 lg:row-span-2`):** Tall vertical Bento card displaying the full portrait Silver iPhone 17 Pro directly on the clean card canvas (no dark inner box), playing zero-zoom `dodoro-ios-reel.mp4?v=2`.
    - **WordCatch (`lg:col-span-8`):** Wide horizontal Bento card displaying the landscape Silver iPhone 17 Pro directly on the clean card canvas (no dark inner box), playing zero-zoom `wordcatch-reel.mp4?v=2`, real orange-paw `wordcatch-real-icon.png`, and **`Apple Vision · ML`** badge (`On-device ML hand-tracking game.`).
    - **Botcil / Buddy (`lg:col-span-8`):** Wide dot-grid `BocilDashboard` + blinking cyan OLED cutout (physical workbench hardware photography shown when opened in `ProjectSheet` / `/projects/botcil-buddy`).
  - **Experience (`SimplePortfolio.tsx`):** Clean border-divided rows without vertical timeline rail or black dots.
- **Dousanmiao-Inspired Entrance & Open Animations (`ProjectSheet.tsx` & `/projects/[slug]/wrapper.tsx`):**
  - Opening any project dims the backdrop (`bg-black/25 backdrop-blur-[2px]`), gently recedes the Bento grid, glides the sheet up (`borderRadius: 32 → 0`), floats in top-left `01 / 17` + `More ↗` and Dousanmiao's top-right sliding Sun/Moon `GlassPill` switch + `×` close button, aligns the title + horizontal status pill, and staggers the clean studio showcase (`y: 30, scale: 0.98 → y: 0, scale: 1`).
  - Matching staggered Keynote entrance on `/projects/[slug]` route load and smooth `<AnimatePresence mode="wait">` transitions on prev/next project navigation.

---

## Verification — latest run

```bash
./node_modules/.bin/rome check --apply ...  # clean
npx tsc --noEmit                            # clean (0 errors)
npm test                                    # 55/55 pass
npm run build                               # clean, 18 Contentlayer docs, 32/32 routes, / = 178 kB First Load JS
```

Headless Chrome CDP visual QA verified on production server (`next start -p 3011`):
- Desktop `1440×900` & Mobile `390×844` verified across `/`, `?project=word-catch`, `?project=dodoro`, `/projects/word-catch`, and `/projects` (`0` JS/console errors, `0` broken images, `0px` horizontal overflow).
- Visually verified all 8 screenshots: tall vertical Dodoro card, wide `Apple Vision · ML` WordCatch card, wide Botcil card, zero black inner borders, zero green/orange status dots, clean dotless `Experience.` rows, and Dousanmiao sheet chrome.

Local dev server restarted cleanly on `http://localhost:3000`.

---

## Still open

1. **Optional future photography:** Drop in real photos for archive projects currently represented by clean single-letter monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`, `Hydra`, etc.) when available.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
