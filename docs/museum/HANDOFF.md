# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-12-05.

## Branches & Live State (`main` = `a-stage`)

Four remote branches exist on `origin`:
- **`main`** (fast-forwarded from `a-stage`): live production portfolio (`gungfebrian.site`, deployed via Vercel with `vercel.json` `npm ci --legacy-peer-deps`).
- **`a-stage`**: active corporate/agency asymmetric 12-column Bento branch.
- **`b-stage`**: standalone artifact branch preserving the 80/20 Senbuzy Stage → 3-column Bento composition (`d6e364c`).
- **`fallback`**: pre-session rollback snapshot (`0bff106`).

### What is shipped on `/` & supporting routes

- **Performance & Full Legacy Museum Cleanup:**
  - Deleted 25 unused legacy museum components (`components/portfolio/*` and `components/sections/*`, keeping `components/sections/BeyondTheCode.tsx` and `pnpm-workspace.yaml` completely untouched).
  - Removed all GSAP / `ScrollSmoother` / `MuseumChrome` / `PortfolioHome` imports from the active app and trimmed unused `CalSans` & `Barlow_Condensed` font loaders from `app/layout.tsx`.
  - `/` First Load JS dropped from **`242 kB` → `182 kB`** (`-60 kB` gzipped; page chunk `-46%`, `34.1 kB` → `18.5 kB`).
  - Migrated `/projects/[slug]` (`app/projects/[slug]/wrapper.tsx` + `doc-mdx.css`) and `/contact` (`app/contact/page.tsx`) to our fast Light/Night Apple-minimalist design system (`gung-theme` `localStorage` persistence).
  - Added a Liquid-Glass **`More ↗`** `GlassPill` inside `ProjectSheet` linking directly to `/projects/[slug]` for full rich MDX documentation.
- **Official Open-Source Apple Hardware Mockups (`public/showcase-assets/device-frames/` + `AppleDeviceFrames.tsx`):**
  - 100% official open-source Apple Design Resources transparent WebP bezels (`jamesjingyi/mockup-device-frames`, pixel-measured in `frames-metadata.json`, `12.7–15.4 KB` each):
    - `iphone-pro-frame.webp` (iPhone 17 Pro Silver, `680×1400`)
    - `iphone-pro-landscape.webp` (iPhone 17 Pro Silver Landscape, `1400×680`, left Dynamic Island)
    - `iphone-pro-dark.webp` (iPhone 16 Pro Black Titanium, `678×1400`)
    - `macbook-pro-frame.webp` (MacBook Pro 16 Silver, `1600×978`)
    - `ipad-pro-landscape.webp` (iPad Pro 11 M4/M5 Space Black, `1600×1140`)
  - Shared `<ViewportVideo>` pauses videos automatically offscreen (`IntersectionObserver`) and on hidden tabs (`visibilitychange`).
- **Curated 3-Row Flagship Bento Grid (Removed `VirtualButton` & `Spam Check` study filler from homepage highlights):**
  - **Row 1 (`7+5`):** Borderless F-pattern Hero + rigged Hunyuan3D-2.1 clay 3D bust (`public/models/gung.glb`).
  - **Row 2 (`8+4`):**
    - **AdaPenyu (`AdaPenyuBentoStage.tsx`):** Safari-safe crisp `#0E0F12` dark card (removed CSS `filter: blur(...)` on `<video>` and `blur-3xl` GPU fog that caused WebKit washout) with dual-device rack-focus: dimmed MacBook Pro 16 on left (`opacity: 0.34`) + sharp iPhone 17 Pro foreground playing `adapenyu-ios-reel.mp4` (`11.0s`, zero red recording dot), smoothly swapping to sharp center MacBook Pro 16 (`adapenyu-mac-reel.mp4`, `10.5s`) + dimmed right iPhone 17 Pro.
    - **In the press:** 3 national outlets (`detikINET`, `kumparanTEKNO`, `SuaraGarut.ID`).
  - **Row 3 (`4+4+4` — Shipped Flagship Trio):**
    - **Botcil / Buddy (`BotcilBentoStage.tsx`):** Signature dot-grid `BocilDashboard` + blinking cyan OLED cutout (physical workbench hardware photography shown when opened in `ProjectSheet` / `/projects/botcil-buddy`).
    - **Dodoro:** Official Silver iPhone 17 Pro playing cinematic `dodoro-ios-reel.mp4` (`10.0s`, `2.05 MiB`, spotless Dynamic Island, spin wheel → Belanjo shop → countdown → Break Time wheel).
    - **WordCatch:** Official Landscape Silver iPhone 17 Pro playing cinematic `wordcatch-reel.mp4` (`10.0s`, `2.13 MiB`, spotless left Dynamic Island, live 60 FPS dual-player hand-tracking gameplay) + real orange-paw `wordcatch-real-icon.png`.
  - **More projects & `/projects`:** `VirtualButton`, `Spam Check`, and all 17 projects remain cleanly searchable on `/projects`, with single-letter initial monograms (`A`, `S`, `T`, `G`, `H`) for imageless projects.

---

## Verification — latest run

```bash
./node_modules/.bin/rome check --apply ...  # clean
npx tsc --noEmit                            # clean (0 errors)
npm test                                    # 55/55 pass
npm run build                               # clean, 18 Contentlayer docs, 32/32 routes, / = 182 kB First Load JS
```

Headless Chrome CDP QA verified on production server (`next start -p 3001`):
- `/` (`0` errors, `0` exceptions, `0` broken images, `0px` overflow; all 4 videos loaded at `readyState: 4`).
- `/projects/ada-penyu`, `/projects/word-catch`, `/contact` verified clean (`0` React hydration errors after moving MDX styles to `doc-mdx.css`, `0` console errors, `0px` overflow).

Local dev server restarted cleanly on `http://localhost:3000`.

---

## Still open

1. **Optional future photography:** Drop in real photos for archive projects currently represented by clean single-letter monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`, `Hydra`, etc.) when available.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
