# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-12-04.

## Branch `a-stage` — Original Asymmetric 12-Col Corporate/Agency Bento + Real 360° 3D Clay Bust

Three clean remote branches are now live on `origin`:
- **`fallback`**: clean rollback snapshot of pre-session `origin/main` (`0bff106`).
- **`b-stage`**: standalone artifact branch preserving the 80/20 full-screen
  Senbuzy 3D Stage → 3-column Bento composition (`d6e364c`).
- **`a-stage` (active branch)**: production-ready, original **12-column
  asymmetric F-pattern Bento** (`7+5` → `8+4` → `4+4+4` → `6+6`) designed to
  eliminate any 1:1 Dousan layout similarity while maximizing 8–12 second
  corporate & agency skimmability.

### What changed on `a-stage`

- **Original Asymmetric 12-Col Bento (`SimplePortfolio.tsx`):**
  - Removed comparison switcher pills and `SenbuzyHeroStage` from the main view.
  - **Row 1 (`7+5`, `#mobile-home`):** Borderless F-pattern Hero (desktop top
    utility row with `GfMark`, live `Bali, Indonesia` WITA clock, and compact
    `h-10 w-[76px]` 4-layer `GlassPill` Night Mode switch; 3-line kinetic H1;
    official `Apple Academy` & `ITS` pills; 1-row 4-layer Liquid-Glass actions)
    paired with the real **360°-rotatable PBR clay 3D bust** (`public/models/gung.glb`).
  - **Row 2 (`8+4`):** Dark studio flagship **AdaPenyu** card uniting MacBook Pro
    (`mac-overview.webp`) + foreground Titanium iPhone (`ios-match.webp`) +
    `Nikoi trial · 233 tests`, paired with crisp white **In the press** card
    (`Featured in 3 national outlets`, `detikINET ↗` strong emerald 4-layer
    glass, `kumparanTEKNO ↗`, `SuaraGarut.ID ↗`).
  - **Row 3 (`4+4+4`):** Equal-height verified trio — **Botcil / Buddy**
    (`ROVER2.png`), Light/Night **Dodoro** (Titanium iPhone + circular Pomodoro
    dial), and Light/Night **Spam Check** (`SMS Guard` `97.7%` + `Safe`).
  - **Row 4 (`6+6`):** Equal-height clean studio placeholders ready for future
    real assets — **WordCatch** (Space-Black iPad Vision reticle) and
    **VirtualButton** (Dieter-Rams BLE hardware trigger).
  - **Zero-jitter neighbor-repulsion physics:** All 9 Bento slots use
    `<BentoPhysicsItem>` static outer hit-zones (`data-bento-id`, `z-20` on
    hover) wrapping animated inner `motion.div` layers (`Math.min(5000 / dist, 30)`,
    `spring(300, 25)`), resetting cleanly on grid leave.
  - **Single-page case study flow (`ProjectSheet.tsx`):** Removed the external
    `"Full museum exhibit →"` link so every project opens and stays cleanly
    inside the full-screen slide-up `ProjectSheet` drawer; unverified archive
    projects render consistent architectural placeholders inside `ProjectSheet`
    until real assets are supplied.
- **Preserved craft:** 4-layer `dousanmiao.com` Liquid-Glass (`dousan-glass.css`,
  `GlassPill.tsx`), Night Mode (`localStorage("gung-theme")`), official **ITS**
  crest (`public/images/logos/its-seal.png`) + real **M-IOT Lab** IC chip mark
  (`public/images/logos/miot-lab.png`) alongside Apple / AIESEC vector marks
  (`BrandIcons.tsx`), `1,500+ participants` AIESEC highlight
  (`lib/portfolio-content.ts`), 5-layer bottom blur, mobile floating glass dock,
  owner-only Creative mode (`/?mode=creative`), and `/admin`.
- Protected files (`components/sections/BeyondTheCode.tsx`,
  `pnpm-workspace.yaml`) were never modified, staged, or committed.

---

## Verification — last run on `a-stage`

```bash
npm test          # 54/54 pass
npx tsc --noEmit  # clean (0 errors)
npm run build     # succeeds, 18 Contentlayer docs, all 17 project routes prerendered
```

Chrome CDP visual audit on `a-stage` verified Light Mode, Night Mode, live
360° `/models/gung.glb` (HTTP `200`), zero-jitter neighbor repulsion across all
9 slots, `ProjectSheet` without `"Full museum exhibit"`, `390×844` & `320×568`
mobile (`0px` overflow), `0` broken images, and `0` console/page errors.

Local dev server: running at `http://localhost:3001` (`pnpm --config.verify-deps-before-run=false run dev -p 3001`, leaving port 3000 free for `ada-penyu-web`).

---

## Still open

1. **Swap in final screenshots/assets:** Replace the clean studio placeholders
   for `WordCatch`, `VirtualButton`, `Albert`, `Sea Turtle Photo-ID`, and other
   archive projects via `/admin` once final assets are supplied.
2. **Phase 05 & Phase 06** remain gated in `ROADMAP.md`.
