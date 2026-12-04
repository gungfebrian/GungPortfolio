# Simple Mode — Design System & 3D Architecture Spec

**Status:** Implemented & verified (Dual-Version comparison live: `A · Bento` vs `B · Stage`).  
**Scope:** Default Simple portfolio (`/`). Creative Museum (`/?mode=creative`)
stays governed by [`CONCEPT.md`](CONCEPT.md) and [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

---

## 1. Core Laws (Anti-AI-Slop & 8–12s Recruiter Rule)

1. **Visuals louder than text (80 / 20 rule).** Every bento card must be
   `>= 75–85%` visual (3D canvas, hardware device mockup, or tactile switch) and
   `<= 20%` text.
2. **Hard word budget.**
   - Project card title: `1–3 words`.
   - Project card subtitle: `<= 6 words`, **single line** (never wraps to 2 lines).
   - Floating glass chips per card: **max 1** (top-right, `<= 2 words`).
   - **Zero** eyebrow taglines, **zero** paragraphs on the homepage, **zero**
     tech-stack keyword pill walls.
3. **Zero raw photos of Gung.** Do not render `/images/profile/me-big.png`,
   `gung1.png`, or `Untitled.png` anywhere in Simple mode. Identity is
   represented by **3D Gung** (real WebGL 3D bust).
4. **Dousanmiao surface language, Gung's own composition.**
   - **Keep** Dousan's tactile surface grammar: `#F0F0F0` ↔ `#000000` canvas,
     `#FFFFFF` ↔ `#161616` `rounded-[32px]` cards, `#F3F3F3` ↔ `#141414` insets,
     specular Liquid-Glass pills (`dousan-glass.css`), 5-layer bottom viewport
     blur, borderless desktop (no top navbar), neighbor-repulsion spring physics,
     Night Mode, and full-screen slide-up `ProjectSheet` drawer.
   - **Drop** Dousan's cloned signature widgets (`AboutOrbitCard` photo card,
     `FlightRouteCard` `SUB → DPS`, `BraunExperienceRuler`, standalone
     `BaliClockCard`) so the site is unmistakably Gung's — never a straight copy.
5. **10-second recruiter scan path.**
   - **0–3s:** Eye locks onto **3D Gung** (live WebGL bust with cursor-tracking
     eyes & face stickers) + 4-word kinetic hero (`Hi, I’m Gung. / I build iOS
     apps & vision systems.`) + **AdaPenyu iPhone & MacBook** right beside it.
   - **3–8s:** Scan 4 hardware mockups (`WordCatch` iPad, `Spam Check` iPhone,
     `Dodoro` iPhone, `VirtualButton` ESP32) + Press bar (`detikINET`,
     `kumparanTEKNO`, `SuaraGarut.ID`).
   - **8–12s:** Glance 4 single-line `Experience.` rows + 1-click `Copy email` /
     `GitHub ↗`. Target total desktop height: **`<= 2900px`** (tight, zero filler).

---

## 2. Tokens (Single Source of Truth for Simple Mode)

| Role | Light Mode | Night Mode | Notes |
|---|---|---|---|
| Canvas ground | `#F0F0F0` | `#000000` | Synced to `body` & `localStorage("gung-theme")` |
| Card surface | `#FFFFFF` | `#161616` | `rounded-[32px]` desktop, `rounded-3xl` mobile |
| Inset hardware well | `#F3F3F3` | `#141414` | `rounded-2xl` |
| Hairline ring | `black/[0.05]` | `white/10` | Tailwind 3.3 safe opacity modifiers only |
| Primary ink | `#121212` | `#FFFFFF` | `Plus Jakarta Sans` (`font-jakarta`) |
| Muted ink | `#666666` | `#9E9E9E` | Single-line subtitles & timestamps |
| Live / press accent | `#3DDC84` | `#3DDC84` | Emerald glass pill (`detikINET ↗`) + live dot |
| Secondary credential pill | `#AABFFF` | `#AABFFF` | Single tilted `ITS` pill (`#121212` ink) |
| Studio 3D stage ground | `#DCE1D6 → #EAE6DA` | `#171C19 → #101211` | Sen-inspired sage/warm-sand studio lighting |

- **Typography:** `Plus Jakarta Sans` ONLY. Sentence case everywhere. **Zero**
  all-caps headings, **zero** monospace UI chrome, **zero** condensed fonts.
