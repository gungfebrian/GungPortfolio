# Greek Engineering Museum Three-Chapter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved three-chapter homepage: a sketch-style Greek museum entrance, one curated featured exhibit with a gateway to `/projects`, and a long-scroll operating-system chapter.

**Architecture:** Preserve the existing `IntroPortal` → `SelectedSystemsChapter` homepage flow, simplify Chapter 02 to one immutable featured project, and add a focused `OperatingSystemChapter`. Store all approved copy and chapter metadata in `lib/portfolio-content.ts`; keep motion inside React-safe `useGSAP` scopes and use native scrolling with ScrollTrigger only.

**Tech Stack:** Next.js 14, React 18, TypeScript, `next/image`, GSAP 3.15, `@gsap/react`, ScrollTrigger, CSS, Node test runner, ImageGen, Playwright/browser QA.

**Spec:** `docs/superpowers/specs/2026-08-15-greek-museum-three-chapter-design.md`

## Global Constraints

- Approved homepage scope is Chapter 01, Chapter 02, and Chapter 03 only.
- Do not redesign `/projects`, project detail routes, contact, or later homepage chapters.
- Do not publish.
- Preserve `components/sections/BeyondTheCode.tsx`, `pnpm-lock.yaml`, and `pnpm-workspace.yaml`; do not stage or commit their owner changes.
- Preserve the existing `public/images/artifacts/ionic-pillar-specimen-v1.png`; add a versioned v2 asset.
- Palette is exactly obsidian `#07111A`, paper `#E8E1D2`, ink `#111820`, brass `#B3943E`, and drafting gray `#77766F`.
- No gradients, grain wallpaper, glassmorphism, new accent colors, canvas, WebGL, video, Simplex Noise, continuous animation, or autoplay.
- Do not add ScrollSmoother, Lenis, another smooth-scroll layer, another animation framework, or a state-management library.
- Use `useGSAP` with scoped selectors and cleanup. Animate transforms and opacity except for the single Chapter 01 background-color handoff.
- Pin only Chapter 01 and Chapter 03 on desktop. Mobile is unpinned; reduced motion is static.
- Support 390px width, 44px controls, semantic headings, visible focus, and no page-level horizontal overflow.
- Project content remains truthful and repository-backed.

## File Map

- Modify `lib/portfolio-content.ts`: hero asset metadata, homepage featured exhibit alias, Chapter 03 steps, and homepage chapter navigation.
- Modify `lib/portfolio.test.ts`: lock the new content and navigation contracts.
- Create `public/images/artifacts/ionic-elevation-study-v2.png`: transparent pencil-and-ink Ionic elevation.
- Modify `components/portfolio/IntroPortal.tsx`: Chapter 01 plate markup and Chapter 01→02 motion.
- Modify `components/portfolio/HeroWorkbench.tsx`: single featured exhibit with manual media inspection.
- Modify `components/portfolio/SelectedSystemsChapter.tsx`: remove homepage rail/state and add `/projects` museum gateway.
- Preserve `components/portfolio/ExperimentRail.tsx`: no longer rendered by the homepage; no deletion.
- Create `components/portfolio/OperatingSystemChapter.tsx`: Chapter 03 content and motion.
- Modify `components/portfolio/CreativeNav.tsx`: compact fixed chapter links and active chapter state on the homepage.
- Modify `app/page.tsx`: compose the three chapters and pass homepage navigation metadata.
- Modify `app/globals.css`: add one authoritative `Greek Engineering Museum — Chapters 01–03` section with responsive and reduced-motion rules.

---

### Task 1: Lock the homepage content contract

**Files:**
- Modify: `lib/portfolio-content.ts:1-96`
- Modify: `lib/portfolio.test.ts:10-66`

**Interfaces:**
- Produces: `HomepageChapter`, `OperatingSystemStep`, `HOMEPAGE_FEATURED_EXHIBIT`, `HOMEPAGE_CHAPTERS`, and `OPERATING_SYSTEM_STEPS`.
- Produces: revised `ARCHIVE_HERO_CONTENT.assetPath` and `ARCHIVE_HERO_CONTENT.alt`.
- Consumes: the existing `featuredExperiments` array; no project data is duplicated.

- [ ] **Step 1: Write failing content-contract tests**

Add the imports and tests below to `lib/portfolio.test.ts`:

```ts
import {
	ARCHIVE_HERO_CONTENT,
	HOMEPAGE_CHAPTERS,
	HOMEPAGE_FEATURED_EXHIBIT,
	OPERATING_SYSTEM_STEPS,
	featuredExperiments,
} from "./portfolio-content.ts";

test("archive hero uses the approved pencil elevation asset", () => {
	assert.equal(
		ARCHIVE_HERO_CONTENT.assetPath,
		"/images/artifacts/ionic-elevation-study-v2.png",
	);
	assert.match(ARCHIVE_HERO_CONTENT.alt, /pencil-and-ink Ionic column elevation/i);
});

test("homepage curates one featured exhibit without duplicating project data", () => {
	assert.equal(HOMEPAGE_FEATURED_EXHIBIT, featuredExperiments[0]);
	assert.equal(HOMEPAGE_FEATURED_EXHIBIT.title, "Sea Turtle Photo-ID");
	assert.equal(HOMEPAGE_FEATURED_EXHIBIT.href, "/projects/sea-turtle-photo-id");
});

test("homepage chapter navigation targets the approved three chapters", () => {
	assert.deepEqual(
		HOMEPAGE_CHAPTERS.map(({ id, href }) => [id, href]),
		[
			["01", "#entrance"],
			["02", "#featured-exhibit"],
			["03", "#operating-system"],
		],
	);
});

test("operating system follows the approved engineering loop", () => {
	assert.deepEqual(
		OPERATING_SYSTEM_STEPS.map(({ id, title }) => [id, title]),
		[
			["perceive", "Perceive"],
			["decide", "Decide"],
			["control", "Control"],
			["iterate", "Iterate"],
		],
	);
	assert.equal(new Set(OPERATING_SYSTEM_STEPS.map(({ index }) => index)).size, 4);
});
```

