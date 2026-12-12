<div align="center">

# Gung Febrian — Portfolio

**iOS & macOS Apps · Computer Vision · Robotics & Embedded Systems**  
Apple Developer Academy @ BINUS (Bali) · Computer Engineering, Institut Teknologi Sepuluh Nopember (ITS)

<p>
  <a href="https://gungfebrian.site">
    <img src="https://img.shields.io/badge/Live_Site-gungfebrian.site-121212?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" />
  </a>
  <a href="https://github.com/gungfebrian/GungPortfolio/commits/main">
    <img src="https://img.shields.io/github/last-commit/gungfebrian/GungPortfolio/main?style=for-the-badge&color=0071E3&labelColor=18181B" alt="Last Commit" />
  </a>
  <a href="https://www.linkedin.com/in/gungfebrian">
    <img src="https://img.shields.io/badge/LinkedIn-gungfebrian-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="mailto:gunkfebrian@gmail.com">
    <img src="https://img.shields.io/badge/Email-gunkfebrian@gmail.com-18181B?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 14" />
  <img src="https://img.shields.io/badge/React-18-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.2-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-10-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Three.js-R3F-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Contentlayer-MDX-7C3AED?style=flat-square&logo=mdx&logoColor=white" alt="Contentlayer MDX" />
  <img src="https://img.shields.io/badge/Node-%E2%89%A522.18-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node 22.18+" />
</p>

</div>

---

## Overview