- **Spacing scale:** Strict `4px / 8px` multiples (`4, 8, 12, 16, 24, 32, 48, 64` px).
- **Concentric radii:** Card `32px` → Inset `20px` / `16px` → Device bezel `32px` →
  Inner screen `24px` → Pills `9999px`.

---

## 3. Layout Architecture (3-Column Borderless Bento)

No desktop top navbar. Mobile (`< 1024px`) gets only a whisper-minimal top row
(`GF` mark + compact Night Mode glass toggle) and the floating Liquid-Glass
bottom dock (`Home`, `Work`, `Experience`, `Contact`).

```text
Desktop 3-Column Bento (max-w-[1440px], gap-8, neighbor-repulsion physics)

┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│  [AdaPenyu — iOS]    │  │  [3D GUNG BUST]      │  │  [Night Mode Switch] │
│  Tall iPhone mockup  │  │  Live Three.js WebGL │  │  Flashlight hover    │
│  ios-match.webp      │  │  Eye tracking +      │  ├──────────────────────┤
│  1 chip: Nikoi trial │  │  cross-eye +         │  │  [AdaPenyu — Mac]    │
│                      │  │  cheek stickers      │  │  Dark MacBook Pro    │
│                      │  │  (sen-3d-resume DNA) │  │  mac-overview.webp   │
├──────────────────────┤  ├──────────────────────┤  │  1 chip: 233 tests   │
│  [WordCatch]         │  │  Borderless Hero     │  ├──────────────────────┤
│  Space-Black iPad    │  │  Hi, I’m Gung.       │  │  [VirtualButton]     │
│  1 chip: 60 FPS      │  │  I build iOS apps    │  │  ESP32 dot-grid +    │
│                      │  │  and vision systems. │  │  BLE live controller │
├──────────────────────┤  │  Alumnus [] [ITS]   │  │  1 chip: CoreBLE     │
│  [Dodoro]            │  │  [Copy][GitHub][Web] │  ├──────────────────────┤
│  Titanium iPhone     │  ├──────────────────────┤  │  [Live · Bali WITA]  │
│  1 chip: SwiftUI     │  │  [Press — Inverted]  │  │  Compact single-bar  │
│                      │  │  detikINET · kumparan│  │  status + local time │
│                      │  │  SuaraGarut.ID       │  └──────────────────────┘
│                      │  ├──────────────────────┤
│                      │  │  [Spam Check]        │
│                      │  │  Titanium iPhone     │
│                      │  │  97.7% + Safe rows   │
│                      │  │  1 chip: Core ML     │
└──────────────────────┘  └──────────────────────┘

Below Bento (compact, scroll-revealed):
  1. More projects — 3 cards initially + filter pills + "Show all (17)" glass pill
  2. Experience. — 4 crisp rows with scroll-linked vertical progress rail + bespoke SVG emblems
  3. Minimal footer — gunkfebrian@gmail.com + 3 circular glass icon pills
```

**Why this beats both previous versions:**
- Preserves the exact visual rhythm, card polish, Night Mode, Liquid-Glass, and
  neighbor-repulsion feel that worked on `dousanmiao.com`.
- Replaces Dousan's 4 cloned personal widgets (`About me`, `SUB→DPS`, `Braun
  Ruler`, `Bali Clock`) with **1 unmistakable focal centerpiece: 3D Gung**,
  cutting ~600px of vertical clutter and removing copyright/copycat overlap.
- All 3 columns finish cleanly aligned at the bottom baseline.

---

## 4. 3D Gung Specification (`Gung3DBust.tsx` — Senbuzy DNA)

Built on our already-installed `three@0.160.0` + `@react-three/fiber@8.15.19` +
`@react-three/drei@9.99.0` (MIT mechanics adapted from `dayinji/sen-3d-resume`,
**zero** 4.1 MB HDRI download — uses 0 KB procedural `<Environment><Lightformer />`
and `<Canvas frameloop="always">` paused cleanly when off-screen or reduced-motion).

### Interactive Mechanics (from `sen-3d-resume`)
1. **Real-time eye tracking + cross-eye Easter egg:** Both 3D eyeballs track
   the cursor smoothly (`maxYaw: 15°`, `maxPitch: 8°`, slerp `0.44`) and
   converge inward (`cross-eye`) when the cursor hovers over the bridge of his
   glasses.
2. **Focus-locked orbital camera parallax:** Cursor orbits the narrow telephoto
   camera (`26°` FOV) `±6°` around Gung's face anchor without shifting his face
   off-center, plus gentle drag-to-rotate (`±25°`) with spring return.
3. **Studio lighting & mood:** ACESFilmic tone mapping, warm peach key light
   (`#ffd9c6`), cool rim fill (`#9fc6ff`), subtle corner `+` viewfinder marks
   (`23mm · f/1.4`), adaptive Light/Night studio background.