- [ ] **Step 2: Run the tests and verify the expected failure**

Run: `npm test`

Expected: FAIL because the new exports do not exist and the hero still points to v1.

- [ ] **Step 3: Add the typed content constants**

Add these types near `FeaturedExperiment`:

```ts
export type HomepageChapter = {
	id: "01" | "02" | "03";
	label: string;
	href: "#entrance" | "#featured-exhibit" | "#operating-system";
};

export type OperatingSystemStep = {
	id: "perceive" | "decide" | "control" | "iterate";
	index: "01" | "02" | "03" | "04";
	title: "Perceive" | "Decide" | "Control" | "Iterate";
	systemLabel: string;
	statement: string;
	annotation: string;
};
```

Update the hero fields:

```ts
alt: "Pencil-and-ink Ionic column elevation shown as an engineering archive plate.",
assetPath: "/images/artifacts/ionic-elevation-study-v2.png",
```

After `featuredExperiments`, add:

```ts
export const HOMEPAGE_FEATURED_EXHIBIT = featuredExperiments[0];

export const HOMEPAGE_CHAPTERS: readonly HomepageChapter[] = [
	{ id: "01", label: "Entrance", href: "#entrance" },
	{ id: "02", label: "Featured exhibit", href: "#featured-exhibit" },
	{ id: "03", label: "Operating system", href: "#operating-system" },
];

export const OPERATING_SYSTEM_STEPS: readonly OperatingSystemStep[] = [
	{
		id: "perceive",
		index: "01",
		title: "Perceive",
		systemLabel: "Signal acquisition",
		statement: "Turn physical signals into usable observations.",
		annotation: "Sensors / images / field conditions",
	},
	{
		id: "decide",
		index: "02",
		title: "Decide",
		systemLabel: "Reasoning layer",
		statement: "Reduce uncertainty into an explicit system choice.",
		annotation: "Models / thresholds / constraints",
	},
	{
		id: "control",
		index: "03",
		title: "Control",
		systemLabel: "Action layer",
		statement: "Translate decisions into reliable physical or interface action.",
		annotation: "Motion / feedback / interaction",
	},
	{
		id: "iterate",
		index: "04",
		title: "Iterate",
		systemLabel: "Evidence loop",
		statement: "Compare behavior with evidence and refine the system.",
		annotation: "Observe / test / adjust",
	},
];
```

- [ ] **Step 4: Run the complete unit suite**

Run: `npm test`

Expected: all tests PASS.

- [ ] **Step 5: Commit the content contract**

```bash
git add lib/portfolio-content.ts lib/portfolio.test.ts
git commit -m "test: define three-chapter museum content"
```

---

### Task 2: Generate the pencil architectural elevation

**Files:**
- Create: `public/images/artifacts/ionic-elevation-study-v2.png`
- Preserve: `public/images/artifacts/ionic-pillar-specimen-v1.png`

**Interfaces:**
- Produces: a transparent portrait raster at `/images/artifacts/ionic-elevation-study-v2.png`.
- Consumes: the asset path locked by Task 1 and the approved 390px/desktop compositions.

- [ ] **Step 1: Generate one transparent elevation asset with ImageGen**

Use the project ImageGen skill and this normalized prompt:

```text
Use case: stylized-concept
Asset type: transparent hero specimen for a Greek engineering museum portfolio
Primary request: one complete front-facing Ionic architectural elevation drawing, isolated
Subject: a historically plausible Ionic column with capital, fluted shaft, and base; complete silhouette; lightly fragmented into three visually readable architectural sections but still aligned as one column
Style and medium: hand-rendered late-19th-century architectural plate, graphite pencil and precise charcoal ink, fine cross-hatching, varied line weight, faint erasure traces inside the drawing, crisp measured contours
Composition: centered, strictly orthographic front elevation, tall portrait orientation, full capital and base visible, 10 percent transparent margin on every side
Contrast: dark charcoal lines with enough density to remain legible when placed on warm architectural paper; no filled black background
Constraints: genuine transparent background; drawing only; no text, numbers, dimensions, grid, paper texture, border, title block, watermark, people, ruins, statues, laurel, mythology props, color, gold repair, photorealistic stone, 3D lighting, or perspective view
Avoid: marble render, stock engraving collage, fantasy temple, Greek cosplay, soft beige editorial illustration
```

- [ ] **Step 2: Inspect the generated file before adding it to the repository**

Confirm visually:

- Strict front elevation rather than perspective.
- Capital, shaft, and base are all present.
- Pencil/ink linework remains visible at approximately 390px viewport width.
- No baked-in grid, labels, paper, watermark, checkerboard, or decorative props.
- The image is not a copy of an identifiable published architectural plate.

- [ ] **Step 3: Save and validate the selected raster**

Save it as `public/images/artifacts/ionic-elevation-study-v2.png`, then run:

```bash
sips -g hasAlpha -g pixelWidth -g pixelHeight public/images/artifacts/ionic-elevation-study-v2.png
```

Expected: `hasAlpha: yes`, portrait dimensions, and at least 900px width.

- [ ] **Step 4: Commit the asset checkpoint**

```bash
git add public/images/artifacts/ionic-elevation-study-v2.png
git commit -m "asset: add Ionic elevation archive plate"
```

---

### Task 3: Build the static Chapter 01 architectural plate

**Files:**
- Modify: `components/portfolio/IntroPortal.tsx:70-115`
- Modify: `app/globals.css` (append the new scoped Chapter 01 section)

**Interfaces:**
- Consumes: `ARCHIVE_HERO_CONTENT` and the v2 asset from Tasks 1–2.
- Produces: scoped selectors used by Task 4: `.museum-intro__title-line`, `.museum-plate`, `.museum-pillar-segment`, `.museum-guide`, `.museum-dimension`, `.museum-catalog`, and `.museum-handoff`.

- [ ] **Step 1: Replace the Chapter 01 markup with semantic plate structure**

Keep the component name and refs. Replace the returned JSX with this structure; render all drafting decorations inside an `aria-hidden="true"` wrapper and keep the figure's accessible name on the figure itself:

```tsx
<section ref={rootRef} id="entrance" className="museum-intro" aria-labelledby="museum-intro-title">
	<div ref={pinRef} className="museum-intro__pin">
		<header className="museum-intro__header">
			<span>{ARCHIVE_HERO_CONTENT.collection}</span>
			<span>GF / Bali / 2026</span>
		</header>

		<h1 id="museum-intro-title" className="museum-intro__title" aria-label="Gung Febrian">
			<span className="museum-intro__title-mask"><span className="museum-intro__title-line museum-intro__title-line--top" aria-hidden="true">Gung</span></span>
			<span className="museum-intro__title-mask"><span className="museum-intro__title-line museum-intro__title-line--bottom" aria-hidden="true">Febrian</span></span>
		</h1>

		<div className="museum-plate">
			<div className="museum-plate__drafting" aria-hidden="true">
				<span className="museum-guide museum-guide--horizontal" />
				<span className="museum-guide museum-guide--vertical" />
				<span className="museum-dimension museum-dimension--height"><i /><b>H / 01</b><i /></span>
				<span className="museum-dimension museum-dimension--capital"><i /><b>CAP / A</b><i /></span>
				<span className="museum-datum museum-datum--a">A</span>
				<span className="museum-datum museum-datum--b">B</span>
			</div>

			<figure className="museum-specimen" role="img" aria-label={ARCHIVE_HERO_CONTENT.alt}>
				<div className="museum-specimen__reveal">
					{(["capital", "shaft", "base"] as const).map((segment) => (
						<div key={segment} className={`museum-pillar-segment museum-pillar-segment--${segment}`}>
							<Image src={ARCHIVE_HERO_CONTENT.assetPath} alt="" fill priority sizes="(max-width: 899px) 76vw, 520px" />
						</div>
					))}
				</div>
				<figcaption>{ARCHIVE_HERO_CONTENT.artifactId} / Ionic elevation / Scale 1:12</figcaption>
			</figure>
		</div>

		<dl className="museum-catalog museum-catalog--left">
			<div><dt>Artifact</dt><dd>{ARCHIVE_HERO_CONTENT.artifactId}</dd></div>
			<div><dt>Discipline</dt><dd>{ARCHIVE_HERO_CONTENT.discipline}</dd></div>
		</dl>
		<dl className="museum-catalog museum-catalog--right">
			<div><dt>Origin</dt><dd>{ARCHIVE_HERO_CONTENT.location}</dd></div>
			<div><dt>System class</dt><dd>PERCEPTION / CONTROL</dd></div>
		</dl>

		<p className="museum-intro__thesis">{ARCHIVE_HERO_CONTENT.thesis}</p>
		<div className="museum-intro__cue" aria-hidden="true"><span>{ARCHIVE_HERO_CONTENT.scrollCue}</span><i /></div>
		<div className="museum-handoff" aria-hidden="true"><span>Chapter 02</span><strong>Featured exhibit</strong></div>
	</div>
</section>
```

- [ ] **Step 2: Add the high-contrast static desktop composition**

Append an authoritative section named `/* Greek Engineering Museum — Chapters 01–03 */` to `app/globals.css`. Start Chapter 01 with these exact layout constraints:

```css
.museum-intro { position: relative; z-index: 2; background: #07111a; }
.museum-intro__pin { position: relative; min-height: 100svh; overflow: hidden; isolation: isolate; background: #07111a; color: #e8e1d2; }
.museum-intro__header { position: absolute; z-index: 8; top: 112px; right: 32px; left: 32px; display: flex; justify-content: space-between; border-top: 1px solid rgb(232 225 210 / 34%); padding-top: 10px; font: 600 .62rem/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .08em; text-transform: uppercase; }
.museum-intro__title { position: absolute; z-index: 2; inset: 20% 0 auto; margin: 0; color: #e8e1d2; font-family: var(--font-barlow-condensed), sans-serif; font-size: clamp(9rem, 22vw, 21rem); font-weight: 600; line-height: .68; letter-spacing: -.075em; text-transform: uppercase; pointer-events: none; }
.museum-intro__title-mask { display: block; overflow: hidden; }
.museum-intro__title-line { display: block; width: max-content; will-change: transform, opacity; }
.museum-intro__title-line--top { margin-left: clamp(20px, 3vw, 48px); }
.museum-intro__title-line--bottom { margin-left: auto; margin-right: clamp(20px, 3vw, 48px); }
.museum-plate { position: absolute; z-index: 5; top: 13%; bottom: 4%; left: 50%; width: min(34vw, 510px); border: 1px solid #b3943e; background: #e8e1d2; color: #111820; transform: translateX(-50%); box-shadow: 12px 12px 0 rgb(0 0 0 / 22%); }
.museum-specimen { position: absolute; inset: 4% 7% 3%; margin: 0; }
.museum-specimen__reveal { position: absolute; inset: 0; overflow: hidden; }
.museum-pillar-segment { position: absolute; inset: 0; will-change: transform, opacity; }
.museum-pillar-segment img { object-fit: contain; object-position: center; filter: contrast(1.12); }
.museum-pillar-segment--capital { clip-path: inset(0 0 72%); }
.museum-pillar-segment--shaft { clip-path: inset(20% 0 15%); }
.museum-pillar-segment--base { clip-path: inset(79% 0 0); }
.museum-specimen figcaption { position: absolute; right: 0; bottom: 0; left: 0; border-top: 1px solid #77766f; padding-top: 7px; font: 600 .56rem/1 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .07em; text-transform: uppercase; }
.museum-guide { position: absolute; z-index: 2; background: rgb(119 118 111 / 40%); }
.museum-guide--horizontal { top: 48%; right: 0; left: 0; height: 1px; }
.museum-guide--vertical { top: 0; bottom: 0; left: 50%; width: 1px; }
.museum-dimension { position: absolute; z-index: 4; display: flex; color: #77766f; font: 600 .5rem/1 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .06em; text-transform: uppercase; }
.museum-dimension--height { top: 8%; bottom: 8%; left: 4%; width: 10px; flex-direction: column; align-items: center; justify-content: space-between; border-left: 1px solid #b3943e; }
.museum-dimension--height b { position: absolute; top: 50%; left: 5px; width: max-content; transform: rotate(-90deg) translateY(-50%); transform-origin: left top; }
.museum-dimension--capital { top: 18%; right: 8%; left: 8%; justify-content: space-between; border-top: 1px solid #b3943e; }
.museum-datum { position: absolute; z-index: 4; display: grid; width: 20px; height: 20px; place-items: center; border: 1px solid #b3943e; border-radius: 50%; color: #111820; font: 600 .5rem/1 ui-monospace, monospace; }
.museum-datum--a { top: 18%; right: 3%; }
.museum-datum--b { right: 3%; bottom: 15%; }
```

Add catalog, thesis, cue, and handoff rules using the same token values. Keep catalog widths below `min(260px, 22vw)`, place them outside the plate on desktop, and set `.museum-handoff` to `opacity: 0; transform: translateY(24px)` for Task 4.

- [ ] **Step 3: Add mobile and reduced-motion static rules**

At `max-width: 899px`, make the plate `width: min(78vw, 400px)`, keep 16px minimum edge clearance, hide the horizontal capital dimension, position the two catalog lists above the bottom thesis, and remove the plate shadow. At `max-width: 560px`, set the title to `clamp(6.2rem, 27vw, 9rem)` and hide only nonessential datum circles. Under `prefers-reduced-motion: reduce`, force all new elements to `opacity: 1`, `visibility: visible`, and `transform: none`.

- [ ] **Step 4: Run static verification**

Run:

```bash
npm test
npx tsc --noEmit
```

Expected: tests and TypeScript PASS; the hero renders with JavaScript disabled because layout does not depend on GSAP.

- [ ] **Step 5: Commit the static entrance**

```bash
git add components/portfolio/IntroPortal.tsx app/globals.css
git commit -m "feat: compose Greek architectural museum entrance"
```

---

### Task 4: Choreograph the Chapter 01→02 parallax handoff

**Files:**
- Modify: `components/portfolio/IntroPortal.tsx:17-68`
- Verify: `lib/portfolio.test.ts`

**Interfaces:**
- Consumes: `getIntroMotionProfile()` returning `"static" | "gentle" | "immersive"` and Task 3 selectors.
- Produces: one entrance timeline and one desktop-only pinned handoff timeline scoped to `rootRef`.

- [ ] **Step 1: Confirm the existing motion-profile contract remains locked**

Run: `npm test`

Expected: the tests for static reduced motion, gentle compact motion, and immersive desktop motion PASS. Do not change `getIntroMotionProfile`.

- [ ] **Step 2: Replace the entrance timeline selectors**

Use one entrance timeline for both gentle and immersive profiles:

```ts
const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
entrance
	.from(".museum-intro__title-line", { yPercent: 115, duration: 0.9, stagger: 0.08 })
	.from(".museum-plate", { clipPath: "inset(100% 0 0)", duration: profile === "gentle" ? 0.8 : 1.05 }, "<0.08")
	.from(".museum-pillar-segment", { autoAlpha: 0, y: 34, duration: 0.75, stagger: 0.08 }, "<0.2")
	.from(".museum-guide, .museum-dimension", { autoAlpha: 0, scaleX: 0, transformOrigin: "left", duration: 0.5, stagger: 0.05 }, "<0.12")
	.from(".museum-catalog > div", { autoAlpha: 0, y: 12, duration: 0.42, stagger: 0.05 }, "<0.08");
```

If the profile is `static`, return before creating either timeline. If it is `gentle`, return after creating the entrance timeline.

- [ ] **Step 3: Implement the desktop pinned handoff**

Create one timeline with:

```ts
const handoff = gsap.timeline({
	scrollTrigger: {
		trigger: rootRef.current,
		start: "top top",
		end: "+=165%",
		pin: pinRef.current,
		scrub: 0.9,
		anticipatePin: 1,
	},
});

handoff
	.to(".museum-intro__title-line--top", { xPercent: -18, yPercent: -14 }, 0)
	.to(".museum-intro__title-line--bottom", { xPercent: 15, yPercent: 16 }, 0)
	.to(".museum-guide--horizontal", { xPercent: -9 }, 0)
	.to(".museum-guide--vertical", { yPercent: 8 }, 0)
	.to(".museum-catalog--left", { xPercent: -12, yPercent: -10 }, 0)
	.to(".museum-catalog--right", { xPercent: 10, yPercent: 12 }, 0)
	.to(".museum-pillar-segment--capital", { xPercent: -112, yPercent: 32, rotation: -2, scale: 0.66 }, 0.08)
	.to(".museum-pillar-segment--shaft", { xPercent: 118, yPercent: 10, rotation: 1, scale: 0.54 }, 0.08)
	.to(".museum-pillar-segment--base", { xPercent: -108, yPercent: -18, rotation: -1, scale: 0.7 }, 0.08)
	.to(".museum-dimension, .museum-datum, .museum-intro__cue", { autoAlpha: 0 }, 0.22)
	.to(pinRef.current, { backgroundColor: "#e8e1d2" }, 0.5)
	.to(".museum-intro__title-line", { color: "#111820" }, 0.5)
	.to(".museum-plate", { autoAlpha: 0 }, 0.58)
	.to(".museum-catalog, .museum-intro__thesis, .museum-intro__header", { autoAlpha: 0 }, 0.64)
	.to(".museum-handoff", { autoAlpha: 1, y: 0 }, 0.72);
```

Do not animate `pinRef.current` with transforms. The only animated paint property is its background color.

- [ ] **Step 4: Verify cleanup and trigger boundaries**

Keep `gsap.matchMedia()` inside `useGSAP({ scope: rootRef })` and return `media.revert()`. Confirm there are no `markers`, no ScrollSmoother import, and no global `ScrollTrigger.getAll().forEach(kill)` cleanup.

- [ ] **Step 5: Run the complete code checks**

Run:

```bash
npm test
npx tsc --noEmit
```

Expected: PASS.

- [ ] **Step 6: Commit the handoff motion**

```bash
git add components/portfolio/IntroPortal.tsx
git commit -m "feat: choreograph museum to exhibit handoff"
```

---

### Task 5: Turn Chapter 02 into one exhibit and a museum gateway

**Files:**
- Modify: `components/portfolio/SelectedSystemsChapter.tsx:1-27`
- Modify: `components/portfolio/HeroWorkbench.tsx:1-144`
- Modify: `app/globals.css` (append scoped Chapter 02 rules)
- Preserve: `components/portfolio/ExperimentRail.tsx`

**Interfaces:**
- Consumes: `HOMEPAGE_FEATURED_EXHIBIT: FeaturedExperiment`.
- Produces: `<HeroWorkbench project={...} />`, `#featured-exhibit`, and a keyboard-accessible `/projects` gateway.
- Removes from homepage only: selected-project state, project previous/next controls, and `ExperimentRail` rendering.

- [ ] **Step 1: Simplify `SelectedSystemsChapter` to immutable curation**

Replace its state and carousel imports with:

```tsx
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HOMEPAGE_FEATURED_EXHIBIT } from "@/lib/portfolio-content";
import { HeroWorkbench } from "./HeroWorkbench";
```

Render:

```tsx
<section className="museum-featured" id="featured-exhibit" aria-labelledby="featured-exhibit-title">
	<HeroWorkbench project={HOMEPAGE_FEATURED_EXHIBIT} />
	<div className="museum-gateway">
		<div className="museum-gateway__drafting" aria-hidden="true">
			<span /><span /><span /><span />
		</div>
		<p>Beyond the selected exhibit</p>
		<Link href="/projects" className="museum-gateway__link">
			<span>Enter the project archive</span>
			<ArrowRight aria-hidden="true" />
		</Link>
		<div className="museum-gateway__meta" aria-hidden="true">
			<span>Collection access / All systems</span><span>GF–ARCHIVE</span>
		</div>
	</div>
</section>
```

Do not import or render `ExperimentRail` and do not modify or delete its file.

- [ ] **Step 2: Reduce `HeroWorkbench` to a single-project interface**

Use this prop contract:

```ts
type HeroWorkbenchProps = {
	project: FeaturedExperiment;
};
```

Remove `activeIndex`, `onPrevious`, `onNext`, the project-change `useGSAP` block, and the previous/next project buttons. Keep pointer drag/swipe handlers and the scoped entrance animation. Give the section heading `id="featured-exhibit-title"` and use `Featured exhibit` / `GF–001` rather than `Archive tray 02` / `01 / 06`.

Make the media region natively focusable and horizontally scrollable:

```tsx
<div
	ref={mediaRef}
	className="workbench-media"
	tabIndex={0}
	aria-label={`${project.title} media — scroll, drag, or swipe to inspect`}
	onPointerDown={beginMediaDrag}
	onPointerMove={moveMediaDrag}
	onPointerUp={endMediaDrag}
	onPointerCancel={endMediaDrag}
>
```

Use `priority={index === 0}` for the first image. Replace the footer controls with:

```tsx
<div className="workbench-stage-footer">
	<span>Scroll, drag, or swipe to inspect</span>
	<Link href={project.href}>Open exhibit <ArrowUpRight aria-hidden="true" size={17} /></Link>
</div>
```

- [ ] **Step 3: Add Chapter 02 exhibit and gateway styling**

Create a paper field with hard ink rules. The exhibit stage remains obsidian with maximum 8px radius. The media strip uses `overflow-x: auto`, `scroll-snap-type: x mandatory`, `touch-action: pan-x`, and visible `:focus-visible` outline in brass.

Define the gateway as a minimum `80svh` threshold with a large doorway frame built from four 1px ink/brass spans. Set the CTA to `font-size: clamp(4rem, 10vw, 10rem)`, condensed uppercase, square geometry, and `min-height: 44px`. On hover/focus, translate only the arrow and brass measurement rule; do not animate the entire section.

At `max-width: 899px`, reduce the gateway to `min-height: 62svh`, stack its CTA, and keep 20px inline clearance. Under reduced motion, show the stage and doorway in their final state.

- [ ] **Step 4: Add the measured gateway reveal and depth motion**

Add `useGSAP`, `gsap`, `ScrollTrigger`, and `useRef` imports to `SelectedSystemsChapter.tsx`, register the plugins, attach `rootRef` to the section, and add this scoped effect:

```ts
const rootRef = useRef<HTMLElement>(null);

useGSAP(() => {
	const media = gsap.matchMedia();
	media.add(
		{
			desktop: "(min-width: 900px)",
			reducedMotion: "(prefers-reduced-motion: reduce)",
		},
		(context) => {
			const { desktop, reducedMotion } = context.conditions as {
				desktop: boolean;
				reducedMotion: boolean;
			};
			if (reducedMotion) return;

			gsap.timeline({
				scrollTrigger: { trigger: ".museum-gateway", start: "top 82%", once: true },
			})
				.from(".museum-gateway__drafting span", {
					scaleY: 0,
					transformOrigin: "top",
					duration: 0.7,
					stagger: 0.06,
				})
				.from(".museum-gateway__link", { autoAlpha: 0, y: 32, duration: 0.68 }, "<0.18")
				.from(".museum-gateway__meta", { autoAlpha: 0, y: 12, duration: 0.42 }, "<0.2");

			if (desktop) {
				gsap.to(".museum-gateway__drafting span:nth-child(odd)", {
					yPercent: -8,
					ease: "none",
					scrollTrigger: {
						trigger: ".museum-gateway",
						start: "top bottom",
						end: "bottom top",
						scrub: 0.8,
					},
				});
			}
		},
	);

	return () => media.revert();
}, { scope: rootRef });
```

Animate the doorway's inner lines rather than the gateway link or pinned page container. Do not pin Chapter 02.

- [ ] **Step 5: Verify the homepage no longer renders the duplicate rail**

Run:

```bash
rg -n "ExperimentRail|cycleIndex|activeIndex|SELECT A SYSTEM TO INSPECT|ARCHIVE / 06" components/portfolio/SelectedSystemsChapter.tsx components/portfolio/HeroWorkbench.tsx
```

Expected: no matches.

- [ ] **Step 6: Run tests and TypeScript**

Run:

```bash
npm test
npx tsc --noEmit
```

Expected: PASS.

- [ ] **Step 7: Commit Chapter 02**

```bash
git add components/portfolio/SelectedSystemsChapter.tsx components/portfolio/HeroWorkbench.tsx app/globals.css
git commit -m "feat: turn featured system into museum gateway"
```

---

### Task 6: Build Chapter 03 as one operating-system sequence

**Files:**
- Create: `components/portfolio/OperatingSystemChapter.tsx`
- Modify: `app/globals.css` (append scoped Chapter 03 rules)

**Interfaces:**
- Consumes: `OPERATING_SYSTEM_STEPS: readonly OperatingSystemStep[]`.
- Produces: semantic `#operating-system`, four `.operating-step` articles, and one desktop-only pinned ScrollTrigger timeline.

- [ ] **Step 1: Create the complete semantic Chapter 03 component**

Create `OperatingSystemChapter.tsx` with the following structure:

```tsx
"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { OPERATING_SYSTEM_STEPS } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function OperatingSystemChapter() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);

	useGSAP(() => {
		const media = gsap.matchMedia();
		media.add(
			{
				desktop: "(min-width: 900px)",
				compact: "(max-width: 899px)",
				reducedMotion: "(prefers-reduced-motion: reduce)",
			},
			(context) => {
				const { desktop, reducedMotion } = context.conditions as {
					desktop: boolean;
					compact: boolean;
					reducedMotion: boolean;
				};
				if (reducedMotion) return;

				const steps = gsap.utils.toArray<HTMLElement>(".operating-step");
				if (!desktop) {
					steps.forEach((step) => {
						gsap.from(step, {
							autoAlpha: 0,
							y: 28,
							duration: 0.65,
							scrollTrigger: { trigger: step, start: "top 82%", once: true },
						});
					});
					return;
				}

				rootRef.current?.classList.add("is-motion-ready");
				gsap.set(steps.slice(1), { autoAlpha: 0, yPercent: 12 });
				const timeline = gsap.timeline({
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top top",
						end: "+=320%",
						pin: pinRef.current,
						scrub: 0.9,
						anticipatePin: 1,
					},
				});

				timeline
					.to(".operating-system__drafting span:nth-child(1)", { xPercent: -8, duration: 3 }, 0)
					.to(".operating-system__drafting span:nth-child(2)", { xPercent: 11, duration: 3 }, 0)
					.to(".operating-system__drafting span:nth-child(3)", { yPercent: -9, duration: 3 }, 0);

				steps.forEach((step, index) => {
					if (index === 0) return;
					const previous = steps[index - 1];
					const position = index;
					timeline
						.to(previous, { autoAlpha: 0, yPercent: -10, duration: 0.36 }, position)
						.to(step, { autoAlpha: 1, yPercent: 0, duration: 0.46 }, position + 0.08)
						.to(".operating-system__trace-progress", { scaleX: (index + 1) / steps.length, duration: 0.46 }, position + 0.08);
				});
			},
		);

		return () => {
			rootRef.current?.classList.remove("is-motion-ready");
			media.revert();
		};
	}, { scope: rootRef });

	return (
		<section ref={rootRef} id="operating-system" className="operating-system" aria-labelledby="operating-system-title">
			<div ref={pinRef} className="operating-system__pin">
				<header className="operating-system__header">
					<span>Chapter 03 / Operating system</span>
					<h2 id="operating-system-title">How a system moves from signal to evidence.</h2>
				</header>
				<div className="operating-system__trace" aria-hidden="true"><span className="operating-system__trace-progress" /></div>
				<div className="operating-system__steps">
					{OPERATING_SYSTEM_STEPS.map((step) => (
						<article key={step.id} className={`operating-step operating-step--${step.id}`}>
							<span className="operating-step__index">{step.index} / 04</span>
							<p className="operating-step__label">{step.systemLabel}</p>
							<h3>{step.title}</h3>
							<p className="operating-step__statement">{step.statement}</p>
							<p className="operating-step__annotation">{step.annotation}</p>
						</article>
					))}
				</div>
				<div className="operating-system__drafting" aria-hidden="true"><span /><span /><span /><i>GF–SYS / LOOP</i></div>
			</div>
		</section>
	);
}
```

- [ ] **Step 2: Add the desktop editorial plate layout**

Use an obsidian field with paper text and a brass trace. Set `.operating-system__pin` to `min-height: 100svh`, but keep it untransformed. The header occupies the top catalog band. The steps occupy one centered stage; only `.is-motion-ready .operating-step` becomes grid-overlaid on desktop. Without that class, render all four articles in normal flow so content survives JavaScript failure.

Use `clamp(6rem, 16vw, 16rem)` for step titles, no rounded cards, 1px drafting rules, and maximum `72ch` for statements. Set `transform-origin: left` and initial `scaleX: .25` on the trace progress.

- [ ] **Step 3: Add mobile and reduced-motion layouts**

At `max-width: 899px`, render four normal-flow articles separated by ink/paper rules, use `min-height: 72svh` per plate, and do not use sticky or fixed positioning. Under reduced motion, force normal flow even at desktop, show all steps, set trace progress to `scaleX(1)`, and remove transition properties.

- [ ] **Step 4: Run tests and TypeScript**

Run:

```bash
npm test
npx tsc --noEmit
```

Expected: PASS.

- [ ] **Step 5: Commit Chapter 03**

```bash
git add components/portfolio/OperatingSystemChapter.tsx app/globals.css
git commit -m "feat: add operating system museum chapter"
```

---

### Task 7: Integrate three chapters and fixed chapter navigation

**Files:**
- Modify: `components/portfolio/CreativeNav.tsx:1-41`
- Modify: `app/page.tsx:1-13`
- Modify: `app/globals.css` (append chapter-navigation rules)

**Interfaces:**
- Consumes: `HomepageChapter`, `HOMEPAGE_CHAPTERS`, and `OperatingSystemChapter`.
- Produces: fixed chapter links with `aria-current="location"` and final homepage order `01 → 02 → 03`.

- [ ] **Step 1: Extend `CreativeNav` with optional homepage chapters**

Change the prop contract to:

```ts
import { useEffect, useState } from "react";
import type { HomepageChapter } from "@/lib/portfolio-content";

type Props = {
	searchQuery?: string;
	onSearchChange?: (value: string) => void;
	chapters?: readonly HomepageChapter[];
};
```

When `chapters` exists, track the active hash with this observer:

```ts
const [activeHref, setActiveHref] = useState<HomepageChapter["href"] | undefined>(
	chapters?.[0]?.href,
);

useEffect(() => {
	if (!chapters?.length) return;
	setActiveHref(chapters[0].href);

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const chapter = chapters.find(({ href }) => href === `#${entry.target.id}`);
				if (chapter) setActiveHref(chapter.href);
			}
		},
		{ rootMargin: "-35% 0px -55%", threshold: 0 },
	);

	for (const chapter of chapters) {
		const element = document.getElementById(chapter.href.slice(1));
		if (element) observer.observe(element);
	}

	return () => observer.disconnect();
}, [chapters]);
```

Render this navigation between the wordmark and existing right cluster:

```tsx
{chapters && (
	<nav className="museum-chapter-nav" aria-label="Homepage chapters">
		{chapters.map((chapter) => (
			<Link
				key={chapter.id}
				href={chapter.href}
				aria-current={activeHref === chapter.href ? "location" : undefined}
			>
				<span>{chapter.id}</span>
				<strong>{chapter.label}</strong>
			</Link>
		))}
	</nav>
)}
```

In the existing right-side pill, always keep `Projects` and `Contact`. When `chapters` is absent, render an `Entrance` link to `/#entrance`; when `chapters` is present, omit that redundant link because the chapter navigation already includes it. Do not change search behavior on `/projects`.

