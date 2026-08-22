# Digital Museum Hero Implementation Plan

> **Approved revision — August 15, 2026:** Tasks describing a marble bust, cobalt/acid palette, decorative columns, or whole-card dragging are superseded. Current implementation requirements live in `docs/product/PORTFOLIO_PRD.md`, `docs/product/DESIGN_SYSTEM.md`, and `docs/product/SKILL_PIPELINE.md`: generate a transparent fragmented Ionic pillar, make the pillar become Chapter 02's drafting frame through purposeful parallax, and replace whole-card dragging with a Featured Project Explorer controlled by the archive tray.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current photo-led Chapter 01 with a high-contrast Greek-marble digital-museum entrance while preserving and visually integrating the existing Chapter 02 carousel.

**Architecture:** Keep the existing `IntroPortal` → `HeroWorkbench` → `ExperimentRail` page structure. Replace only the hero asset, hero markup, and the GSAP choreography; preserve carousel data and behavior, then apply a narrow archive-surface styling pass around it. The generated bust is a single transparent raster asset consumed through `next/image`.

**Tech Stack:** Next.js 14, React 18, TypeScript, CSS, `next/image`, GSAP, `@gsap/react`, ScrollTrigger, built-in ImageGen, Node test runner, in-app browser QA.

**Spec:** `docs/superpowers/specs/2026-08-14-digital-museum-hero-design.md`

## Global Constraints

- Preserve the existing Chapter 02 carousel data, manual controls, project links, and drag/scroll behavior.
- Do not use a personal photograph in Chapter 01.
- Palette is exactly cobalt `#2947FF`, bone `#F1F0E8`, carbon `#0B0C0C`, acid lime `#D8FF3E`, and functional blueprint `#2444D8`.
- No gradients, grain overlays, glassmorphism, ornamental Greek props, autoplay, WebGL, video, or continuous animation.
- Desktop motion may pin and scrub; mobile motion must be unpinned; reduced motion must be static.
- Do not republish until the user approves both visual checkpoints.

---

### Task 1: Generate and validate the museum artifact

**Files:**
- Create: `public/images/artifacts/marble-maker-bust-v1.png`
- Inspect only: `components/portfolio/IntroPortal.tsx`

**Interfaces:**
- Consumes: the hero slot defined by `.intro-portrait-shell` and the specification's art direction.
- Produces: `/images/artifacts/marble-maker-bust-v1.png`, a transparent portrait-oriented raster used by `IntroPortal`.

- [ ] **Step 1: Measure the current hero slot**

Record the desktop and mobile rendered bounds of `.intro-portrait-shell`. The target asset must preserve a complete head-and-shoulders silhouette at both sizes and include at least 8% transparent margin around the marble fragment.

- [ ] **Step 2: Generate the asset with built-in ImageGen**

Use this normalized prompt:

```text
Use case: stylized-concept
Asset type: transparent hero specimen for a high-contrast technical museum portfolio
Primary request: one original fragmented ancient Greek marble bust representing a mythic engineer and maker
Scene/backdrop: genuinely transparent background; no environment or pedestal
Subject: adult masculine classical bust, head and upper shoulders, focused expression, short curled beard and wavy hair, broken shoulder edges, one restrained cobalt restoration seam; fictional artifact, not a copy of a known statue
Style/medium: museum-grade 3D scan render of white Pentelic marble, fine stone pores, chisel marks, small age fractures, sharp silhouette
Composition/framing: centered three-quarter view, complete head and shoulder fragment visible, portrait orientation, generous transparent margin
Lighting/mood: hard gallery light from upper left, deep charcoal self-shadows, bright white highlights, monumental and technical
Constraints: true transparency; no text, watermark, frame, columns, laurel, clothing, armor, extra objects, neon, gradient, colored background, or human skin
Avoid: Greek cosplay, vaporwave, cyberpunk, fragrance advertising, soft beige editorial mood, identifiable existing sculpture
```

- [ ] **Step 3: Inspect the generated asset**

Verify transparency, silhouette integrity, marble texture, shadow contrast, absence of unwanted props/text, and uniqueness. Reject the image if it resembles Michelangelo's David or another identifiable sculpture.

