# AI Implementation Context

## Read-first summary

This repository contains Gung Febrian's engineering portfolio. Its permanent visual thesis is:

> Personal digital museum of experiments, machines, and systems.

The work should feel like **Classical Engineering Archive × Technical Museum × Experimental Engineering Editorial**.

## Current scope gate

Implement only the approved Phase 1 extension:

1. Homepage Chapter 01 museum entrance.
2. Homepage Chapter 02 curated featured exhibit and `/projects` gateway.
3. Homepage Chapter 03 operating system: perceive, decide, control, iterate.

Do not implement later homepage chapters, redesign project routes, rebuild contact, or publish until the owner approves this checkpoint.

## Permanent art-direction rules

- Editorial first, dashboard second.
- Asymmetric but grid-controlled.
- Monumental typography plus small archival metadata.
- Obsidian navy, architectural paper, charcoal ink, and restrained antique brass.
- Classical architecture is used as a measured technical artifact, not as mythology decoration.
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
- Decorative Greek cosplay, laurel wreaths, armor, or faux inscriptions.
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

Use the four-stage contract in `docs/product/SKILL_PIPELINE.md`:

1. `frontend-design` — art direction.
2. `imagegen` — one Ionic specimen asset.
3. GSAP React + ScrollTrigger + performance guidance — one motion-engineering layer.
4. Tests, TypeScript, build, and Playwright — verification.

## Existing implementation boundaries

- `components/portfolio/IntroPortal.tsx` owns Chapter 01 and the handoff motion.
- `components/portfolio/HeroWorkbench.tsx` owns the selected-system workbench.
- `components/portfolio/ExperimentRail.tsx` remains available but is no longer rendered on the homepage.
- `components/portfolio/OperatingSystemChapter.tsx` owns Chapter 03.
- `lib/portfolio-content.ts` owns realistic homepage project/content data.
- `lib/portfolio.ts` owns small testable portfolio utilities.
- `app/globals.css` currently contains the homepage visual system.

Preserve these boundaries during Phase 1. Do not introduce a new state-management library or animation framework.

## Approval checkpoints

Checkpoint A:

- Generated Ionic architectural artifact.
- Static desktop hero.
- Static mobile hero.

Checkpoint B:

- Mid-transition desktop state.
- Chapter 02 desktop.
- Chapter 02 mobile.
- Working featured media, exhibit link, and project-archive gateway.
- Chapter 03 desktop and mobile sequence.

Publication happens only after Checkpoint B approval.

## Follow-up after Phase 1 approval

Create a reusable project-local `gung-archive-art-direction` skill from the approved PRD and design-system contract. Do not freeze the skill before the owner has approved the actual visual result.
