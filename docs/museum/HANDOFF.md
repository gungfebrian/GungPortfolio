# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-12-04.

## Real 360° Clay 3D `.glb` Bust, Exact 4-Layer Dousan Liquid-Glass, Zero-Jitter Physics & 80/20 Option B Stage

Simple mode (`/`) now runs a real **360°-rotatable, PBR-textured matte-clay 3D
bust** of Gung (`public/models/gung.glb`), exact 4-layer `dousanmiao.com`
Liquid-Glass optics, zero-jitter static-slot Bento repulsion physics, and two
live comparable layouts (**Version A · Bento** and **Version B · 80/20 Senbuzy
Stage → Bento**).

### What changed on this tree

- **Real 360° 3D Sculpted Clay Bust (`public/models/gung.glb`, `Gung3DBustCanvas.tsx`, `Gung3DBust.tsx`):**
  - Converted Gung's Light studio clay sculpt (`public/images/profile/gung-3d-light.jpg`)
    via BiRefNet + open-source `stabilityai/TripoSR` (`mc_resolution=256`),
    cleaned/decimated (`141k → 47,998` triangles), UV-unwrapped (`xatlas`), and
    baked `1024×1024` PBR albedo + tangent-space normal maps into
    `public/models/gung.glb` (**2.98 MB**, `glTF 2.0`, zero Draco extensions).
  - Upgraded `CustomGlbBust` in `Gung3DBustCanvas.tsx` with living idle 3D sway
    (`±7.5°`), expressive real-time cursor head-tracking (`±28°` yaw / `±15°`
    pitch), **unlimited 360° drag-to-spin turntable inspection** with hold +
    nearest-front spring return, pointer-following studio key/rim lights
    (dramatic cool sky-blue rim light in Night Mode), `<ContactShadows>`, and
    scroll-scrubbed 3D camera turn/dolly in Stage mode (`targetHeight`: `1.72`
    stage / `1.82` card for clean top hair headroom).
- **Exact 4-Layer `dousanmiao.com` Liquid-Glass (`dousan-glass.css`, `GlassPill.tsx`):**
  - Added the 4th `.glass-pill-shadow` masked blurred cast-shadow layer across
    all polymorphic branches of `GlassPill.tsx`, matching `dousanmiao.com`'s
    exact Light Mode crystal translucency (`#ffffff0d / #ffffff38`), `blur(4px) →
    blur(0.01em)`, outer conic specular rim + white inner specular hairline,
    diagonal sheen, tactile `:active` shadows, Night Mode glass, and strong
    emerald tint (`detikINET ↗`).
- **Zero-Jitter Bento Physics (`SimplePortfolio.tsx`):**
  - Refactored all 11 Bento nodes (now including the borderless `"hero"` block
    for full `dousanmiao.com` parity) into `<BentoPhysicsItem>` with a
    **non-moving static outer hit-zone slot** (`data-bento-id`, pointer enter/leave,
    `z-20` hover elevation) wrapping an **inner animated `motion.div`** —
    eliminating edge-hover pointer oscillation, inline ref-callback churn, and
    `whileHover`/`animate` spring contention, with clean `onPointerLeave` grid
    reset.
- **Option B (`SenbuzyHeroStage.tsx`) — 80/20 Above-the-Fold Peek:**
  - Tuned `SenbuzyHeroStage` to `78svh` (`lg:min-h-[560px] lg:max-h-[710px]`,
    `74svh` mobile) so the top ~78% showcases the live 3D Clay Gung Stage while
    the bottom ~22% (`~174px` at `1440×900`) naturally peeks the top of the
    3-column Bento (`AdaPenyu`, Hero, `Night Mode`) to invite scrolling.
- **Official Vector Marks, Clean Placeholders, Creative Mode & `/admin`:**
  - Official Apple, ITS (8-tooth gear + Tugu Pahlawan + Wijayakusuma), MIOT Lab
    IC, AIESEC Human, and TEDx SVGs (`BrandIcons.tsx`), `1,500+ participants`
    AIESEC focus (`lib/portfolio-content.ts`), promoted `Botcil / Buddy`,
    upgraded Light/Night `Dodoro`, clean architectural placeholders across
    homepage + `ProjectSheet`, owner-only Creative Museum (`/?mode=creative`,
    cleanly stripping `.dark`), and `/admin` manager all intact.
  - Protected files (`components/sections/BeyondTheCode.tsx`,
    `pnpm-workspace.yaml`) remain untouched.

---

## Verification — last run on this tree

```bash
npm test          # 54/54 pass
npx tsc --noEmit  # clean (0 errors)
npm run build     # succeeds, 18 Contentlayer docs, all 17 project routes prerendered
```

Chrome CDP live verification confirmed `/models/gung.glb` loads HTTP `200`,
360° drag-spin + cursor head-tracking work in both Version A and Version B
(Light & Night), all 20 Liquid-Glass pills carry `.glass-pill-shadow`, zero-jitter
repulsion moves all neighbors including `hero` and resets cleanly to `(0, 0)`
on grid leave, Option B measures `78%` stage / `174px` Bento peek on `1440×900`
(`390/390` mobile zero overflow), and `0` console/page errors.

Local dev server: running at `http://localhost:3001` (`pnpm --config.verify-deps-before-run=false run dev -p 3001`, leaving port 3000 free for `ada-penyu-web`).

---

## Still open

1. **Choose winning layout (`A · Bento` vs `B · Stage`):** Once Gung picks a
   winner on `http://localhost:3001`, remove the floating compare switcher pill.
2. **Real photos / screenshots for placeholder exhibits:** Replace architectural
   placeholders (`WordCatch`, `VirtualButton`, `Albert`, `Sea Turtle Photo-ID`)
   via `/admin` when clean visuals are ready.
3. **Phase 05 & Phase 06** remain gated in `ROADMAP.md`.
