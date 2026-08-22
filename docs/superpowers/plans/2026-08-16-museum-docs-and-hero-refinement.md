# Museum Brand Docs, Worktree Integration, and Hero Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fold the already-built three-chapter museum homepage (`codex/greek-museum-three-chapter` worktree branch) into `UpdateV2`, formalize icon/brand/layout-inspiration guidance in the design system, densify Chapter 01's architectural drafting detail, and verify the result.

**Architecture:** No new components or subsystems. This plan integrates existing, already-tested code from a sibling git worktree, extends one existing markdown doc and one existing markdown router doc, and adds CSS-only detail to one existing component's drafting layer.

**Tech Stack:** Next.js (App Router), React, GSAP + `@gsap/react` (`useGSAP`, `ScrollTrigger`), Tailwind/CSS, `pnpm`, Node's built-in test runner (`node --test`).

## Global Constraints

- Do not modify the content of `components/sections/BeyondTheCode.tsx` or `pnpm-workspace.yaml` — these are the owner's own in-progress edits and out of scope.
- No new animation framework, no `ScrollSmoother`/scroll-hijacking layer, no canvas/WebGL/Simplex Noise.
- No state-management library.
- No icon-library-wide migration — existing `lucide-react` usage stays as-is; Phosphor is documented as the standard for new icon usage only, and this plan introduces no new icon usage.
- Animate only `transform` and `opacity` in new motion code; the only non-compositor transition is the chapter background-color handoff that already exists.
- Respect `prefers-reduced-motion` — do not remove or bypass the existing `getIntroMotionProfile` gating in `IntroPortal.tsx`.
- Do not publish. Stop after Task 4 for owner review.
- Spec of record: `docs/superpowers/specs/2026-08-16-museum-docs-and-hero-refinement-design.md` (and the three-chapter spec it continues, `docs/superpowers/specs/2026-08-15-greek-museum-three-chapter-design.md`).

---

### Task 1: Design system documentation — Icon System, Brand Identity, Layout Inspiration

**Files:**
- Modify: `docs/product/DESIGN_SYSTEM.md`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: nothing (pure documentation, independent of other tasks).
- Produces: three new `##`-level sections in `DESIGN_SYSTEM.md` (`Icon System`, `Brand Identity`, `Layout Inspiration`) and one new sentence in `AGENTS.md` that later work (and future sessions) can rely on as the icon/brand standard.

- [ ] **Step 1: Insert the three new sections into `docs/product/DESIGN_SYSTEM.md`**

Find this exact text near the end of the file (end of the "Pattern: Operating System Plate" section, right before "## Change policy"):

```
Mobile presents four stacked editorial plates with gentle image/text reveals and
no pinning. Reduced motion exposes all four states without transitional
overlap.

## Change policy
```

Replace it with:

```
Mobile presents four stacked editorial plates with gentle image/text reveals and
no pinning. Reduced motion exposes all four states without transitional
overlap.

## Icon System

Standard: [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/react`)
for any new, generic UI icon introduced from this point forward — nav
controls, arrows, scroll cues, close/menu affordances, drafting-motif glyphs
(ruler, compass, scan).

Weight: `light` or `duotone` at thin stroke width, matching the
pencil-and-ink linework aesthetic. Pick one weight and use it consistently;
do not mix weights within one chapter.

Existing `lucide-react` icons already shipped in components (`ArrowRight`,
`ArrowUpRight`, `ArrowLeft`, `Search`, etc. across `components/portfolio/*`
and `components/sections/*`) are not retrofitted. Only new icon usage
adopts Phosphor.

Brand logo components (`components/icons/TedxLogo.tsx`, `AiesecLogo.tsx`,
`AppleLogo.tsx`) are marks, not generic icons, and are out of scope for
either icon library.

## Brand Identity

Positioning: "Digital Museum of Machines — an archive of systems built to
perceive, decide, and act."

Voice: precise, technical, understated. Catalog language (IDs, dimensions,
discipline, status) carries authority instead of marketing adjectives.

Visual identity pillars: one central architectural specimen per chapter,
hard obsidian/paper contrast, catalog metadata as a design element rather
than decoration, restrained brass reserved for the only "active" accents.

