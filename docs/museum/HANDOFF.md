# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-12-04.

## Branches & Live State (`main` = `a-stage`)

Four remote branches exist on `origin`:
- **`main`** (fast-forwarded from `a-stage`): live production portfolio.
- **`a-stage`**: active corporate/agency asymmetric 12-column Bento branch.
- **`b-stage`**: standalone artifact branch preserving the 80/20 Senbuzy Stage → 3-column Bento composition (`d6e364c`).
- **`fallback`**: pre-session rollback snapshot (`0bff106`).

### What is shipped on `/` & supporting routes

- **Original Asymmetric 12-Col Bento (`SimplePortfolio.tsx`):**
  - **Row 1 (`7+5`, `#mobile-home`):** Borderless F-pattern Hero (two separate inline non-floating 4-layer `GlassPill` capsules on the left — `GfMark` + live `Bali` WITA clock, and `Projects` (`/projects` full-page directory) / `Experience` smooth-scroll links — paired with the original `h-10 w-[76px]` sliding Sun/Moon `GlassPill` switch on the right; 3-line kinetic H1; `From` + `Apple Academy` & `ITS Computer Eng.` credential badges using official crest `public/images/logos/its-seal.png`; focused `Copy email` & `adapenyu.com ↗` Liquid-Glass CTAs without redundant GitHub/LinkedIn) paired with the **360°-rotatable PBR clay 3D bust** (`public/models/gung.glb`).
  - **Row 2 (`8+4`):** Dark studio flagship **AdaPenyu** card (MacBook Pro + foreground Titanium iPhone + `Nikoi trial · 233 tests`) + Light/Night adaptive **In the press** card (`#FFFFFF` / `dark:bg-[#161616]`, `detikINET ↗`, `kumparanTEKNO ↗`, `SuaraGarut.ID ↗`).
  - **More projects CTA:** `Show all projects (17) ↗` redirects directly to `/projects`.
  - **Clickable `Experience.` Bento card expansion:** Clicking any row lifts it into a `rounded-[28px]` `#FFFFFF` / `dark:bg-[#161616]` studio card with `01`/`02` 2-column editorial highlights and 4-layer Liquid-Glass `GlassPill` shipped-work shortcuts.
- **Rigged Matte-Clay 3D Bust with Eye Rig & Blendshapes (`public/models/gung.glb` + `Gung3DBustCanvas.tsx`):**
  - Sculpted matte-clay bust (`3.77 MB`, selectively Taubin-smoothed skin/shoulders with sharp hair locks, glasses frames, ears/AirPods) upgraded with:
    - Separate glossy porcelain `LeftEye` & `RightEye` GLTF nodes (`roughness: 0.07`, 512×512 deep espresso-brown iris texture) nested behind carved recessed sockets and curved semi-transparent blue-violet AR `GlassesLenses`.
    - Sculpted matte-clay `ClayEyelids` with **6 glTF morph targets** (`eyeBlinkLeft`, `eyeBlinkRight`, `eyeLookUpLeft/Right`, `eyeLookDownLeft/Right`) plus **5 head facial morph targets** (`browInnerUp`, `mouthSmileLeft/Right`, `cheekSquintLeft/Right`) via sparse glTF accessors.
    - Vestibulo-ocular eye lead, micro-saccades, natural random/double blinking, nose-bridge cross-eye convergence, and hover smile driven in `Gung3DBustCanvas.tsx` (also stays compatible with `SkeletonUtils.clone` Avaturn T2 / In3D exports).
- **Dynamic Multi-Device AdaPenyu Flagship Bento Stage (`AdaPenyuBentoStage.tsx`):**
  - 3-scene deterministic 12s Apple-Keynote-style loop (`01 Photo-ID` camera scan → verified match, `02 H3 Map` iPhone→Mac sync beam + H3 clusters + live map pins, `03 Offline Sync` sightings highlight + iOS catalogue) driven by a single `rAF` clock + Framer Motion `useMotionValue`, pausing cleanly offscreen (`IntersectionObserver`) and honoring `prefers-reduced-motion`.
