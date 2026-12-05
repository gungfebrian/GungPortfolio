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

- **Official Open-Source Apple Hardware Mockups (`public/showcase-assets/device-frames/` + `AppleDeviceFrames.tsx`):**
  - Replaced every hand-rolled CSS device bezel across the portfolio with official open-source Apple Design Resources transparent PNG/WebP hardware bezels (`jamesjingyi/mockup-device-frames`), tightly trimmed, alpha-preserved (`12.7–15.4 KB` each), and pixel-measured (`frames-metadata.json`, `layeringMode: "screen-behind-bezel"`):
    - **`iphone-pro-frame.webp`** — iPhone 17 Pro (Silver, `680×1400`)
    - **`iphone-pro-dark.webp`** — iPhone 16 Pro (Black Titanium, `678×1400`)
    - **`macbook-pro-frame.webp`** — MacBook Pro 16 (Silver, `1600×978`)
    - **`ipad-pro-landscape.webp`** — iPad Pro 11 M4 & M5 Landscape (Space Black, `1600×1140`)
  - Reusable phrasing-element primitives (`<IphoneProFrame>`, `<MacBookPro16Frame>`, `<IpadProLandscapeFrame>`) in `components/portfolio/AppleDeviceFrames.tsx` power AdaPenyu, Dodoro, WordCatch, Spam Check, and `ProjectSheet`.
- **AdaPenyu Cinematic Product Films + Rack-Focus Dual-Device Stage (`AdaPenyuBentoStage.tsx` + `ProjectSheet.tsx`):**
  - Clean monochrome dark studio card (`bg-[#111214]`, zero blue wave clutter, zero inner HUD capsules).
  - **Cinematically edited H.264 films** (`public/showcase-assets/01-adapenyu/`):
    - `adapenyu-ios-reel.mp4` (`600×1304`, `11.0s`, `2.47 MiB`): Restored spotless iPhone 17 Pro Dynamic Island & full battery (`max_red_px = 0` — zero red screen-recording dot across all 330 frames), with cubic-bezier macro push-ins onto underwater `Identify`, `94% Adelotte` match, glowing numbered facial-scale `Compare` polygons (`1.38x`), and Kuta Beach Apple Map.
    - `adapenyu-mac-reel.mp4` (`1280×824`, `10.5s`, `2.65 MiB`): Clean cropped AdaPenyu macOS workspace (raw menu bar & scrollbar removed) with smooth pull-out on Overview (`440` turtles / `1,548` sightings), `1.28x` Bali–Penida Uber H3 spatial zoom dissolving seamlessly across tile reload into Nusa Lembongan pins, and `1.34x` macro push on dual facial-scale verification.
    - `adapenyu-map-reel.mp4` (`1280×824`, `6.5s`, `1.79 MiB`): Dedicated Bali–Penida Uber H3 zoom reel for `ProjectSheet`'s `Sighting Map` tab.
  - **Dual-Device Cinematic Rack-Focus (`AdaPenyuBentoStage.tsx`):**
    - **Act 1 (iOS Hero):** MacBook Pro 16 stays softly dimmed on the left (`opacity: 0.36`, `blur(1.4px)`, `scale: 0.86`) while iPhone 17 Pro stands sharp in foreground hero focus playing `adapenyu-ios-reel.mp4`.
    - **Act 2 (Mac Hero):** Smooth `0.88s` cubic-bezier rack-focus glide brings MacBook Pro 16 into full sharp center focus playing `adapenyu-mac-reel.mp4`, while iPhone 17 Pro retreats cleanly to the right edge (`opacity: 0.28`, `blur(1.6px)`, `scale: 0.78`) with zero screen overlap and zero z-pop. Both `<video>` elements stay mounted and pre-decoded (`readyState: 4`).
- **Botcil / Buddy Animated Stage (`BotcilBentoStage.tsx`) + Row 3 / Row 4 Bento Cards:**
  - **Row 3 (`4+4+4`):** **Botcil / Buddy** (Botcil dot-grid `#EAF9FF`/`#0D141E`, live `BocilDashboard` screens cycling cleanly beside the floating 3D-printed robot cutout with blinking `#78D8F8` cyan eyes; physical workbench photography displays only when opened inside `ProjectSheet`), **Dodoro** (official iPhone 16 Pro Black Titanium framing `dodoro-ios-spin-wheel.jpg`), and **WordCatch** (official Space Black iPad Pro 11 M4/M5 Landscape framing cropped gameplay + real orange-paw `wordcatch-real-icon.png`).
  - **Row 4 (`6+6`):** **Spam Check** (official iPhone 16 Pro Black Titanium framing SMS Guard UI) and **VirtualButton** (`virtualbutton-wiring.png` + `virtualbutton-icon.png`).
  - **Imageless projects everywhere (`More projects`, `/projects`, `ProjectSheet`):** Clean sculptural single-letter initial monograms (`A`, `S`, `T`, `G`, `H`, etc.).
- **Hero, Rigged 3D Bust, Clickable `Experience.` Timeline & Full `/projects` Archive:**
  - Borderless F-pattern Hero paired with rigged Hunyuan3D-2.1 clay 3D bust (`public/models/gung.glb`).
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
- Verified both AdaPenyu rack-focus acts visually (`Act 1`: Mac dimmed left + iPhone 17 Pro sharp foreground; `Act 2`: MacBook Pro 16 sharp center + iPhone 17 Pro dimmed right), both `<video>` reels pre-decoded (`readyState: 4`), playing live, and handing off cleanly with `0` blipping.
- Verified zero red screen-recording dot (`max_red_px = 0`), official open-source Apple hardware bezels across AdaPenyu, Dodoro, WordCatch, Spam Check, and `ProjectSheet`, `0` broken images, `0px` horizontal overflow (desktop `1440×920` & mobile `390×844`), and `0` console errors.

---

## Still open

1. **Optional future photography:** Drop in real photos for archive projects currently represented by clean single-letter monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`, `Hydra`, etc.) when available.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
3. **Phase 05 & Phase 06** remain gated in `ROADMAP.md`.