4. **Die-cut face/cheek stickers mapped in 3D:** Clean minimal decals positioned
   playfully on cheek/temple/collar (`Swift`, ``, `AdaPenyu` turtle mark) —
   never blocking eyes or looking cluttered.

### 3D Mesh Pipeline (Choose Before Coding — Zero Primitive Slop!)
We will wire `Gung3DBust.tsx` with an automatic **`public/models/gung.glb`**
loader (matching Sen's `/eye/i` auto-rigging so any stylized `.glb` dropped
into `public/models/gung.glb` instantly inherits eye-tracking, lighting, and
orbital parallax). For the initial live 3D model, pick one of two options:

- **Option 1 (Fastest & Cleanest Stylized 3D — Recommended Now):** Build a
  bespoke high-subdivision **stylized clay/vinyl-toy 3D bust of Gung** directly
  in Three.js (smooth organic sculpted head & jawline, dark fluffy hair tufts,
  glossy thin black eyeglasses with reflective glass lenses, separate 3D
  eyeballs with iris + cornea highlight that track & cross-eye, white collar +
  batik accent, curved 3D cheek stickers) — loads in `<150ms` with **0 KB**
  external model downloads, and automatically swaps to `public/models/gung.glb`
  whenever you export a custom Blender / Ready Player Me / Avaturn / Tripo3D
  bust.
- **Option 2 (Custom `.glb` from Selfie First):** You export a free stylized
  `.glb` bust from **Avaturn** / **Ready Player Me** / **Tripo3D** (or Blender)
  and place it at `public/models/gung.glb`; we wire `Gung3DBust.tsx` directly
  to that `.glb` with Senbuzy's exact eye-mesh tracking, orbital parallax,
  lighting, and 3D cheek stickers.

---

## 5. Iconography Standard (`BrandIcons.tsx`)

No bad, blurry, or generic placeholder icons anywhere on the site:
- **Zero Unicode ``** → bespoke `<AppleMark />` SVG.
- **Zero raw text-in-boxes (`ITS`, `B.Eng`, `AI`)** → bespoke `20×20` optical
  SVG marks (`AppleMark`, `MiotEmblem`, `ItsEmblem`, `AiesecEmblem`) in
  `Experience.`.
- **Crisp custom brand vectors:** `SwiftMark`, `CoreMLMark`, `VisionMark`,
  `BluetoothMark`, `Esp32Mark`, `SeaTurtleMark`, `GitHubMark`, `LinkedInMark`,
  `GfMark`.
- Consistent `1.75px` stroke weight for UI icons (`Sun`, `Moon`, `Mail`,
  `Check`, `X`, `ArrowLeft`, `ArrowRight`), filled geometry for brand marks.

---

## 6. Mandatory Auditor → Worker QA Loop

Every build pass must clear a **Visual Auditor** inspection via Chrome CDP
screenshots (`1440×900` Light, `1440×900` Night, `1440×900` 3D Eye-Track &
Repulsion Hover, Open `ProjectSheet` Light/Night, `390×844` Light/Night Mobile,
`320×568` overflow check, `/?mode=creative` `.dark` isolation check):

- [ ] **Visual-to-text ratio:** >= 75% visual on every card; 0 two-line card subtitles; 0 tech-stack tag walls.
- [ ] **3D Gung quality:** Smooth shading, crisp glasses, real cursor eye tracking, zero ugly primitive seams, zero raw cutout photo anywhere.
- [ ] **Icon audit:** Zero text-box emblems, zero tofu glyphs, crisp alignment in both Light & Night modes.
- [ ] **Contrast & alignment:** All 3 columns aligned at bottom, `detikINET ↗` emerald pill crisp in both Light & Night, zero truncated text (`...`).
- [ ] **Runtime health:** `0` console errors, `0` broken images, `0px` horizontal overflow at `1440 / 390 / 320`, `rome check` + `tsc --noEmit` + `npm run build` + `npm test` all green.