Explicit anti-patterns — what keeps the hero from reading as generic
AI-tool output:

- No gradient-mesh or aurora backgrounds.
- No glassmorphism or frosted panels.
- No floating 3D blobs, orbiting icon rings, or stock "abstract tech" renders.
- No centered-hero-with-particles template.
- No emoji or decorative flourishes that carry no information.
- Every drafting line, tick, or label must reference something real (a
  dimension, an ID, a scale) — never purely ornamental.

## Layout Inspiration

References: [The Triadic Ballet AI](https://www.thetriadicballetai.com/) and
[Nabil Issa](https://nabilissa.com/).

Borrowed techniques: monumental typography with masked line reveals, one
dominant central specimen, layered elements moving at different parallax
rates during a pinned transition, chapter-to-chapter handoffs, static
typographic passages between orchestrated sequences for pacing.

Explicitly not borrowed: Bauhaus primary-color geometric shapes, video
backgrounds, `ScrollSmoother`/scroll-hijacking, Simplex Noise, WebGL/canvas —
already excluded by "Motion implementation constraints" in the three-chapter
spec; this section records why, it does not loosen those constraints.

## Change policy
```

- [ ] **Step 2: Verify the sections landed correctly**

Run:

```bash
grep -n "^## Icon System\|^## Brand Identity\|^## Layout Inspiration\|^## Change policy" docs/product/DESIGN_SYSTEM.md
```

Expected: four matching lines, in that order, with `Icon System` appearing
before `Brand Identity`, before `Layout Inspiration`, before `Change policy`.

- [ ] **Step 3: Add the icon pointer to `AGENTS.md`**

Find this exact text:

```
The owner approved Chapter 03 on August 15, 2026. Chapter 02 is now a single
featured exhibit plus a gateway to `/projects`; it must not duplicate the full
project archive as a homepage carousel.

Do not publish or redesign later routes until the current checkpoint is approved by the owner.
```

Replace it with:

```
The owner approved Chapter 03 on August 15, 2026. Chapter 02 is now a single
featured exhibit plus a gateway to `/projects`; it must not duplicate the full
project archive as a homepage carousel.

New generic UI icons (nav controls, drafting motifs, scroll cues) follow the
Phosphor standard documented in `docs/product/DESIGN_SYSTEM.md` under Icon
System. Existing `lucide-react` icons already shipped are not retrofitted.

Before ending a session, update `docs/product/TERMINAL_HANDOFF.md` with the
current implementation state, what changed, and the next checkpoint — every
session, not only large ones. This is how the next agent (or the owner)
picks up context without re-deriving it.

Do not publish or redesign later routes until the current checkpoint is approved by the owner.
```

- [ ] **Step 4: Verify**

Run:

```bash
grep -n "Phosphor standard" AGENTS.md
```

Expected: one matching line.

- [ ] **Step 5: Commit**

```bash
git add docs/product/DESIGN_SYSTEM.md AGENTS.md
git commit -m "docs: add icon system, brand identity, and layout inspiration guidance"
```

---

### Task 2: Integrate the finished worktree branch into `UpdateV2`

**Files:**
- No file content authored by this task — it merges committed history from `codex/greek-museum-three-chapter` and reconciles the owner's uncommitted edits.
- Modify: `.gitignore` (add `output/`)

**Interfaces:**
- Consumes: the `codex/greek-museum-three-chapter` branch, which already contains `IntroPortal.tsx`, `SelectedSystemsChapter.tsx`, `HeroWorkbench.tsx`, `OperatingSystemChapter.tsx`, `lib/portfolio-content.ts`, `lib/portfolio.ts`, and their tests.
- Produces: `UpdateV2`'s working tree updated with all of the above, with the owner's uncommitted `BeyondTheCode.tsx` and lockfile/workspace edits preserved on top. Task 3 depends on this task's `IntroPortal.tsx` and `app/globals.css` being present in the main worktree at `/Users/gung/Documents/CodingProject/gungporto`.

- [ ] **Step 1: Confirm starting state in the main worktree**

Run (from `/Users/gung/Documents/CodingProject/gungporto`):

```bash
git status --porcelain
```

Expected: modified `components/sections/BeyondTheCode.tsx`, modified
`pnpm-lock.yaml`, untracked `pnpm-workspace.yaml`. If anything else is
listed, stop and report it before continuing — do not stash unknown changes.

- [ ] **Step 2: Stash the owner's uncommitted edits**

```bash
git stash push -u -m "owner edits: BeyondTheCode + lockfile + workspace"
```

Expected: stash created, `git status --porcelain` now prints nothing.

- [ ] **Step 3: Commit the worktree's two pending fixes**

```bash
cd /Users/gung/Documents/CodingProject/gungporto/.worktrees/greek-museum-three-chapter
git status --porcelain
```

Expected: modified `app/globals.css`, modified `components/portfolio/IntroPortal.tsx`.

```bash
git add app/globals.css components/portfolio/IntroPortal.tsx
git commit -m "fix: stabilize specimen reveal overflow and desktop breakpoint"
```

- [ ] **Step 4: Merge the branch into `UpdateV2`**

```bash
cd /Users/gung/Documents/CodingProject/gungporto
git merge codex/greek-museum-three-chapter -m "merge: integrate three-chapter museum homepage"
```

Expected: fast-forward or clean merge commit, no conflicts (verified in the
design spec that this branch does not touch `BeyondTheCode.tsx` or
`pnpm-workspace.yaml`, and the lockfile has no working-tree changes to
conflict with at this point because Step 2 stashed them).

- [ ] **Step 5: Restore the owner's stashed edits**

```bash
git stash pop
```

Expected: applies cleanly, or conflicts only in `pnpm-lock.yaml`. If
`pnpm-lock.yaml` conflicts, resolve by keeping the merged version — Step 6
regenerates the lockfile regardless:

```bash
git checkout --ours pnpm-lock.yaml
git add pnpm-lock.yaml
```

If any file other than `pnpm-lock.yaml` conflicts, stop and report it rather
than guessing a resolution.

- [ ] **Step 6: Regenerate the lockfile**

```bash
pnpm install
```

Expected: exits 0, `pnpm-lock.yaml` updated in place.

- [ ] **Step 7: Verify the owner's files are intact**

```bash
git diff --stat -- components/sections/BeyondTheCode.tsx
git status --porcelain -- pnpm-workspace.yaml
```

Expected: `BeyondTheCode.tsx` still shows the owner's original uncommitted
diff; `pnpm-workspace.yaml` still shows as untracked (`??`).

- [ ] **Step 8: Remove the stray Playwright output directory and ignore it**

```bash
rm -rf output/
```

In `.gitignore`, find:

```
.next/
out/
build/
dist/
.open-next/
coverage/
.turbo/
```

Replace with:

```
.next/
out/
build/
dist/
.open-next/
coverage/
.turbo/
output/
```

- [ ] **Step 9: Commit the gitignore change**

```bash
git add .gitignore
git commit -m "chore: ignore playwright output directory"
```

---

### Task 3: Chapter 01 drafting density refinement

**Files:**
- Modify: `components/portfolio/IntroPortal.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: the merged `.museum-plate__drafting` markup and `.museum-guide`,
  `.museum-dimension`, `.museum-datum` CSS classes produced by Task 2's
  baseline.
- Produces: new CSS classes `.museum-guide--horizontal-b`,
  `.museum-guide--vertical-b`, `.museum-dimension--shaft`,
  `.museum-annotation`, and a blueprint-grid background on
  `.museum-intro__pin`. Nothing downstream in this plan consumes these
  names, but they extend the pattern documented in
  `docs/product/DESIGN_SYSTEM.md` under "Pattern: Architectural Specimen".

- [ ] **Step 1: Add the blueprint grid to the obsidian field**

In `app/globals.css`, find:

```css
.museum-intro__pin { position: relative; min-height: 100svh; overflow: hidden; isolation: isolate; background: #07111a; color: #e8e1d2; }
```

Replace with:

```css
.museum-intro__pin { position: relative; min-height: 100svh; overflow: hidden; isolation: isolate; background-color: #07111a; background-image: linear-gradient(rgb(232 225 210 / 6%) 1px, transparent 1px), linear-gradient(90deg, rgb(232 225 210 / 6%) 1px, transparent 1px); background-size: 56px 56px; color: #e8e1d2; }
```

- [ ] **Step 2: Add the new drafting elements to the plate markup**

In `components/portfolio/IntroPortal.tsx`, find:

```tsx
					<div className="museum-plate__drafting" aria-hidden="true">
						<span className="museum-guide museum-guide--horizontal" />
						<span className="museum-guide museum-guide--vertical" />
						<span className="museum-dimension museum-dimension--height"><i /><b>H / 01</b><i /></span>
						<span className="museum-dimension museum-dimension--capital"><i /><b>CAP / A</b><i /></span>
						<span className="museum-datum museum-datum--a">A</span>
						<span className="museum-datum museum-datum--b">B</span>
					</div>
```

Replace with:

```tsx
					<div className="museum-plate__drafting" aria-hidden="true">
						<span className="museum-guide museum-guide--horizontal" />
						<span className="museum-guide museum-guide--horizontal museum-guide--horizontal-b" />
						<span className="museum-guide museum-guide--vertical" />
						<span className="museum-guide museum-guide--vertical museum-guide--vertical-b" />
						<span className="museum-dimension museum-dimension--height"><i /><b>H / 01</b><i /></span>
						<span className="museum-dimension museum-dimension--capital"><i /><b>CAP / A</b><i /></span>
						<span className="museum-dimension museum-dimension--shaft"><i /><b>SHAFT / B</b><i /></span>
						<span className="museum-datum museum-datum--a">A</span>
						<span className="museum-datum museum-datum--b">B</span>
						<span className="museum-annotation">SCALE 1:12</span>
					</div>
```

- [ ] **Step 3: Add CSS for the new elements**

In `app/globals.css`, find:

```css
.museum-datum--a { top: 18%; right: 3%; }
.museum-datum--b { right: 3%; bottom: 15%; }
```

Replace with:

```css
.museum-datum--a { top: 18%; right: 3%; }
.museum-datum--b { right: 3%; bottom: 15%; }
.museum-guide--horizontal-b { top: 74%; }
.museum-guide--vertical-b { left: 22%; }
.museum-dimension--shaft { top: 58%; right: 8%; left: 8%; justify-content: space-between; border-bottom: 1px solid #b3943e; }
.museum-dimension--shaft i { margin-bottom: -3px; }
.museum-dimension--shaft b { margin-bottom: -14px; padding: 0 5px; background: #e8e1d2; }
.museum-annotation { position: absolute; z-index: 4; right: 8%; bottom: 5%; color: #77766f; font: 600 .5rem/1 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .08em; text-transform: uppercase; }
```

- [ ] **Step 4: Extend the entrance timeline to animate the new elements**

In `components/portfolio/IntroPortal.tsx`, find:

```tsx
				.from(".museum-guide--horizontal, .museum-dimension--capital", { autoAlpha: 0, scaleX: 0, transformOrigin: "left", duration: 0.5, stagger: 0.05 }, "<0.12")
				.from(".museum-guide--vertical, .museum-dimension--height", { autoAlpha: 0, scaleY: 0, transformOrigin: "top", duration: 0.5, stagger: 0.05 }, "<")
				.from(".museum-catalog > div", { autoAlpha: 0, y: 12, duration: 0.42, stagger: 0.05 }, "<0.08");
```

Replace with:

```tsx
				.from(".museum-guide--horizontal, .museum-dimension--capital, .museum-dimension--shaft", { autoAlpha: 0, scaleX: 0, transformOrigin: "left", duration: 0.5, stagger: 0.05 }, "<0.12")
				.from(".museum-guide--vertical, .museum-dimension--height", { autoAlpha: 0, scaleY: 0, transformOrigin: "top", duration: 0.5, stagger: 0.05 }, "<")
				.from(".museum-catalog > div, .museum-annotation", { autoAlpha: 0, y: 12, duration: 0.42, stagger: 0.05 }, "<0.08");
```

(`.museum-guide--horizontal-b` and `.museum-guide--vertical-b` are already
matched by the existing `.museum-guide--horizontal` / `.museum-guide--vertical`
selectors because Step 2 gave them both classes — no new selector needed.)

- [ ] **Step 5: Extend the handoff fade-out to include the new annotation**

In `components/portfolio/IntroPortal.tsx`, find:

```tsx
				.to(".museum-dimension, .museum-datum, .museum-intro__cue", { autoAlpha: 0 }, 0.22)
```

Replace with:

```tsx
				.to(".museum-dimension, .museum-datum, .museum-intro__cue, .museum-annotation", { autoAlpha: 0 }, 0.22)
```

- [ ] **Step 6: Verify the new classes are wired correctly**

```bash
grep -n "museum-guide--horizontal-b\|museum-guide--vertical-b\|museum-dimension--shaft\|museum-annotation" components/portfolio/IntroPortal.tsx app/globals.css
```

Expected: both files list all four class names.

- [ ] **Step 7: Commit**

```bash
git add components/portfolio/IntroPortal.tsx app/globals.css
git commit -m "feat: densify Chapter 01 architectural drafting detail"
```

---

### Task 4: Verification

**Files:** none (verification only).

**Interfaces:**
- Consumes: the fully merged and refined homepage from Tasks 1–3.
- Produces: a pass/fail report presented to the owner. No further tasks depend on this one.

- [ ] **Step 1: Run the test suite**

```bash
npm test
```

Expected: all tests pass (10/10 prior to this plan; no new tests were added,
none should regress).

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Production build**

```bash
npm run build
```

Expected: build succeeds. Pre-existing non-blocking warnings (extra
`//image` field in `content/projects/embbed.mdx`, missing Upstash env vars,
missing `metadataBase`, stale Browserslist data) are acceptable; any new
warning or error is not.

- [ ] **Step 4: Start the dev server**

```bash
npm run dev
```

Leave running for the browser QA steps below.

- [ ] **Step 5: Browser QA — desktop**

Using `claude-in-chrome`, navigate to `http://localhost:3000` at a desktop
viewport width (≥1280px) and check:

- Chapter 01 entrance: monumental title resolves from masks, plate opens,
  pillar segments resolve capital → shaft → base, all four drafting
  guides/dimensions/annotation (including the two added in Task 3) register
  in place, blueprint grid is visible but subtle.
- Scroll through the Chapter 01 → 02 handoff: pillar fragments separate into
  the doorway frame, field flips from obsidian to paper, layers move at
  visibly different rates (parallax reads, not flat).
- Chapter 02: featured exhibit media strip is draggable, "Enter the project
  archive" link is present and points to `/projects`.
- Chapter 03: all four Perceive/Decide/Control/Iterate states are reachable
  by scrolling, trace progress bar advances.
- No visual clipping or overlap at 1280px and 1920px.

- [ ] **Step 6: Browser QA — mobile**

Resize to 390px width (or use device emulation) and repeat the same
walkthrough. Confirm no page-level horizontal overflow (`document.documentElement.scrollWidth` should not exceed `window.innerWidth`), all three
chapters are unpinned and directly readable, and Chapter 02/03 controls meet
the 44px minimum target size.

- [ ] **Step 7: Browser QA — reduced motion**

Emulate `prefers-reduced-motion: reduce` and reload. Confirm all content in
all three chapters is immediately visible with no pin, scrub, rotation, or
transitional overlap.

- [ ] **Step 8: Browser QA — keyboard and console**

Tab through the fixed navigation, the Chapter 02 exhibit link, and the
"Enter the project archive" gateway link — confirm visible focus on each.
Check `read_console_messages` for errors during the full scroll walkthrough.

- [ ] **Step 9: Report results**

Summarize pass/fail for each of Steps 1–8 to the owner. Do not commit
anything in this task (it produces no file changes) and do not publish —
stop here for owner approval per the Global Constraints.

---

### Task 5: Update the handoff note for the next session

**Files:**
- Modify: `docs/product/TERMINAL_HANDOFF.md`

**Interfaces:**
- Consumes: the outcome of Task 4 (pass/fail status).
- Produces: an up-to-date handoff note. No later task depends on it; this
  is the terminal task of the plan.

- [ ] **Step 1: Update the handoff note**

In `docs/product/TERMINAL_HANDOFF.md`, replace the entire file content with:

```markdown
# Terminal Handoff — Phase 1

Last updated: 2026-08-16

## Read First

Before making changes, read these files in order:

1. `AGENTS.md`
2. `docs/product/PORTFOLIO_PRD.md`
3. `docs/product/AI_CONTEXT.md`
4. `docs/product/DESIGN_SYSTEM.md`
5. `docs/product/SKILL_PIPELINE.md`
6. The active Phase 1 plan in `docs/superpowers/plans/`

## Approved Scope

Only work on homepage Chapter 01, Chapter 02, and Chapter 03. Do not redesign later sections or routes, and do not publish, until the owner explicitly approves this checkpoint.

## Current Implementation

- The three-chapter museum homepage (previously built on the `codex/greek-museum-three-chapter` worktree branch) is merged into `UpdateV2`.
- Chapter 01 is an obsidian technical-museum hero with a fragmented Ionic pillar, a faint blueprint grid, densified construction/dimension/annotation drafting detail, and scroll-linked parallax into Chapter 02.
- Chapter 02 is one curated Featured Project Explorer (`HeroWorkbench.tsx`) plus a "Enter the project archive" gateway to `/projects` (`SelectedSystemsChapter.tsx`). No six-entry homepage rail.
- Chapter 03 (`OperatingSystemChapter.tsx`) presents `Perceive → Decide → Control → Iterate` as one pinned desktop sequence / stacked mobile sequence.
- `docs/product/DESIGN_SYSTEM.md` now documents the Icon System (Phosphor for new icons, existing `lucide-react` left alone), Brand Identity, and Layout Inspiration (The Triadic Ballet AI, Nabil Issa) — read this before any new visual work.
- Motion remains GSAP/`useGSAP`/`ScrollTrigger` only, respects `prefers-reduced-motion`, and is performant/responsive.

## Next Checkpoint

1. Review the Task 4 verification results (tests, typecheck, build, browser QA at desktop/390px/reduced-motion) presented by the previous session.
2. Fix only approved Chapters 01–03 regressions or visual issues found in that QA pass.
3. Stop and request owner approval before proceeding to later homepage sections, project-route redesign, or publishing.

## Preserve Unrelated Owner Changes

Do not modify, stage, or commit these unless the owner explicitly expands the scope:

- `components/sections/BeyondTheCode.tsx`
- `pnpm-workspace.yaml`

## Verification

Run:

```bash
npm test
npx tsc --noEmit
npm run build
npm run dev
```

Known non-blocking build warnings currently include the extra `//image` field in `content/projects/embbed.mdx`, missing Upstash environment variables, a missing `metadataBase`, and stale Browserslist data.

## Paste into a New Terminal Agent

```text
Read AGENTS.md and docs/product/PORTFOLIO_PRD.md, docs/product/AI_CONTEXT.md, docs/product/DESIGN_SYSTEM.md, docs/product/SKILL_PIPELINE.md, docs/product/TERMINAL_HANDOFF.md. Continue the approved Phase 1 extension only: homepage Chapter 01, Chapter 02, and Chapter 03. Preserve components/sections/BeyondTheCode.tsx and pnpm-workspace.yaml. Do not publish or expand to later sections without my approval. Start by checking git status, then run the tests and typecheck before changing anything.
```
```

- [ ] **Step 2: Commit**

```bash
git add docs/product/TERMINAL_HANDOFF.md
git commit -m "docs: refresh terminal handoff for merged three-chapter homepage"
```

---

## Self-review notes

- **Spec coverage:** Part 1 (docs) → Task 1. Part 2 (worktree integration)
  → Task 2. Part 3 (drafting density) → Task 3. Part 4 (verification) →
  Task 4. Owner's standing request for a next-session handoff note → Task 5,
  reusing the existing `TERMINAL_HANDOFF.md` pattern instead of a new file.
- **Placeholder scan:** no TBD/TODO; every step has literal file paths,
  exact old/new text blocks, or exact commands.
- **Type consistency:** CSS class names introduced in Task 3 Step 2 (JSX)
  match exactly the selectors defined in Task 3 Steps 1 and 3 (CSS), and the
  selectors referenced in Task 3 Steps 4–5 (GSAP timeline).