Source code for **[gungfebrian.site](https://gungfebrian.site)** — a personal engineering portfolio showcasing native Apple apps, on-device machine learning / computer vision systems, and robotics & IoT hardware builds.

### Highlights

- **3-Act Keynote Opening Curtain** — Full-viewport monochrome arrival (`OpeningSequence.tsx`) synced to 3D bust readiness with zero Night Mode flash (`gung-theme`), instant skip, and smart SPA/deep-link bypasses.
- **Asymmetric 12-Column Bento Grid** — Responsive desktop & mobile Bento layout (`7+5`, `8+4`, `4×2 + 8/8`) with static-slot neighbor-repulsion physics, Light/Night persistence, and zero horizontal overflow.
- **Interactive 3D Clay Bust** — Custom Three.js / React Three Fiber WebGL stage (`public/models/gung.glb`) with cursor parallax, 360° drag-to-tilt, click bounce, and zero preloaded raster fallback overhead.
- **Official Apple Hardware Showcases** — Pixel-measured transparent WebP bezels (iPhone 17 Pro portrait & landscape, MacBook Pro 16, iPad Pro) paired with `1.0x` native H.264 highlight reels that automatically pause offscreen (`IntersectionObserver`) and on hidden tabs.
- **Seamless Case-Study Sheets & Full MDX Docs** — Slide-up `ProjectSheet` previews with keyboard navigation (`←`, `→`, `Esc`) and a `More ↗` handoff into pure white/obsidian static MDX documentation at `/projects/[slug]`.
- **Liquid-Glass Chrome & Zero-CLS Skeletons** — Specular `GlassPill` capsules (`dousan-glass.css`), sliding Sun/Moon theme switch, live Bali (WITA) clock, responsive mobile glass dock, and geometry-matched loading skeletons (`PortfolioSkeleton.tsx`, `app/**/loading.tsx`).

---

## Featured Projects

| Project | Platform & Stack | Summary | Links |
| :--- | :--- | :--- | :--- |
| **AdaPenyu** | `iOS` · `macOS` · `SwiftUI` · `Core ML` · `MapKit` | AI facial-scale photo-ID for sea turtles — 233 field trial tests with Pulau Nikoi & Cempedak teams, featured in 3 national outlets. | [adapenyu.com](https://www.adapenyu.com) |
| **Dodoro** | `iOS` · `SwiftUI` · `SpriteKit` · `Core Haptics` | Tactile spin-wheel Pomodoro focus timer refactored around a centralized SwiftUI phase architecture. | [Case Study](https://gungfebrian.site/projects/dodoro) |
| **WordCatch** | `iOS` · `iPadOS` · `Apple Vision` · `AVFoundation` | On-device Apple Vision ML dual-player open-palm hand-tracking vocabulary game. | [Case Study](https://gungfebrian.site/projects/word-catch) |
| **Botcil / Buddy** | `ESP32-S3` · `macOS` · `SwiftUI` · `Apple Vision` | 3D-printed AI desk companion robot with cyan OLED eyes paired with a native macOS posture & focus dashboard. | [Case Study](https://gungfebrian.site/projects/botcil-buddy) |

All **17 published projects** are searchable and filterable by discipline at [`/projects`](https://gungfebrian.site/projects).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router, SSG) · React 18 · TypeScript 5.2 |
| **Styling & UI** | Tailwind CSS 3.3 · Lucide Icons · Custom Liquid-Glass CSS (`dousan-glass.css`) |
| **Motion & 3D** | Framer Motion 10 · Three.js 0.160 · `@react-three/fiber` · `@react-three/drei` |
| **Content** | Contentlayer (`content/projects/*.mdx`) · `remark-gfm` · `rehype-pretty-code` (`shiki`) |
| **Analytics (Optional)** | Upstash Redis (deduplicated 24h project view counter; gracefully degrades to `0` when unconfigured) |
| **Tooling & Deploy** | Rome (lint & format) · Node native test runner (`node --test`) · Vercel (`vercel.json`) |

---

## Project Structure

```text
.
├── app/
│   ├── page.tsx                     # Homepage (SimplePortfolio + 12-col Bento)
│   ├── projects/
│   │   ├── page.tsx                 # Searchable & filterable full archive
│   │   └── [slug]/                  # Full static MDX documentation pages
│   ├── contact/page.tsx             # Direct contact page
│   ├── admin/page.tsx               # Local MDX project studio
│   └── api/                         # View counter & local admin endpoints
├── components/portfolio/
│   ├── SimplePortfolio.tsx          # Homepage Bento grid, filters & experience
│   ├── OpeningSequence.tsx          # 3-Act Keynote opening curtain
│   ├── AdaPenyuBentoStage.tsx       # Dual-device Mac + iPhone rack-focus stage
│   ├── BotcilBentoStage.tsx         # Dot-grid macOS dashboard + OLED robot stage
│   ├── AppleDeviceFrames.tsx        # Official Apple bezels + ViewportVideo
│   ├── Gung3DBust.tsx               # WebGL 3D clay bust wrapper + canvas
│   ├── PortfolioSkeleton.tsx        # Zero-CLS route & media skeletons
│   ├── ProjectSheet.tsx             # Slide-up case-study sheet modal
│   ├── GlassPill.tsx                # Liquid-Glass capsule primitive
│   └── dousan-glass.css             # Specular glass & bottom blur styles
├── content/projects/                # Published MDX project records
├── public/
│   ├── models/                      # Rigged 3D bust asset (gung.glb)
│   └── showcase-assets/             # Curated device frames, reels & captures
├── lib/                             # Archive utilities, content & unit tests
└── docs/portfolio/                  # Design system, handoff & decision log
```

---

## Getting Started

### Prerequisites

- **Node.js `>= 22.18`** (unit tests use Node's built-in `--experimental-strip-types`)
- **npm** or **pnpm** (stick to one package manager per session)

### Local Development

```bash
git clone https://github.com/gungfebrian/GungPortfolio.git
cd GungPortfolio
npm ci --legacy-peer-deps
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

> **Note:** `next build` and `next dev` share `.next/`. Stop any running dev server before building, or recover with `pkill -f "next dev"; rm -rf .next; npm run dev`.

### Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want persistent Upstash Redis project view counts. The site runs cleanly with zero environment variables configured — view counts default to `0` and Redis outages never block rendering.

---

## Verification & Quality Checks

```bash
npm test                           # Unit tests (lib/*.test.ts)
npx tsc --noEmit                   # TypeScript strict typecheck
npm run build                      # Contentlayer + Next.js static production build
./node_modules/.bin/rome check .   # Lint & formatting check
```

---

## Maintaining Project Records

Project pages, archive cards, and `/sitemap.xml` are generated from MDX files in `content/projects/`:

- Set `published: false` to keep work in draft.
- Only include verified `repository` / `url` / `links` destinations and real metrics.
- Projects without dedicated photography automatically render a clean single-letter initial monogram.

---

## Documentation

Internal engineering records live in [`docs/portfolio/`](docs/portfolio/README.md):

- [`HANDOFF.md`](docs/portfolio/HANDOFF.md) — Current shipped state & latest verification notes
- [`DESIGN_SYSTEM.md`](docs/portfolio/DESIGN_SYSTEM.md) — Palette tokens, Bento geometry, 3-Act Opening, Liquid-Glass, Apple hardware frames & skeletons
- [`DECISIONS.md`](docs/portfolio/DECISIONS.md) — Architectural, motion & Safari/WebGL decision log

---

<div align="center">
  <sub>Built by <a href="https://gungfebrian.site">Gung Febrian</a> · Bali &amp; Surabaya, Indonesia</sub>
</div>
