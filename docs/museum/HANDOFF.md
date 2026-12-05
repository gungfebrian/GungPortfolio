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

- **Unified Curated Asset Repository (`public/showcase-assets/`):**
  - `01-adapenyu/` — web-optimized real screen-recording `.mp4` reels (`adapenyu-ios-reel.mp4` 1.52 MB, `adapenyu-mac-reel.mp4` 1.01 MB, `adapenyu-map-reel.mp4` 460 KB) + poster frames, photorealistic `mac-frame-shell.webp` (`1600×973`), and unframed fallback screens.
  - `02-botcil/` — real physical workbench photos, pixel `botcil-logo.png`, transparent 3D-printed `botcil-robot-cutout.png`, and live Xcode-captured `BocilDashboard` screens (`main`, `bocam`, `calendar`, `settings`).
  - `03-dodoro/`, `04-wordcatch/`, `05-other/` — Dodoro spin-wheel/poster/strip, WordCatch gameplay & real orange-paw `wordcatch-real-icon.png`, VirtualButton ESP32 wiring schematic & icon, LockIn & Spam Check assets.
- **AdaPenyu Real-Video One-at-a-Time Bento Stage (`AdaPenyuBentoStage.tsx`) + `ProjectSheet` Video Mockups:**
  - Clean neutral dark monochrome studio card (`bg-[#111214]`, zero ocean-blue gradient/waves, zero inner HUD capsules).
  - **One device at a time (iPhone first → MacBook Pro next), zero-blip handoff:** Both `<video>` elements stay permanently mounted & pre-decoded (`preload="auto"`) so handoffs never flicker or flash.
    1. **Act 1 — Titanium iPhone 16 Pro:** plays `adapenyu-ios-reel.mp4` (Kuta Beach map → underwater Identify camera → `94% Adelotte` match → dark-mode interactive glowing facial-scale Compare).
    2. **Act 2 — Photorealistic MacBook Pro (`mac-frame-shell.webp`):** smoothly glides in on `onEnded` and plays `adapenyu-mac-reel.mp4` (Overview chart scrubbing → Uber H3 Bali–Penida hex zoom → live side-by-side facial-scale verification).
  - Inside `ProjectSheet`, AdaPenyu uses a clean neutral studio container (`bg-[#F3F3F3] dark:bg-[#141414]`) with real looping video mockups for `macOS App` (`adapenyu-mac-reel.mp4`), `iOS Field App` (`adapenyu-ios-reel.mp4`), `Sighting Map` (`adapenyu-map-reel.mp4`), and clean browser view for `Website`, plus cleaned-up links (`Website`, `iOS App Store` with glossy `AppStoreGlossyMark`, `Request macOS App`).
- **Botcil / Buddy Animated Bento Stage (`BotcilBentoStage.tsx`) + Multi-Tab `ProjectSheet`:**
  - Built in Botcil's `#EAF9FF` / `#0D141E` dot-grid and `#78D8F8` cyan OLED design language, alternating between live `BocilDashboard` screens + floating 3D-printed `botcil-robot-cutout.png` with blinking cyan eyes and real desk-robot photography (`botcil-photo-1.jpg`).
- **Row 3 & Row 4 Bento Layout + Single-Letter Monogram Placeholders:**
  - **Row 3 (`4+4+4`):** **Botcil / Buddy**, **Dodoro** (`dodoro-ios-spin-wheel.jpg`), and **WordCatch** (`wordcatch-gameplay.png` cropped cleanly + real orange-paw `wordcatch-real-icon.png`).
  - **Row 4 (`6+6`):** **Spam Check** (`97.7%` offline Core ML SMS Guard UI) and **VirtualButton** (`virtualbutton-wiring.png` + `virtualbutton-icon.png`).
  - **Imageless projects everywhere (`More projects`, `/projects`, `ProjectSheet`):** Minimalist single-letter initial monograms (`A`, `S`, `T`, `G`, `H`, etc.) with zero `"Preview coming"` clutter.
- **Hero, 3D Bust, Experience Timeline & Full `/projects` Archive:**
  - Borderless F-pattern Hero (`GfMark` + Bali WITA clock, `Projects`/`Experience` links, Sun/Moon switch, kinetic H1, `From` + `Apple Academy` & `ITS Computer Eng.`, `Copy email` `gunkfebrian@gmail.com`, `adapenyu.com ↗`) paired with rigged Hunyuan3D-2.1 clay 3D bust (`public/models/gung.glb`).
  - Reverse-chronological clickable `Experience.` rows expand into `rounded-[28px]` Bento cards.
  - Persistent Light/Night `/projects` directory, `/?mode=creative`, `/projects/[slug]`, `/contact`, `/admin` remain intact.
- Protected files (`components/sections/BeyondTheCode.tsx`, `pnpm-workspace.yaml`) remain untouched.

---

## Verification — latest run

```bash
./node_modules/.bin/rome check --apply ...  # clean
npx tsc --noEmit                            # clean (0 errors)
npm test                                    # 55/55 pass
npm run build                               # clean, 18 Contentlayer docs, 32/32 routes
```

Headless Chrome CDP QA verified against production build (`next start -p 3001`):
- Both AdaPenyu `<video>` reels pre-decoded (`readyState: 4`), playing live (`paused: false`), and handing off seamlessly on `onEnded` (`iPhone → MacBook Pro`) with `0` console errors and `0` exceptions.
- Desktop `1440×920` & Mobile `390×844` verified with `0px` horizontal overflow and `0` broken images.
- Verified real orange-paw `wordcatch-real-icon.png` renders cleanly after busting Next.js image cache.

---

## Still open

1. **Optional future photography:** Drop in real photos for archive projects currently represented by clean single-letter monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`, `Hydra`, etc.) when available.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
3. **Phase 05 & Phase 06** remain gated in `ROADMAP.md`.
