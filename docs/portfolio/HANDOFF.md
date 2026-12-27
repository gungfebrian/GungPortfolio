# Handoff — Current State

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* Decision history belongs in
[`DECISIONS.md`](DECISIONS.md); visual rules live in
[`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

Last updated: 2026-12-27.

---

## Branches & Deployment State

- **`main`** — live production portfolio at `gungfebrian.site` (deployed via
  Vercel using `vercel.json` with `npm ci --legacy-peer-deps`).
- **`a-stage`** — active asymmetric 12-column Bento development branch.
- **`draft/more-projects-home`** — archived git branch preserving the former
  homepage `More projects` filterable 3-card shelf (also saved as a restore
  snippet at `docs/portfolio/drafts/more-projects-section.md`).
- **`b-stage`** — standalone archived comparison branch (`d6e364c`).
- **`fallback`** — pre-redesign rollback snapshot (`0bff106`).

---

## Live Architecture

### Routes

- **`/` (`app/page.tsx` → `SimplePortfolio.tsx`):**
  - **Wide-Screen Optimized Canvas:** Preserves exact MacBook Pro `1440px`
    proportions while gracefully scaling up across larger displays (`1680px` at
    `2xl:`, `1880px` at `1920px+`, `2160px` at `2400px+`), scaling Hero display
    type (`56px` → `64px` → `72px`) and hardware stages (`AdaPenyu`, `Dodoro`,
    `WordCatch`, `Botcil`, `3D Bust`) in harmony.
  - **3-Act Keynote Opening Curtain (`OpeningSequence.tsx`):** Full-viewport
    monochrome curtain (`#F0F0F0` / `#000000`) synced to `Gung3DBust` `onReady`
    (`1160ms` min dwell, `1660ms` ceiling), sweeping cleanly upward into the
    coordinated Hero & Bento cascade. Zero Night Mode flash via pre-paint
    `<head>` script in `app/layout.tsx` + `themeHydrated` guard.
  - **Asymmetric 12-Column Bento:**
    - Row 1 (`7+5`): Borderless F-pattern Hero + rigged Three.js Clay Bust
      (`public/models/gung.glb`, top-right Liquid-Glass pill labeled **`Gung`**,
      zero preloaded raster fallback photos).
    - Row 2 (`8+4`): **AdaPenyu** (`AdaPenyuBentoStage.tsx`, `#0E0F12` solid
      `z-20`/`z-10` MacBook Pro 16 + iPhone 17 Pro rack-focus with internal dim
      veils; `domId="mobile-projects"` target for mobile dock) + **In the press**
      (4 national outlets: `detikINET`, `kumparanTEKNO`, `CNBC Indonesia`,
      `SuaraGarut.ID`).
    - Rows 3 & 4 (`4×2` + `8` / `8`): Tall portrait **Dodoro** (`1.0x` Silver
      iPhone 17 Pro reel), landscape **WordCatch** (`Apple Vision · ML`, `1.0x`
      Landscape iPhone 17 Pro reel), and **Botcil / Buddy** (`BotcilBentoStage.tsx`
      pairing the cycling macOS dashboard with the live offscreen-pausing SDR
      hardware video `botcil-robot-reel.mp4` showing capacitive tap, OLED
      expressions, and autonomous N20 wheel drive).
  - **Below Bento:** Clean centered **`Show all projects (17) ↗`** Liquid-Glass
    CTA directly below Dodoro & Botcil (`More projects` shelf retired to draft),
    followed directly by reverse-chronological clickable `Experience.` rows
    (zero dots/rails) and minimal footer.
  - **In-Page Case Studies (`ProjectSheet.tsx`):** Slide-up seamless white/obsidian
    drawer (`max-w-[980px] 2xl:max-w-[1160px]`) with `?project=<slug>` URL sync,
    **`TechStackBadges`**, rich figure/gallery/table/blockquote rendering via
    upgraded `lib/project-markdown.ts`, keyboard navigation (`←`, `→`, `Esc`),
    Liquid-Glass `<GlassPill>` view switchers, and `More ↗` handoff to full MDX.
- **`/projects` (`SimpleProjectsPage.tsx`):** Full searchable & discipline-filterable
  index of all 17 published MDX projects (`1` → `2` → `3` → `4` columns at
  `1920px+`, wide-screen container matching `/`).
- **`/projects/[slug]` (`app/projects/[slug]/page.tsx` + `wrapper.tsx`):** Static
  SSG MDX case-study pages on pure `#FFFFFF` / `#0A0A0A` surfaces
  (`max-w-[980px] 2xl:max-w-[1160px]`, `70ch` prose measure, full-width figures &
  scrollable `tabular-nums` tables in `doc-mdx.css`) with **`TechStackBadges`**
  and optional Upstash Redis view counts (`/api/incr`).
- **`/contact` (`app/contact/page.tsx`):** Direct email copy/launch and social
  profiles (`112 kB` First Load JS, zero `framer-motion`).
- **`/admin` (`AdminDashboard.tsx`):** Local MDX project studio.
- **Metadata & PWA:** Monochrome Keynote `app/opengraph-image.tsx`, prioritized
  `app/sitemap.ts` with `lastModified`, `app/manifest.ts` + Light/Dark `viewport`
  `themeColor`, and branded `app/not-found.tsx` (`160 B`).

### Enriched Case Studies & Curated Media (2026-12-26)

Curated **29 visually verified, EXIF-normalized WebP/PNG assets** from Gung's
Apple Developer Academy internship report (`Copy of Sumber LaTeX`), 41-week
logbooks, Miro archive, and Downloads folders into `public/images/projects/`:
- **`ada-penyu.mdx`** (20 tech-stack badges, 22 inline figures): Bali fieldwork
  (BSTS 02:28 AM night patrol, Gung Aji whiteboard, TCEC Serangan, CTC Sanur,
  Reception Filter), 8+ global stakeholder interviews (Nikoi Island + EarthRanger,
  Dakshin Foundation I3S, Yusup Jentewo, Prof. Irwandi Hipiny, Dr. Kostas
  Papafitsoros & Lukáš Adam, Retno Kusuma Ningrum, Sabrina Aeluro / Kitizen
  Science, YPI, Apple Team Review), truthful early-testing partner framing for
  Pulau Nikoi & Cempedak (5 Oct 22–26 UX findings + Cempedak red-light proof),
  Iteration 1 → Iteration 2 evolution table, 3-Zone & system architecture
  diagrams, Red-Light Simulation & 272-ID Cross-Dataset Open-Set benchmark tables
  with True Match vs. False Accept visual proof, transparent team attribution,
  strengths vs. honest limitations, and App Store + 4-outlet press launch.
- **`botcil-buddy.mdx`**: 12 tech-stack badges, EXIF-corrected 3D-printed
  hardware internals & wiring bench photos, Challenge 4 engineering pivot table,
  strengths & limitations.
- **`word-catch.mdx`**: 8 tech-stack badges, May 7 WONDER elder-inclusion
  whiteboard, live duo session, Learners' Exhibition team + mentors photo, exact
  hand-pose geometry math & 2D-projection tradeoffs.
- **`virtual-button.mdx`**: 8 tech-stack badges, **Introduction to IoT Class 101**
  (Sep 2, 2026) workshop story & 4 hands-on ESP32/teaching photos.
- **`dodoro.mdx`** & **`on-device-spam-check.mdx`**: Enriched with verified
  Challenge 2 (`AppViewModel` refactor, PNG spin-wheel pivot, bug fixes) and
  Challenge 6 (*Skemmer* leakage-free UCI split: Scratch Swift Naive Bayes
  `99.04%` / `104/111` vs. Create ML MaxEnt `97.72%` / `98/111`) benchmarks and
  tech-stack badges.

---

## Verification — Latest Run

```bash
npm test                                    # 32/32 pass
npx tsc --noEmit                            # clean (0 errors)
npm run build                               # clean, 18 Contentlayer docs, 33/33 routes (/ 172 kB, /projects 157 kB, /projects/[slug] 169 kB, /contact 112 kB)
./node_modules/.bin/rome check ...          # clean (0 errors on modified files)
```

Headless Chrome CDP production QA (`next start -p 3021 / 3022`):
- Verified `/` across `1440×900` (MacBook Pro), `1920×1080` (`1880px` width),
  `2560×1440` (scaled up to `2160px`), and `390×844` mobile (`0px` overflow,
  `bustBadge: "Gung"`, `hasMoreHeading: false`, clean `Show all projects (17) ↗`
  → `Experience.`).
- Verified `/projects` 4-column desktop archive, `ProjectSheet` (`/?project=ada-penyu`),
  and all 6 enriched `/projects/[slug]` case-study pages: **45/45 images loaded**
  (`0` broken, `0` 4xx/5xx, `0` console errors).

---

## Still Open (Optional Future Work)

1. **Real archive photography:** Add verified screenshots/photos for older
   hardware/archive projects currently rendered with clean single-letter
   monograms (`Albert`, `Sentinel Avoider`, `Thermal Chamber`, `Green Rover`,
   `Hydra`, etc.).
2. **Remote `/admin` persistence:** Optionally back `/api/admin/*` with GitHub
   API commits or object storage if remote production editing is ever desired.