- **Full-Page Projects Directory (`/projects`, `SimpleProjectsPage.tsx`):**
  - Dedicated Light/Night full-page archive matching `/` (`← GF. Home` Liquid-Glass pill, sliding Sun/Moon switch, live search, discipline filters, 3-column grid of all 17 projects, and `ProjectSheet` with full Technical Case Study + `?project=<slug>` URL sync).
  - **Row 3 (`4+4+4`):** Equal-height verified trio — **Botcil / Buddy**, Light/Night **Dodoro**, Light/Night **Spam Check** (`97.7%`).
  - **Row 4 (`6+6`):** Equal-height clean studio placeholders (**WordCatch**, **VirtualButton**) ready for final screenshots.
  - **Zero-jitter neighbor-repulsion physics:** `<BentoPhysicsItem>` static outer hit-zones wrapping animated inner layers (`spring(300, 25)`).
- **In-Page Case Studies via `ProjectSheet` (`/?project=<slug>`):**
  - Clicking any project card opens `ProjectSheet` and syncs the browser URL query (`/?project=<slug>`) with `popstate` Back/Forward navigation so every project works as a shareable single-page sub-view on `/`.
  - Server entry (`app/page.tsx`) sanitizes each project's `.mdx` body via `sanitizeProjectMdxBody()` (`lib/project-markdown.ts`), and `ProjectSheet` renders a **Technical Case Study** section parsing headings, paragraphs, inline code/bold/links, bullet lists, and GFM tables cleanly in both Light & Night modes.
- **Chronological, Clickable `Experience.` Timeline (`SimplePortfolio.tsx` + `lib/portfolio-content.ts`):**
  - Strictly ordered reverse-chronologically:
    1. `iOS Developer` — `Apple Developer Academy @ BINUS` (`Mar – Nov 2026`, `AppleMark`)
    2. `Laboratory Assistant` — `MIOT Lab, ITS` (`2025 – Present`, `public/images/logos/miot-lab.png`)
    3. `International Relations & Events` — `AIESEC in Surabaya` (`2024 – 2025`, `AiesecEmblem`)
    4. `Computer Engineering` — `Institut Teknologi Sepuluh Nopember` (`2023 – 2027`, `public/images/logos/its-seal.png`)
  - Compact single-line rows by default for 8–12s skimming; clicking any row expands a smooth accordion drawer with verified highlights and clickable related project chips that open `ProjectSheet` directly.
- **Preserved Legacy / Owner Routes:**
  - Creative Digital Museum (`IntroPortal`, `ClawdeliusMaximoules`, `ExhibitColonnade`, `ArchiveGateway`) remains accessible via `/?mode=creative` and `/projects`, `/projects/[slug]`, `/contact`.
  - `/admin` (`app/admin/page.tsx`, `AdminDashboard.tsx`) provides full local CRUD over `content/projects/*.mdx` + `/api/admin/upload` (note: local filesystem writes apply to local authoring before `git push`; Cloudflare runtime is read-only).
- Protected files (`components/sections/BeyondTheCode.tsx`, `pnpm-workspace.yaml`) remain untouched.

---

## Verification — latest run

```bash
./node_modules/.bin/rome check --apply ...  # clean
npm test                                    # 55/55 pass
npm run build                               # clean, 18 Contentlayer docs, 32 static pages
npx tsc --noEmit                            # clean (0 errors)
```

Headless Chrome CDP QA verified on `http://localhost:3001`:
- Desktop `1440×900` Light Mode hero (`ITS Computer Eng.` pill, `0px` horizontal overflow).
- Chronological `Experience.` rows with org-matched real logos (`Apple`, `MIOT Lab`, `AIESEC`, `ITS`) + expanded accordion panel and related project chips.
- `ProjectSheet` rendering parsed MDX **Technical Case Study** + **Holdout Benchmarks** table in Light & Night modes, plus `?project=<slug>` URL synchronization (`/?project=on-device-spam-check`, `/?project=ada-penyu`, cleanup back to `/` on close).
- Mobile `390×844` viewport (`0px` overflow, `0` console exceptions, `0` broken images after scroll).

Local dev server: `http://localhost:3001` (`pnpm --config.verify-deps-before-run=false run dev -p 3001`, keeping port `3000` free for `ada-penyu-web`).

---

## Still open

1. **Swap in final screenshots/assets:** Replace the clean studio placeholders for `WordCatch`, `VirtualButton`, `Albert`, `Sea Turtle Photo-ID`, and other archive projects via `/admin` once final assets are supplied.
2. **Optional `/admin` upgrade:** If remote browser publishing in production is wanted later, back `/api/admin/*` with GitHub REST API commits or Cloudflare R2/KV instead of local disk writes.
3. **Phase 05 & Phase 06** remain gated in `ROADMAP.md`.