- [ ] **Step 2: Compose the approved homepage order**

Update `app/page.tsx`:

```tsx
import { CreativeNav } from "@/components/portfolio/CreativeNav";
import { IntroPortal } from "@/components/portfolio/IntroPortal";
import { OperatingSystemChapter } from "@/components/portfolio/OperatingSystemChapter";
import { SelectedSystemsChapter } from "@/components/portfolio/SelectedSystemsChapter";
import { HOMEPAGE_CHAPTERS } from "@/lib/portfolio-content";

export default function Home() {
	return (
		<main className="portfolio-shell home-shell">
			<CreativeNav chapters={HOMEPAGE_CHAPTERS} />
			<IntroPortal />
			<SelectedSystemsChapter />
			<OperatingSystemChapter />
		</main>
	);
}
```

- [ ] **Step 3: Style the chapter navigation as a compact museum index**

Keep it inside the existing fixed header. Use a one-pixel rule, transparent background, mono indices, and three text links. Mark the active link with both a brass 8px square and `font-weight: 700`; do not rely on color alone. At `max-width: 899px`, show indices only visually while preserving labels in accessible text, and keep every link at least 44px tall.

- [ ] **Step 4: Run tests, typecheck, and production build**

Run:

```bash
npm test
npx tsc --noEmit
npm run build
```

Expected: tests PASS, TypeScript exits 0, and build succeeds. Known non-blocking warnings may include Contentlayer's extra `//image` field, missing Upstash variables, missing `metadataBase`, and stale Browserslist data.

If build reports `Cannot find module for page: /api/views` while a dev server is using `.next`, stop the dev server or move the generated `.next` directory to a temporary backup and rerun once from a clean build directory. Do not edit the API route unless the clean build also fails.

- [ ] **Step 5: Commit the integrated homepage**

```bash
git add components/portfolio/CreativeNav.tsx app/page.tsx app/globals.css
git commit -m "feat: integrate three-chapter museum homepage"
```

---

### Task 8: Browser QA and approval checkpoint

**Files:**
- Modify only if QA reveals a Chapter 01–03 defect: the scoped files listed above.
- Do not modify: `components/sections/BeyondTheCode.tsx`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, later homepage sections, or project routes.

**Interfaces:**
- Consumes: the complete local three-chapter homepage.
- Produces: desktop/mobile approval captures and a verified local checkpoint; no deployment.

- [ ] **Step 1: Start the local server without colliding with an existing process**

Check `ps` and use the existing healthy server when possible. Otherwise run `npm run dev` on an available local port. Confirm `/` returns HTTP 200 before browser testing.

- [ ] **Step 2: Capture desktop checkpoints**

At approximately `1440 × 1000`, capture:

1. Chapter 01 initial entrance.
2. Chapter 01→02 midpoint with separated capital/shaft/base.
3. Chapter 02 featured exhibit.
4. Chapter 02 project-archive gateway.
5. Each Chapter 03 state: Perceive, Decide, Control, Iterate.

Verify the central plate is dominant, pencil linework is legible, title/specimen contrast is hard, and the transition does not obscure reading order.

- [ ] **Step 3: Capture 390px mobile checkpoints**

Capture Chapter 01, Chapter 02 exhibit/gateway, and all four stacked Chapter 03 plates. Verify 16px minimum edge clearance, no clipped title or pillar, and 44px targets.

- [ ] **Step 4: Verify interaction and accessibility**

Using keyboard and pointer/touch emulation:

- Tab through chapter links, `Open exhibit`, the media region, and `Enter the project archive`.
- Confirm `Open exhibit` resolves to `/projects/sea-turtle-photo-id`.
- Confirm gateway resolves to `/projects`.
- Confirm the media rail scrolls manually and never autoplays.
- Confirm the fixed nav updates `aria-current` across all three chapters.
- Confirm decorative drafting lines are not exposed in the accessibility tree.

- [ ] **Step 5: Verify reduced motion and overflow**

Emulate `prefers-reduced-motion: reduce`. Confirm Chapters 01 and 03 do not pin, all content is visible, and no overlapping invisible layer blocks interaction.

At desktop and 390px, evaluate:

```js
document.documentElement.scrollWidth <= document.documentElement.clientWidth
```

Expected: `true` at both sizes.

- [ ] **Step 6: Check console and final repository state**

Confirm there are no runtime errors, hydration warnings, or leaked ScrollTriggers after navigating away and back. Then run:

```bash
npm test
npx tsc --noEmit
npm run build
git diff --check
git status --short
```

Expected: all verification passes. Git status contains only intentional implementation changes plus the preserved owner files.

- [ ] **Step 7: Commit only evidence-backed QA fixes**

If QA required changes, stage only the Chapter 01–03 files and commit:

```bash
git add app/page.tsx app/globals.css components/portfolio/CreativeNav.tsx components/portfolio/HeroWorkbench.tsx components/portfolio/IntroPortal.tsx components/portfolio/OperatingSystemChapter.tsx components/portfolio/SelectedSystemsChapter.tsx lib/portfolio-content.ts lib/portfolio.test.ts public/images/artifacts/ionic-elevation-study-v2.png
git commit -m "fix: polish three-chapter museum checkpoint"
```

If no QA changes were needed, do not create an empty commit.

- [ ] **Step 8: Stop for owner approval**

Present the desktop and mobile captures, verification results, known non-blocking warnings, and the exact remaining unstaged owner files. Do not publish or begin Chapter 04.
