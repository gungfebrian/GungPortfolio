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

- **Unified Curated Asset Repository (`public/showcase-assets/` + `MANIFEST.json`):**
  - 45 optimized web-ready assets organized in numbered folders (`01-adapenyu/`, `02-botcil/`, `03-dodoro/`, `04-wordcatch/`, `05-other/`), including unframed AdaPenyu iOS/Mac/iPad/web screens & ocean wave SVGs, live SwiftUI macOS `BocilDashboard` captures (`dashboard-main`, `bocam`, `calendar`, `settings`), pixel `botcil-logo.png`, studio `botcil-robot-cutout.png`, physical workbench `.heic→.jpg` Botcil photos, Dodoro spin-wheel/poster/strip assets, WordCatch gameplay & icon, and VirtualButton ESP32 wiring schematic & icon.
- **AdaPenyu Flagship Bento Stage (`AdaPenyuBentoStage.tsx`) + Per-Tab Animated `ProjectSheet`:**
  - Adopts AdaPenyu's authentic ocean-navy design language (`#00263c`, `#0c2434 → #051320`, `#4A90CD`, `#7DD3FC`, layered ocean wave SVGs; zero inner HUD capsules and zero gimmicky SVG scanner beams).
  - Mounts unframed screenshots inside **one rock-solid fixed MacBook Pro CSS chassis + one fixed Titanium iPhone 16 Pro CSS chassis** (eliminating bezel shifting).
  - Choreographs an 11.2s deterministic 3-phase spotlight loop (`rAF` clock, pauses offscreen via `IntersectionObserver` & hidden tab, static balanced frame on `reducedMotion`):
    1. **Balanced Hero (`0–2.2s`):** Mac + iPhone side-by-side (`mac-overview.webp` + `ios-capture-guide.jpg`).
    2. **iPhone Spotlight (`2.2–6.7s`):** Mac glides left & scales down while iPhone scales up forward, cycling through 5 unframed iOS screens (`capture → identify → match → map → list`).
    3. **Mac Spotlight (`6.7–11.2s`):** iPhone glides right & scales down while Mac glides center & scales up, cycling through `overview → H3 Bali-Penida map → trajectory → facial-scale biometrics diagram`.
  - Opening AdaPenyu in `ProjectSheet` plays dedicated animated reels per tab (`macOS App`, `iOS Field App`, `Sighting Map`, `Website`) with clickable step pills, plus cleaned-up links (`Website`, `iOS App Store` with glossy `AppStoreGlossyMark`, `Request macOS App`).
- **Botcil / Buddy Animated Bento Stage (`BotcilBentoStage.tsx`) + Multi-Tab `ProjectSheet`:**
  - Built in Botcil's own brand language (`#EAF9FF` light / `#0D141E` dark dot-grid, `#9FD8F5` / `#2B3D4F` borders, `#78D8F8` cyan OLED eyes, `botcil-logo.png`).
  - Smooth 2-act animated loop (9.6s): Act 1 cycles real macOS `BocilDashboard` screens (`main → bocam → calendar`) behind the floating 3D-printed `botcil-robot-cutout.png` with live blinking `#78D8F8` cyan OLED eyes; Act 2 crossfades into real physical workbench desk-robot photography (`botcil-photo-1.jpg`).
  - Opening Botcil in `ProjectSheet` offers `macOS Dashboard` and `Desk Hardware` animated multi-frame tabs.
- **Upgraded Row 3 & Row 4 Bento Cards + Single-Letter Monogram Placeholders:**
  - **Dodoro:** Real `dodoro-ios-spin-wheel.jpg` inside the Titanium iPhone frame + multi-frame `ProjectSheet` reel (`poster → strip → spin wheel`).
  - **WordCatch:** Real `wordcatch-gameplay.png` inside the iPad bezel (cleanly cropped via `scale-[1.07] object-bottom` to exclude top Figma frame title) + `wordcatch-icon.png` corner badge.
  - **VirtualButton:** Real `virtualbutton-wiring.png` ESP32 breadboard schematic + `virtualbutton-icon.png` tactile app icon badge.
  - **Imageless projects everywhere (`More projects`, `/projects`, `ProjectSheet`):** Replaced generic dot-grid icons and `"Preview coming"` labels with clean, sculptural **single-letter initial monograms** derived from the project's name (`A` for Albert, `S` for Sentinel / Sea Turtle Photo-ID / SignLens, `T` for Thermal Chamber, `G` for Green Rover, `H` for Hydra, etc.).
- **Original Asymmetric 12-Col Bento (`SimplePortfolio.tsx`) & Hero:**
  - Borderless F-pattern Hero (`GfMark` + live Bali WITA clock without green dot, `Projects` / `Experience` links, sliding Sun/Moon `GlassPill` switch, kinetic H1, `From` + `Apple Academy` & `ITS Computer Eng.` badges, `Copy email` `gunkfebrian@gmail.com` + `adapenyu.com ↗`, `Portfolio in progress` indicator) paired with the rigged Hunyuan3D-2.1 clay 3D bust (`public/models/gung.glb`, enlarged warm porcelain eyes, relaxed clay eyelids, 11 glTF morph targets, AR lenses, zero corner `+` marks).
  - First-paint Liquid-Glass starburst bleed fixed in `dousan-glass.css` (`9999px` radius + explicit longhand mask properties + `translateZ(0)`).
  - Clickable reverse-chronological `Experience.` rows expand into `rounded-[28px]` Bento cards with 4-layer Liquid-Glass project shortcuts.
- **Full-Page Projects Directory (`/projects`, `SimpleProjectsPage.tsx`) & Legacy Routes:**
  - Light/Night persistent `/projects` grid displaying real thumbnails for verified projects and crisp single-letter monograms for projects without photography.
  - Creative Digital Museum (`/?mode=creative`), `/projects/[slug]`, `/contact`, and `/admin` remain intact.
- Protected files (`components/sections/BeyondTheCode.tsx`, `pnpm-workspace.yaml`) remain untouched.

---

## Verification — latest run

```bash
./node_modules/.bin/rome check --apply ...  # clean
npx tsc --noEmit                            # clean (0 errors)
npm test                                    # 55/55 pass
npm run build                               # clean, 18 Contentlayer docs, 32/32 routes
```

Headless Chrome CDP visual QA verified against production build (`next start -p 3001`):
- Desktop `1440×920` Light Mode: AdaPenyu 3-phase spotlight choreography (Balanced → iPhone Spotlight → Mac Spotlight), Botcil animated Bento card, Dodoro real spin-wheel, WordCatch cropped gameplay, VirtualButton schematic, and `More projects` single-letter monograms (`A`, `S`, `T`).
- `ProjectSheet` animated tabs verified for AdaPenyu (`macOS App`, `iOS Field App`), Botcil (`macOS Dashboard`, `Desk Hardware`), and Sentinel (`S` monogram).
- Night Mode `/projects` grid verified with real thumbnails + crisp single-letter monograms (`0` broken images, `0px` horizontal overflow).
- Mobile `390×844` Night Mode verified (`0px` overflow, `0` console errors, `0` page exceptions).

---

## Still open

1. **Optional future photography:** Drop in real photos for archive projects currently represented by clean single-letter monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`, `Hydra`, etc.) when available.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
3. **Phase 05 & Phase 06** remain gated in `ROADMAP.md`.
