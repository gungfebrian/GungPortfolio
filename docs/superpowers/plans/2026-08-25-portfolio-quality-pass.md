# Portfolio Quality Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the approved Digital Museum homepage and archive feel production-ready, with an unmistakable door threshold, first-class mobile composition, focused accessibility and metadata fixes, and no drift into generic AI-portfolio styling.

**Architecture:** Keep the existing Next.js route structure and GSAP chapter ownership. Extract only the repeated four-face shadow-box geometry into a small `MuseumShadowBoxFaces` primitive, then rebuild `ArchiveGateway` around a tall aperture, jambs, lintel, sill, partially open door leaf, and daylight back plane. Keep testable motion decisions in `lib/portfolio.ts`; verify visual behavior in a real browser because the repository has no React DOM test harness.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS 3, GSAP 3.15 with ScrollTrigger/useGSAP/ScrollSmoother, Next Image, Node's built-in test runner, Playwright CLI.

**Spec:** `docs/superpowers/specs/2026-08-25-portfolio-quality-pass-design.md`

## Global Constraints

- Work only on homepage Chapters 01–03 and `/projects`; do not redesign `/projects/[slug]`, `/contact`, About, or later homepage chapters.
- Never modify or stage `components/sections/BeyondTheCode.tsx` or `pnpm-workspace.yaml`.
- Preserve the cool gallery / obsidian / brass system and existing museum narrative.
- No glassmorphism, aurora or mesh gradients, floating tech forms, decorative numbering, marketing superlatives, or second accent color.
- Use Tailwind token classes; do not add new museum styles to `app/globals.css`.
- Motion stays in GSAP and targets `data-museum` hooks. Use transforms/opacity only.
- All 3D scene lengths use `vmin` or CSS lengths derived from `vmin`/`clamp`; preserve reduced-motion and compact fallbacks.
- Mobile at 390px is a designed composition, not a scaled desktop scene; controls remain at least 44px and no page-level horizontal overflow is allowed.
- Generated assets are optional and may depict architecture/texture only; they must never impersonate project evidence.
- Preserve the existing entrance camera path and relic timing unless browser evidence proves a regression.

---

### Task 1: Lock the threshold motion contract with tests

**Files:**
- Modify: `lib/portfolio.ts`
- Modify: `lib/portfolio.test.ts`

**Interfaces:**
- Produces: `getGatewayMotionProfile(preferences: { compact: boolean; reducedMotion: boolean }): GatewayMotionProfile`
- Produces: `GatewayMotionProfile` with `mode`, `approach`, and `departure` fields consumed by `ArchiveGateway`.

- [ ] **Step 1: Write failing tests for complete reduced-motion and mobile behavior**

Add the import and these tests to `lib/portfolio.test.ts`:

```ts
test("gateway removes camera travel when reduced motion is requested", () => {
	assert.deepEqual(
		getGatewayMotionProfile({ compact: false, reducedMotion: true }),
		{
			mode: "static",
			approach: { startZVmin: 0, endZVmin: 0, leafFromDeg: -56, leafToDeg: -56 },
			departure: { endZVmin: 0, duration: 0 },
		},
	);
});

test("gateway gives mobile a complete gentle composition without a scrub", () => {
	const profile = getGatewayMotionProfile({ compact: true, reducedMotion: false });
	assert.equal(profile.mode, "gentle");
	assert.deepEqual(profile.approach, {
		startZVmin: 0,
		endZVmin: 0,
		leafFromDeg: -42,
		leafToDeg: -42,
	});
});

test("gateway desktop approaches and passes through a real threshold", () => {
	const profile = getGatewayMotionProfile({ compact: false, reducedMotion: false });
	assert.equal(profile.mode, "immersive");
	assert.ok(profile.approach.startZVmin < 0);
	assert.ok(profile.approach.endZVmin > profile.approach.startZVmin);
	assert.ok(profile.approach.leafToDeg < profile.approach.leafFromDeg);
	assert.ok(profile.departure.endZVmin > profile.approach.endZVmin);
	assert.ok(profile.departure.duration > 0);
});
```

- [ ] **Step 2: Run the tests and verify RED**

Run: `npm test`

Expected: FAIL because `getGatewayMotionProfile` is not exported from `lib/portfolio.ts`.

- [ ] **Step 3: Implement the minimal motion profile**

