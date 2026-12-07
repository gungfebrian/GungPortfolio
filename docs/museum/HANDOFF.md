# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-12-07.

## Branches & Live State (`main` = `a-stage`)

Four remote branches exist on `origin`:
- **`main`** (fast-forwarded from `a-stage`): live production portfolio (`gungfebrian.site`, deployed via Vercel with `vercel.json` `npm ci --legacy-peer-deps`).
- **`a-stage`**: active asymmetric 12-column Bento branch.
- **`b-stage`**: standalone artifact branch preserving the 80/20 Senbuzy Stage → 3-column Bento composition (`d6e364c`).
- **`fallback`**: pre-session rollback snapshot (`0bff106`).

### What is shipped on `/` & supporting routes

- **3-Act Architectural Keynote Opening Sequence (`OpeningSequence.tsx` + `SimplePortfolio.tsx` + `Gung3DBust.tsx` + `app/layout.tsx`):**
  - **Act 1 — Signature Arrival (`0 → 1.16s` min dwell, `1.66s` hard ceiling):** Full-viewport monochrome studio curtain (`#F0F0F0` Light / `#000000` Dark) animates the geometric `GF.` monogram (`G` rises → `F` follows → square period `.` pops with spring), split-mask `Gung Febrian` & `iOS · Vision · Robotics`, a `1.5px` architectural hairline sweep, and `Bali, Indonesia · 2026` at the bottom while Three.js streams `public/models/gung.glb` underneath (`Gung3DBust` `onReady` sync) so the 3D bust is already live on frame 1 of reveal.
  - **Act 2 — Unified Curved Curtain Sweep (`0.78s`, `cubic-bezier(0.76, 0, 0.24, 1)`):** The sheet sweeps smoothly off the top (`y: 0% → -112%`, bottom corners softening `0px → 44px`, hairline bottom edge + subtle diffused shadow) while the centerpiece stays crisp and rides upward with `-44px` parallax, firing `onRevealStart()` immediately so Act 3 overlaps with zero dead pause; completely unmounts on completion.
  - **Act 3 — Coordinated Hero & Bento Cascade (`SimplePortfolio.tsx`):** Top glass strip glides in (`0.26s`), 3-line Hero `<h1>` rises line-by-line out of overflow masks (`0.22 / 0.30 / 0.38s`, switching to `overflow-visible` once `entranceDone` unlocks so hover bounce never clips), `KineticIosAppsWord` triggers its pastel shimmer `420ms` into reveal, bottom credential/CTA strip rises (`0.46s`), and Bento cards glide up in a unified vertical cascade (`bust-3d` `0.20s` → `botcil` `0.52s`) before unlocking desktop hover neighbor-repulsion springs cleanly at `1120ms`.
  - **Zero-Flash Night Mode & Smart Bypasses:** A 1-line inline theme script in `app/layout.tsx` (`<head>`, with `suppressHydrationWarning` on `<html>`) applies `html.dark` before first paint, and `SimplePortfolio` gates its `html.dark` sync `useEffect` on `themeHydrated` so Dark Mode has `0` theme drops from Frame 0 through settle. Plays on every fresh load/refresh, skips on in-tab SPA return from `/projects` (`hasPlayedOpeningInTab`), bypasses immediately on `?project=<slug>` deep links and `prefers-reduced-motion: reduce`, supports instant click/tap/`Escape`/`Space`/`Enter` skip, and replays on demand via `?intro=1`.
- **Liquid-Glass Texture & Safari WebKit Mask Stability (`dousan-glass.css` + `BentoWidgets.tsx`):**
  - Preserves 100% of the original `conic-gradient` Liquid-Glass visual texture while surgically removing `transform: translateZ(0)` on masked pseudo-elements, setting `mask-repeat: no-repeat`, guarding `:hover` behind `@media (hover: hover) and (pointer: fine)`, and collapsing `BottomViewportBlur` to 1 masked blur layer.
- **Zero-Zoom Official Apple Hardware Mockups (`public/showcase-assets/` + `AppleDeviceFrames.tsx`):**
  - 100% official open-source Apple Design Resources transparent WebP bezels (`iPhone 17 Pro Silver`, `iPhone 16 Pro Black Titanium`, `MacBook Pro 16 Silver`, `iPad Pro 11 M4/M5 Space Black`).
  - Shared `<ViewportVideo>` pauses offscreen (`IntersectionObserver`) and on hidden tabs (`visibilitychange`).
  - `dodoro-ios-reel.mp4` (`1.74 MiB`) and `wordcatch-reel.mp4` (`1.92 MiB`) at constant **`1.0x` native full-screen framing** (`?v=2`, zero camera zoom/pan, zero dark inner boxes).
- **Asymmetric Portrait + Landscape Flagship Bento Grid (`SimplePortfolio.tsx`):**
  - **Row 1 (`7+5`):** Borderless F-pattern Hero + rigged Hunyuan3D-2.1 clay 3D bust (`public/models/gung.glb`; zero preloaded raster fallback photos).
  - **Row 2 (`8+4`):** **AdaPenyu** (`AdaPenyuBentoStage.tsx`, crisp `#0E0F12` dark card, solid `opacity: 1` devices with `z-20`/`z-10` + internal `#0E0F12` dim veils) + **In the press** (3 national outlets).
  - **Row 3 & 4 (`4×2` tall portrait left + `8` / `8` wide landscape stack right):** **Dodoro** (`lg:col-span-4 lg:row-span-2`), **WordCatch** (`lg:col-span-8`, `Apple Vision · ML`), and **Botcil / Buddy** (`lg:col-span-8`).
  - **Experience & Seamless Opened Views:** Clean dotless `Experience.` rows, borderless grand-scale hardware in `ProjectSheet.tsx` and `/projects/[slug]/wrapper.tsx` with Liquid-Glass `<GlassPill>` tabs and Dousanmiao open/entrance animations.

---

## Verification — latest run

```bash
./node_modules/.bin/rome check app/layout.tsx components/portfolio/Gung3DBust.tsx components/portfolio/OpeningSequence.tsx components/portfolio/SimplePortfolio.tsx  # clean (0 errors)
npx tsc --noEmit                            # clean (0 errors)
npm test                                    # 55/55 pass
npm run build                               # clean, 18 Contentlayer docs, 32/32 routes, / = 180 kB First Load JS
```

Headless Chrome CDP visual & runtime QA verified on production server (`next start -p 3017`):
- **Desktop Light (`1440×900`):** Verified `curtain` hold → physical bottom-edge lift sweep → unmounted settled state (`curtainPresent: false`, `overflowStyle: ""`, `scrollOverflowX: 0`, `hasCanvas: true`, `0` console/hydration errors).
- **Desktop Dark (`1440×900`):** Verified obsidian `#000000` curtain from Frame 0 (`darkAtBoot: true`, **`darkDrops: 0`** across hydration/mount/reveal) with pure white `GF.` & typography, `0` errors.
- **Mobile Light (`390×844` @ 2x) & Mobile Dark:** Verified centered curtain framing, `MobileGlassDock` hidden during curtain and restored on reveal, `0px` horizontal overflow, `0` errors.
- **Deep-link bypass (`/?project=ada-penyu`):** Verified `ProjectSheet` opens immediately (`dialogOpen: true`, `curtainPresent: false`, `0` errors).
- **Click-to-skip:** Verified click during dwell immediately transitions `curtain` → `lifting` and unmounts cleanly (`0` errors).

---

## Still open

1. **Optional future photography:** Drop in real photos for archive projects currently represented by clean single-letter monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`, `Hydra`, etc.) when available.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
