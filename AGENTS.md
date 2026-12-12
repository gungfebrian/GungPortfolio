# Gung Portfolio — AI Working Context

This file is a map, not a rulebook. It tells you where things live, what is
off-limits, and how to verify your work. **Rules live in exactly one place
each** — do not duplicate token tables or history here.

## Read first

1. `.agents/skills/portfolio-art-direction/SKILL.md` (mirrored at
   `.claude/skills/portfolio-art-direction/SKILL.md`) — standing visual, motion,
   Safari WebKit, and anti-slop rules. Read before touching anything that renders.
2. `docs/portfolio/README.md` — index of the portfolio docs and end-of-session
   update checklist.

The three docs that matter most:

- `docs/portfolio/DESIGN_SYSTEM.md` — palette, typography, asymmetric 12-col
  Bento geometry, 3-Act Keynote Opening, Liquid-Glass capsules, Apple hardware
  frames, and zero-CLS skeletons.
- `docs/portfolio/HANDOFF.md` — what is live and verified as of the last session.
- `docs/portfolio/DECISIONS.md` — what was tried, reversed, or fixed (read
  before changing motion, Liquid-Glass CSS, video playback, or 3D behavior).

## Off-limits & protected files

- **NEVER modify, stage, or commit** `components/sections/BeyondTheCode.tsx` or
  `pnpm-workspace.yaml` — these are the owner's separate in-progress work.
- **KEEP** `components/ui/TextFadeOnScroll.tsx`,
  `components/icons/AppleLogo.tsx`, `components/icons/TedxLogo.tsx`, and
  `components/icons/AiesecLogo.tsx` — `BeyondTheCode.tsx` imports them, and
  `npx tsc --noEmit` must remain clean.
- **KEEP** `public/images/profile/gung-3d-light.jpg` and
  `public/images/profile/gung-3d-dark.jpg` — error-state fallbacks inside
  `Gung3DBustCanvas.tsx`.

## What the site is

A **Monochrome Apple Minimalist + Liquid-Glass Bento** engineering portfolio for
Gung Febrian (`gungfebrian.site`), tuned for 8–12 second recruiter clarity and
agency-grade hardware craft.

Active routes:

- `/` — Asymmetric 12-column Bento homepage (`components/portfolio/SimplePortfolio.tsx`)
  with a **3-Act Keynote Opening Curtain** (`OpeningSequence.tsx`), rigged
  interactive **3D Clay Bust** (`Gung3DBust.tsx` + `public/models/gung.glb`),
  official Apple hardware mockups (`AppleDeviceFrames.tsx`, `AdaPenyuBentoStage.tsx`,
  `BotcilBentoStage.tsx`), slide-up `ProjectSheet.tsx` case studies, clickable
  reverse-chronological `Experience.` rows, and Light/Night persistence
  (`localStorage("gung-theme")`, zero-flash inline `<head>` script in `app/layout.tsx`).
- `/projects` — Searchable and filterable archive of all published MDX projects
  (`SimpleProjectsPage.tsx`).
- `/projects/[slug]` — Full static-generated MDX case-study pages on pure
  `#FFFFFF` / `#0A0A0A` surfaces (`app/projects/[slug]/wrapper.tsx`).
- `/contact` — Direct email copy/launch and social links (`app/contact/page.tsx`).
- `/admin` — Local MDX project studio (`AdminDashboard.tsx`).
- Zero-CLS route & media skeletons (`components/portfolio/PortfolioSkeleton.tsx`
  and `app/**/loading.tsx`) matching real route and media geometry.

## Standing design invariants

- **Never alter `components/portfolio/dousan-glass.css` visual texture.** Keep
  the 4-layer `conic-gradient` specular Liquid-Glass intact alongside the Safari
  WebKit mask stability fixes (no `transform: translateZ(0)` on masked
  pseudo-elements, explicit `mask-repeat: no-repeat`, `@media (hover: hover) and
  (pointer: fine)` hover guards, single-layer `BottomViewportBlur`).
- **Zero colored status dots** anywhere in public UI (no green/orange indicators,
  no timeline dots on `Experience.`).
- **Zero preloaded 3D raster photos** in `Gung3DBust.tsx` — show a lightweight
  studio shimmer while `public/models/gung.glb` streams; raster fallbacks live
  only inside WebGL error paths in `Gung3DBustCanvas.tsx`.
- **No dark inner boxes** around portrait/landscape iPhones on light cards, and
  **no CSS `filter: blur(...)` on live `<video>` elements** (prevents Safari
  compositor washout).
- **No museum / gallery / Colosseum regressions.** The old Digital Museum mode
  is permanently retired.

## Tech stack

Next.js 14 App Router · React 18 · TypeScript · Tailwind CSS 3.3 · Framer Motion
· Three.js / `@react-three/fiber` / `@react-three/drei` · Contentlayer MDX ·
Lucide Icons + bespoke SVG marks (`BrandIcons.tsx`) · Upstash Redis (optional
view counts, gracefully degrades to `0`) · Rome (lint & format) · Vercel deploys.

## Verification

```bash
npm test
npx tsc --noEmit
npm run build
./node_modules/.bin/rome check .
```

- `next build` and `next dev` share `.next`, so building can invalidate a
  running dev server.
- **Always check port `3000` ownership (`lsof -i :3000`) before killing any dev
  server** so you never terminate another project running on that port. If this
  repo owns it, stop it cleanly, clear `.next` (`rm -rf .next`), and restart.

## Before ending a session

Update the docs in the same pass as the code — **every session, not only large
ones.** Follow the checklist at the bottom of `docs/portfolio/README.md`. At
minimum, overwrite `docs/portfolio/HANDOFF.md`.