Add this public API to `lib/portfolio.ts`, keeping values in one place so desktop, mobile, and reduced-motion behavior cannot drift:

```ts
type GatewayMotionPreferences = {
	compact: boolean;
	reducedMotion: boolean;
};

export type GatewayMotionProfile = {
	mode: "static" | "gentle" | "immersive";
	approach: {
		startZVmin: number;
		endZVmin: number;
		leafFromDeg: number;
		leafToDeg: number;
	};
	departure: { endZVmin: number; duration: number };
};

export function getGatewayMotionProfile({
	compact,
	reducedMotion,
}: GatewayMotionPreferences): GatewayMotionProfile {
	if (reducedMotion) {
		return {
			mode: "static",
			approach: { startZVmin: 0, endZVmin: 0, leafFromDeg: -56, leafToDeg: -56 },
			departure: { endZVmin: 0, duration: 0 },
		};
	}
	if (compact) {
		return {
			mode: "gentle",
			approach: { startZVmin: 0, endZVmin: 0, leafFromDeg: -42, leafToDeg: -42 },
			departure: { endZVmin: 0, duration: 0 },
		};
	}
	return {
		mode: "immersive",
		approach: { startZVmin: -24, endZVmin: 10, leafFromDeg: -18, leafToDeg: -58 },
		departure: { endZVmin: 94, duration: 0.9 },
	};
}
```

- [ ] **Step 4: Run the tests and verify GREEN**

Run: `npm test`

Expected: 31 tests pass, 0 fail.

- [ ] **Step 5: Commit the motion contract**

```bash
git add lib/portfolio.ts lib/portfolio.test.ts
git commit -m "test: define museum gateway motion profiles"
```

---

### Task 2: Extract the reusable four-face shadow-box geometry

**Files:**
- Create: `components/portfolio/MuseumShadowBoxFaces.tsx`
- Modify: `components/portfolio/IntroPortal.tsx`

**Interfaces:**
- Produces: `MuseumShadowBoxFaces({ width, height, depth, faceClassNames, className, dataMuseum })`
- Preserves: the exact Chapter 01 geometry (`25.6vmin × 40vmin × 26vmin`) and existing `data-museum="mat"` hooks.

- [ ] **Step 1: Record the Chapter 01 visual baseline before refactoring**

Start the local server and capture the entrance at 1200×750 and 390×844. Record these computed facts using Playwright `eval`:

```js
() => {
	const opening = document.querySelector('#entrance [data-museum="opening"]');
	const frame = document.querySelector('#entrance [data-museum="frame"]');
	if (!opening || !frame) throw new Error("entrance geometry missing");
	const a = opening.getBoundingClientRect();
	const b = frame.getBoundingClientRect();
	return {
		openingCenter: [a.left + a.width / 2, a.top + a.height / 2],
		frameCenter: [b.left + b.width / 2, b.top + b.height / 2],
	};
}
```

If `data-museum="opening"` is absent, add only that test hook to the existing back plane, rerun the measurement, and keep it in the refactor. The two centers must remain within 1 CSS pixel after extraction.

- [ ] **Step 2: Create `MuseumShadowBoxFaces`**

Implement a server-safe presentational component that renders four `aria-hidden` spans. Use CSS custom properties for width/height/depth and CSS `calc()` in inline transforms, allowing callers to pass `vmin` or `clamp()` lengths without dynamic Tailwind classes:

```tsx
import type { CSSProperties } from "react";

type FaceClassNames = Partial<Record<"left" | "right" | "top" | "bottom", string>>;

type MuseumShadowBoxFacesProps = {
	width: string;
	height: string;
	depth: string;
	className?: string;
	dataMuseum?: string;
	faceClassNames?: FaceClassNames;
};

type ShadowBoxStyle = CSSProperties & {
	"--museum-box-width": string;
	"--museum-box-height": string;
	"--museum-box-depth": string;
};
```

The root is `absolute left-1/2 top-1/2 [transform-style:preserve-3d]`. Left/right faces use box height × depth and rotate Y 90deg; top/bottom use box width × depth and rotate X 90deg. Every span receives `aria-hidden="true"` and the optional `data-museum` value.

- [ ] **Step 3: Replace only the four repeated mat spans in `IntroPortal`**

Use:

```tsx
<MuseumShadowBoxFaces
	width="25.6vmin"
	height="40vmin"
	depth="26vmin"
	dataMuseum="mat"
	className="max-[899px]:hidden motion-reduce:hidden"
	faceClassNames={{
		left: "bg-archive-obsidian",
		right: "bg-archive-obsidian",
		top: "bg-archive-obsidian",
		bottom: "bg-archive-obsidian",
	}}
/>
```

Do not alter the entrance frame, camera push, media queries, timing, or back-plane z position.

- [ ] **Step 4: Verify extraction is behavior-neutral**

Run: `npx tsc --noEmit && npm test`

Then repeat the center measurement and screenshots from Step 1. Expected: centers remain within 1px, mobile remains static, and no new console error appears.

- [ ] **Step 5: Commit the reusable primitive**

```bash
git add components/portfolio/MuseumShadowBoxFaces.tsx components/portfolio/IntroPortal.tsx
git commit -m "refactor: share museum shadow box geometry"
```

---

### Task 3: Rebuild the archive gateway as an unmistakable door

**Files:**
- Modify: `components/portfolio/ArchiveGateway.tsx`
- Consume: `components/portfolio/MuseumShadowBoxFaces.tsx`
- Consume: `lib/portfolio.ts#getGatewayMotionProfile`

**Interfaces:**
- Preserves: one semantic `<Link href="/projects">`, modified-click behavior, route prefetch, session transition flag, and body-portalled light overlay.
- Adds stable test hooks: `data-museum="gateway-opening"`, `gateway-leaf`, `gateway-handle`, `gateway-sill`, and `gateway-sign`.

- [ ] **Step 1: Capture the failing visual contract**

At 1200×750 and 390×844, scroll the gateway into view and run:

```js
() => {
	const opening = document.querySelector('[data-museum="gateway-opening"]');
	const leaf = document.querySelector('[data-museum="gateway-leaf"]');
	const sill = document.querySelector('[data-museum="gateway-sill"]');
	const link = document.querySelector('[data-chapter="door"] a');
	if (!opening || !link) return { passes: false, reason: "door cues missing" };
	const box = opening.getBoundingClientRect();
	const target = link.getBoundingClientRect();
	return {
		passes: box.width / box.height <= 0.62 && Boolean(leaf) && Boolean(sill),
		ratio: box.width / box.height,
		target: [target.width, target.height],
	};
}
```

Expected before implementation: `passes: false`; the current composition is approximately 42/52 (0.81) and has no door leaf or sill hook.

- [ ] **Step 2: Replace the square composition with a tall architectural opening**

Keep the light gallery section and procedural marble wall. Recompose the link around:

- A root doorway group sized approximately `clamp(12rem,32vmin,22rem)` wide and `clamp(25rem,68vmin,38rem)` tall.
- A dark near opening using `bg-archive-obsidian` so depth reads before the daylight plane.
- `MuseumShadowBoxFaces` with an 18vmin depth. Use only archive tokens: darker left/bottom faces, lighter right/top faces, consistent with the documented overhead-right light.
- A back daylight plane at `translateZ(-18vmin)` using Tailwind token gradients (`from-archive-gallery`, `via-archive-paper`, `to-white`) rather than new raw hex values.
- A visible lintel and two narrow front jamb strips in `archive-mat-*` tones.
- A real sill/floor threshold extending toward the camera with `rotateX(78deg)` and `data-museum="gateway-sill"`.

The opening itself must satisfy width/height ≤ 0.62 at both target viewports.

- [ ] **Step 3: Add the door leaf and wayfinding composition**

Add a door leaf inside the opening:

- `origin-left`, `transform-style: preserve-3d`, initial desktop angle from the motion profile.
- `bg-archive-paper`, hard 1px catalog rules, two shallow inset rectangular panels, no rounded card corners.
- A small circular `bg-archive-brass` handle with a narrow backplate; both are decorative and `aria-hidden`.
- Keep the link's accessible label on the real `h2`.

Move “See all projects” off the geometric center of the leaf. Desktop: compose it as wall wayfinding adjacent to the threshold with a small catalog eyebrow `ARCHIVE / COLLECTION` and the large two-line title. Mobile: place the wayfinding beneath the opening with enough bottom clearance; do not cover the handle, daylight slit, or sill.

- [ ] **Step 4: Connect GSAP to the tested motion profile**

Add `leafRef` and derive the profile inside `useGSAP` and `walkThrough` from the current media state. Desktop no-preference behavior:

- Scroll approach: threshold z from `startZVmin` to `endZVmin`; leaf rotates from `leafFromDeg` to `leafToDeg`; daylight moves from 0.45 opacity/0.9 scale to full opacity/1.16 scale.
- Click: leaf opens to approximately -92deg first; doorway travels to `departure.endZVmin`; sign fades and moves slightly away; body-portalled `bg-archive-gallery` overlay fills the screen before `router.push`.
- Compact and reduced motion: no scrub, no perspective dependency, complete static doorway, and normal `<Link>` navigation.

Keep modified clicks untouched and prevent duplicate transition starts with the existing `leaving` ref.

- [ ] **Step 5: Verify the door contract GREEN**

Repeat the browser evaluation from Step 1. Expected:

- `passes: true` at 1200×750 and 390×844.
- Opening ratio ≤ 0.62.
- Link target at least 44×44.
- Door leaf, handle, and sill visible in accepted screenshots.
- No page-level horizontal overflow: `document.documentElement.scrollWidth === document.documentElement.clientWidth`.

Progressively wheel through the preceding relic and hall before reaching the gateway; do not rely only on `window.scrollTo` because pinned timing defects are otherwise easy to miss.

- [ ] **Step 6: Commit the threshold repair**

```bash
git add components/portfolio/ArchiveGateway.tsx
git commit -m "feat: rebuild archive gateway as a door"
```

---

### Task 4: Apply recruiter-facing, mobile, and accessibility polish

**Files:**
- Modify: `components/portfolio/MuseumChrome.tsx`
- Modify: `components/portfolio/ArchiveHall.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Preserves all route destinations and archive data flow.
- Improves visible focus, media labels, and share metadata without changing owner-authored MDX claims.

- [ ] **Step 1: Tighten corner chrome interaction and mobile clearance**

In `MuseumChrome.tsx`:

- Add `group` to the back/wordmark link so its existing `group-hover` arrow transform works.
- Add explicit `focus-visible:outline`, offset, and brass outline classes to all three links.
- At compact width, reduce horizontal nav gap enough to prevent collision while preserving 44px minimum target height through padding rather than larger text.
- Keep the fixed corner-only composition and mix-blend behavior; do not add a navbar container.

- [ ] **Step 2: Give archive media truthful accessible labels**

In `ArchiveHall.tsx`, change each informative project image from empty alt text to:

```tsx
alt={`${work.title} — documentation photograph`}
```

Keep frame plates, plaques, screws, shadows, columns, and other architectural surfaces empty/`aria-hidden`. Do not duplicate hidden captions or add invented image descriptions.

- [ ] **Step 3: Correct production metadata**

In `app/layout.tsx`:

```ts
export const metadata: Metadata = {
	metadataBase: new URL("https://gungfebrian.site"),
	title: {
		default: "Gung Febrian | Portfolio",
		template: "%s | Gung Febrian",
	},
	description:
		"Portfolio of Gung Febrian — computer vision, robotics, embedded systems, and interface work.",
	// preserve the existing Open Graph, robots, Twitter, and icon structure
};
```

Update the Open Graph description to the same evidence-backed line. Do not invent titles, employers, awards, or performance outcomes.

- [ ] **Step 4: Run focused verification**

Run: `npx tsc --noEmit && npm test`

Browser-check:

- Tab order: entrance link → Projects → Contact → chapter controls → threshold link.
- Every focused control is visible against both gallery and obsidian backgrounds.
- Archive search/filter controls and examination overlay remain usable at 390×844.
- Escape closes the examination overlay and returns focus to its originating project link.

- [ ] **Step 5: Commit the focused polish**

```bash
git add components/portfolio/MuseumChrome.tsx components/portfolio/ArchiveHall.tsx app/layout.tsx
git commit -m "fix: polish museum navigation and metadata"
```

---

### Task 5: Decide whether a generated architectural asset is needed

**Files:**
- Optional create: `public/images/artifacts/archive-threshold-*.png`
- Optional modify: `docs/museum/ASSET_INVENTORY.md`
- Optional modify: `components/portfolio/ArchiveGateway.tsx`

**Interfaces:**
- Consumes the accepted browser screenshots from Task 3.
- Produces no asset by default; generation is evidence-triggered only.

- [ ] **Step 1: Review the first coded threshold at both target viewports**

Use the existing token-built geometry first. Ask only: does the door still fail to read as architecture because the placeholder marble lacks edge detail or material separation?

- [ ] **Step 2: If the coded threshold already reads as a door, record “no new asset required”**

Do not generate decoration for its own sake. Continue to Task 6.

- [ ] **Step 3: If material evidence is insufficient, generate one architecture-only plate**

Use the `imagegen` skill without another permission prompt. Generate a seamless, front-lit cool limestone or pale marble doorway surround with no text, no artwork, no objects, no warm-cream cast, and no fake project evidence. Save the selected asset under `public/images/artifacts/`, inspect it locally, and use it only as a decorative surround or texture behind the coded semantic doorway.

- [ ] **Step 4: Document and verify any generated asset**

Update `docs/museum/ASSET_INVENTORY.md` with source/status/role. Keep it `aria-hidden`, compress it appropriately, and verify it does not materially increase initial homepage load or overpower the gilt and obsidian hierarchy.

- [ ] **Step 5: Commit only if an asset was actually added**

```bash
git add public/images/artifacts docs/museum/ASSET_INVENTORY.md components/portfolio/ArchiveGateway.tsx
git commit -m "feat: add archive threshold material plate"
```

---

### Task 6: Final browser QA, documentation, and release

**Files:**
- Modify: `docs/museum/HANDOFF.md`
- Create or modify: `docs/museum/changelog/25-08-26.md`
- Modify only if a motion decision changed: `docs/museum/DECISIONS.md`

**Interfaces:**
- Produces the final implementation record and merge-ready branch.

- [ ] **Step 1: Run the full automated verification from a clean state**

Run separately and read every exit code:

```bash
npm test
npx tsc --noEmit
npm run build
```

Expected: all tests pass, TypeScript exits 0, and Next build exits 0. The known `content/projects/embbed.mdx` `//image` warning and missing local Upstash variables may remain; do not alter owner content or invent secrets to suppress them.