- [ ] **Step 4: Save the selected asset**

Copy the selected generated file to `public/images/artifacts/marble-maker-bust-v1.png` without overwriting another asset.

- [ ] **Step 5: Commit the asset checkpoint**

```bash
git add public/images/artifacts/marble-maker-bust-v1.png
git commit -m "asset: add marble maker museum specimen"
```

---

### Task 2: Define and test the archive content contract

**Files:**
- Modify: `lib/portfolio-content.ts`
- Modify: `lib/portfolio.test.ts`

**Interfaces:**
- Produces: `ARCHIVE_HERO_CONTENT` with `collection`, `artifactId`, `discipline`, `location`, `status`, `thesis`, `scrollCue`, `alt`, and `assetPath` string fields.
- Consumes: nothing beyond static copy approved in the design specification.

- [ ] **Step 1: Write the failing test**

Add this test before creating the constant:

```ts
test("archive hero content uses the approved museum identity", () => {
	assert.equal(ARCHIVE_HERO_CONTENT.collection, "ARCHIVE OF APPLIED INTELLIGENCE");
	assert.equal(ARCHIVE_HERO_CONTENT.artifactId, "GF–A01");
	assert.equal(ARCHIVE_HERO_CONTENT.assetPath, "/images/artifacts/marble-maker-bust-v1.png");
	assert.match(ARCHIVE_HERO_CONTENT.alt, /white-marble bust/i);
});
```

- [ ] **Step 2: Run the test and confirm the expected failure**

Run: `npm test`

Expected: FAIL because `ARCHIVE_HERO_CONTENT` is not exported.

- [ ] **Step 3: Implement the minimal typed constant**

```ts
export const ARCHIVE_HERO_CONTENT = {
	collection: "ARCHIVE OF APPLIED INTELLIGENCE",
	artifactId: "GF–A01",
	discipline: "COMPUTER ENGINEERING / ROBOTICS",
	location: "BALI, INDONESIA",
	status: "ACTIVE EXPERIMENT",
	thesis: "Systems built to perceive, decide, and act.",
	scrollCue: "Enter the collection",
	alt: "Fragmented white-marble bust representing engineering craft.",
	assetPath: "/images/artifacts/marble-maker-bust-v1.png",
} as const;
```

- [ ] **Step 4: Run the complete test suite**

Run: `npm test`

Expected: all tests PASS.

- [ ] **Step 5: Commit the content contract**

```bash
git add lib/portfolio-content.ts lib/portfolio.test.ts
git commit -m "test: define digital museum hero content"
```

---

### Task 3: Replace the photo hero with the museum specimen

