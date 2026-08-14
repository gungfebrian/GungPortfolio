# AI Implementation Context

## Read-first summary

This repository contains Gung Febrian's engineering portfolio. Its permanent visual thesis is:

> Personal digital museum of experiments, machines, and systems.

The work should feel like **Technical Museum × Digital Archive × Experimental Engineering Editorial**.

## Current scope gate

Implement only Phase 1:

1. Homepage Chapter 01 museum entrance.
2. Homepage Chapter 02 selected systems and existing carousel.

Do not implement later homepage chapters, redesign project details, or rebuild contact until the owner approves Phase 1.

## Permanent art-direction rules

- Editorial first, dashboard second.
- Asymmetric but grid-controlled.
- Monumental typography plus small archival metadata.
- Warm bone white, carbon, deep cobalt, and restrained acid lime.
- Classical marble is used as a metaphor for craft, not as mythology decoration.
- Motion is mechanical, curatorial, and instrument-like.
- Parallax communicates depth and transition.

## Never use

- Generic bento grids.
- SaaS hero layouts.
- Glassmorphism.
- Random gradients.
- Grain or wallpaper texture.
- Excessive rounded containers.
- Excessive shadows.
- Generic icon-dashboard composition.
- Decorative Greek columns, laurel wreaths, armor, or faux inscriptions.
- Autoplay carousel.
- Meaningless floating animation.

## Content vocabulary

Preferred component language:

- Archive index
- Specimen
- Exhibit
- Catalog label
- Field note
- System trace
- Instrument panel
- Archive tray
- Exhibit ID
- Active experiment

Avoid empty labels such as `innovative`, `cutting-edge`, `world-class`, and `revolutionary` unless supported by evidence.

## Phase 1 skill pipeline

1. `writing-plans` / `executing-plans` — scope and checkpoints.
2. `frontend-design` — composition, hierarchy, typography, and distinctive visual decisions.
3. `design-system` — token and pattern consistency.
4. `imagegen` — the single marble museum specimen.
5. `gsap-react` — React-safe lifecycle and cleanup.
6. `gsap-scrolltrigger` — pinned scroll transition and restrained parallax.
7. `gsap-performance` — transforms, opacity, limited layers, and no layout thrashing.
8. `design:accessibility-review` — WCAG-informed review after implementation.
9. In-app browser testing — responsive, keyboard, motion, and carousel verification.
10. `sites:sites-hosting` — only after explicit publish approval.

## Existing implementation boundaries

- `components/portfolio/IntroPortal.tsx` owns Chapter 01 and the handoff motion.
- `components/portfolio/HeroWorkbench.tsx` owns the selected-system workbench.
- `components/portfolio/ExperimentRail.tsx` owns the horizontal carousel.
- `lib/portfolio-content.ts` owns realistic homepage project/content data.
- `lib/portfolio.ts` owns small testable portfolio utilities.
- `app/globals.css` currently contains the homepage visual system.

Preserve these boundaries during Phase 1. Do not introduce a new state-management library or animation framework.

## Approval checkpoints

Checkpoint A:

- Generated marble artifact.
- Static desktop hero.
- Static mobile hero.

Checkpoint B:

- Mid-transition desktop state.
- Chapter 02 desktop.
- Chapter 02 mobile.
- Working carousel controls and project links.

Publication happens only after Checkpoint B approval.

## Follow-up after Phase 1 approval

Create a reusable project-local `gung-archive-art-direction` skill from the approved PRD and design-system contract. Do not freeze the skill before the owner has approved the actual visual result.