- [ ] **Step 2: Run the complete desktop visit at 1200×750**

Progressively wheel through:

1. Entrance aperture.
2. Relic lamp/painting/plaque arrival.
3. Hall previous/next controls and one exhibit link focus state.
4. Doorway approach.
5. Click-through light handoff to `/projects`.
6. Archive filter, search, examination open, next/previous, Escape close.

Capture accepted screenshots of each room and check browser console errors.

- [ ] **Step 3: Run the complete mobile visit at 390×844**

Confirm:

- Full content is present without desktop pin choreography.
- No horizontal overflow.
- Corner chrome does not collide.
- Door reads as tall architecture before its label is read.
- Archive controls wrap cleanly and project plaques remain legible.
- Examination overlay keeps close/previous/next controls reachable.

- [ ] **Step 4: Verify reduced motion**

Emulate `prefers-reduced-motion: reduce`, reload, and confirm no `ScrollSmoother` instance, no pin/scrub overlap, complete static content, and plain link navigation through the threshold.

- [ ] **Step 5: Update museum documentation**

Overwrite `docs/museum/HANDOFF.md` with the new branch state, exact verification results, remaining warnings, protected files untouched, and next checkpoint. Add `docs/museum/changelog/25-08-26.md` summarizing the threshold, mobile, accessibility, metadata, tests, and asset decision. Append `DECISIONS.md` only if a motion rule was genuinely changed or reversed.

- [ ] **Step 6: Review the final diff and protected-file boundary**

Run:

```bash
git diff --check
git status --short
git diff --name-only main...HEAD
git diff -- components/sections/BeyondTheCode.tsx pnpm-workspace.yaml
```

Expected: no whitespace errors, only intended files changed, and the protected-file diff is empty.

- [ ] **Step 7: Commit documentation**

```bash
git add docs/museum/HANDOFF.md docs/museum/changelog/25-08-26.md docs/museum/DECISIONS.md
git commit -m "docs: record portfolio quality pass"
```

Stage `DECISIONS.md` only if it actually changed.

- [ ] **Step 8: Finish the branch and push**

Use `superpowers:finishing-a-development-branch`. After fresh verification, merge `codex/portfolio-quality-pass` into `main`, rerun the three automated checks on `main`, then:

```bash
git push origin main
```

Report the preservation commit, implementation commits, browser QA viewports, automated results, generated-asset decision, and remaining owner-content/environment warnings.