**Files:**
- Modify: `components/portfolio/IntroPortal.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `ARCHIVE_HERO_CONTENT` and `/images/artifacts/marble-maker-bust-v1.png`.
- Produces: scoped elements `.archive-specimen`, `.archive-scan`, `.archive-catalog`, `.archive-rule`, and `.archive-status` for Task 4's timeline.

- [ ] **Step 1: Replace profile-specific markup**

Remove the `me-big.png` portrait and `pixel.png` image from `IntroPortal`. Keep the semantic `h1`, then render one `next/image` using `ARCHIVE_HERO_CONTENT.assetPath` and `ARCHIVE_HERO_CONTENT.alt`.

- [ ] **Step 2: Add real catalog metadata**

Render the collection, artifact ID, discipline, location, status, thesis, and scroll cue from `ARCHIVE_HERO_CONTENT`. Use definition-list semantics for label/value pairs where appropriate. Decorative scan rules must use `aria-hidden="true"`.

- [ ] **Step 3: Establish the static composition**

Implement these layout rules in `app/globals.css`:

```css
.intro-pin { background: #2947ff; color: #f1f0e8; }
.archive-specimen { position: absolute; width: clamp(330px, 40vw, 650px); }
.archive-specimen img { object-fit: contain; filter: contrast(1.08); }
.archive-catalog { color: #0b0c0c; font-family: var(--font-mono); }
.archive-status { background: #d8ff3e; color: #0b0c0c; }
```

Use sharp or minimally rounded geometry. The bust may overlap the wordmark, but must not obscure both words simultaneously.

- [ ] **Step 4: Implement mobile composition**

At widths below 900px, keep the entire bust visible, stack catalog metadata beneath the collection label, and remove absolute-positioned annotations that could overflow. Maintain at least 16px edge clearance and a 44px scroll cue target when interactive.

- [ ] **Step 5: Run static verification**

Run: `npm test && npx tsc --noEmit`

Expected: all tests PASS and TypeScript exits with code 0.

- [ ] **Step 6: Capture checkpoint one**

Use the in-app browser at desktop and 390px mobile widths. Capture the top viewport only and compare it against the specification. Present both captures to the user. Do not continue to motion or Chapter 02 styling until the user approves checkpoint one.

- [ ] **Step 7: Commit checkpoint one after approval**

```bash
git add components/portfolio/IntroPortal.tsx app/globals.css
git commit -m "feat: turn portfolio entrance into a digital museum"
```

---

### Task 4: Choreograph the museum-to-archive transition

**Files:**
- Modify: `components/portfolio/IntroPortal.tsx`
- Modify: `app/globals.css`
- Test: `lib/portfolio.test.ts`

**Interfaces:**
- Consumes: existing `getIntroMotionProfile()` result: `"static" | "gentle" | "immersive"`.
- Produces: one scoped GSAP timeline that transitions Chapter 01 into Chapter 02 without changing page structure.

- [ ] **Step 1: Extend the motion-profile test first**

Assert that reduced motion remains `"static"`, compact remains `"gentle"`, and desktop remains `"immersive"`. Run `npm test` and confirm the test fails only if the current behavior does not meet this contract; if it already passes, do not alter the utility and treat the existing test as the locked behavioral contract.

- [ ] **Step 2: Replace portrait selectors in the scoped timeline**

Use `.archive-specimen`, `.archive-scan`, `.archive-catalog`, and `.archive-rule`. Keep `useGSAP({ scope: rootRef })`, `gsap.matchMedia()`, and automatic cleanup.

- [ ] **Step 3: Implement the immersive desktop sequence**

Create one timeline with:

```ts
scrollTrigger: {
	trigger: rootRef.current,
	start: "top top",
	end: "+=145%",
	pin: pinRef.current,
	scrub: 0.9,
	anticipatePin: 1,
}
```

Sequence: open the scan aperture; rotate the bust from approximately `-3deg` to `4deg`; scale from `1` to no more than `1.08`; move catalog labels along measured axes; fade the scan rule; transition the field from cobalt to bone; reduce specimen opacity; reveal the existing Chapter 02 label. Animate transforms and opacity only except for the single background-color handoff.

- [ ] **Step 4: Implement gentle and static profiles**

For `"gentle"`, reveal the specimen and catalog with a short opacity/translate sequence and no pin. For `"static"`, return before creating any animation and ensure CSS shows the complete final composition.

- [ ] **Step 5: Verify lifecycle and motion constraints**

Confirm selectors are scoped, no ScrollTrigger markers remain, the pinned element itself is not transformed, and `media.revert()` cleans up all triggers.

- [ ] **Step 6: Run verification**

Run: `npm test && npx tsc --noEmit && npm run build`

Expected: tests PASS, types PASS, production build succeeds.

- [ ] **Step 7: Commit the motion sequence**

```bash
git add components/portfolio/IntroPortal.tsx app/globals.css lib/portfolio.test.ts
git commit -m "feat: choreograph museum archive transition"
```

---

### Task 5: Integrate Chapter 02 as an archive tray without rebuilding it

**Files:**
- Modify: `components/portfolio/HeroWorkbench.tsx`
- Modify: `components/portfolio/ExperimentRail.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: existing project arrays, selected-project state, rail scroll logic, previous/next controls, and project hrefs.
- Produces: archive labels and styling only; no new carousel state machine.

- [ ] **Step 1: Preserve behavior before changing presentation**

Record the current selected project, previous/next behavior, horizontal rail scroll, and project link destinations. Do not change data sources, state shape, button handlers, or link paths.

- [ ] **Step 2: Replace decorative language with catalog language**

Use `SELECTED SYSTEMS / ARCHIVE TRAY`, concise exhibit IDs derived from the existing project index, and discipline labels already present in project data. Do not invent achievements or metrics.

- [ ] **Step 3: Apply the archive-surface styling pass**

Keep rectangular project frames, thin carbon rules, bone captions, black image wells, and lime controls. Remove any remaining soft card treatment that conflicts with the museum language. Do not add autoplay, pagination dots, extra floating controls, or a second carousel.

- [ ] **Step 4: Verify carousel behavior**

At desktop and mobile widths, test previous/next buttons, touch/trackpad horizontal scrolling, focus visibility, and at least two project links. Confirm controls remain at least 44px.

- [ ] **Step 5: Capture checkpoint two**

Capture: the middle of the hero transition, Chapter 02 desktop, and Chapter 02 mobile. Present all three to the user and wait for approval before publishing.

- [ ] **Step 6: Commit checkpoint two after approval**

```bash
git add components/portfolio/HeroWorkbench.tsx components/portfolio/ExperimentRail.tsx app/globals.css
git commit -m "style: frame selected systems as an archive tray"
```

---

### Task 6: Accessibility, performance, and production verification

**Files:**
- Modify only if findings require fixes: `components/portfolio/IntroPortal.tsx`
- Modify only if findings require fixes: `components/portfolio/ExperimentRail.tsx`
- Modify only if findings require fixes: `app/globals.css`
- Update: `frontend-audit.md`

**Interfaces:**
- Consumes: approved Chapter 01 and Chapter 02 implementation.
- Produces: verified production build and an evidence-backed audit update.

- [ ] **Step 1: Run automated checks**

Run: `npm test && npx tsc --noEmit && npm run build`

Expected: all tests pass, TypeScript exits 0, and the Next.js production build succeeds.

- [ ] **Step 2: Run browser interaction checks**

Verify navigation destinations, scroll transition, carousel controls, keyboard focus order, project links, reduced-motion rendering, 390px mobile layout, and absence of page-level horizontal overflow.

- [ ] **Step 3: Review accessibility evidence**

Check meaningful image alt text, decorative `aria-hidden` treatment, semantic heading order, 44px controls, visible focus, and text contrast. Record that this is WCAG-informed review, not certification.

- [ ] **Step 4: Review performance evidence**

Confirm the bust uses `next/image`, responsive `sizes`, a single priority hero asset, and no continuous animation. Run a Core Web Vitals trace only if the Chrome DevTools performance backend is available; otherwise state the limitation and do not claim metric values.

- [ ] **Step 5: Update the audit report**

Document evidence, fixes, remaining limits, and screenshot paths in `frontend-audit.md`.

- [ ] **Step 6: Commit verification fixes and documentation**

```bash
git add components/portfolio/IntroPortal.tsx components/portfolio/ExperimentRail.tsx app/globals.css frontend-audit.md
git commit -m "chore: verify digital museum portfolio experience"
```

---

### Task 7: Republish only after final approval

**Files:**
- Reuse: `.openai/hosting.json`
- Rebuild: ignored `out/` and `dist/` artifacts

**Interfaces:**
- Consumes: user-approved commit and existing private Sites project.
- Produces: a new private production version at the existing portfolio URL.

- [ ] **Step 1: Confirm explicit publish approval**

Do not publish from checkpoint screenshots alone. Ask the user to approve the final Chapter 01–02 result and confirm republishing.

- [ ] **Step 2: Build the static deployment artifact**

Run the verified static export path, regenerate project-detail HTML, stage the lightweight `sites-worker.js`, and validate `/`, `/projects`, `/contact`, two project-detail routes, `/api/views`, and `/api/incr` locally.

- [ ] **Step 3: Push the exact source state**

Commit and push the approved source to the existing Sites source repository using a short-lived per-command credential. Do not persist or display credentials.

- [ ] **Step 4: Save and deploy a new private version**

Package with the Sites helper, save the version against the pushed commit SHA, deploy privately, and poll until success or a concrete failure.

- [ ] **Step 5: Open and report the deployed site**

Open the exact successful production URL in the Codex browser tab and report the existing public-facing link without exposing internal IDs or archive paths.
