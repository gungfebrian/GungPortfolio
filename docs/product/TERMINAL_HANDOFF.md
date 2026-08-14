# Terminal Handoff — Phase 1

Last updated: 2026-08-15

## Read First

Before making changes, read these files in order:

1. `AGENTS.md`
2. `docs/product/PORTFOLIO_PRD.md`
3. `docs/product/AI_CONTEXT.md`
4. `docs/product/DESIGN_SYSTEM.md`
5. `docs/product/SKILL_PIPELINE.md`
6. The active Phase 1 plan in `docs/superpowers/plans/`

## Approved Scope

Only work on homepage Chapter 01 and Chapter 02. Do not redesign later sections or routes, and do not publish, until the owner explicitly approves this checkpoint.

## Current Implementation

- Chapter 01 is an obsidian technical-museum hero with a fragmented Ionic pillar, architectural annotations, strong paper/ink contrast, and scroll-linked parallax.
- The transition reveals Chapter 02 by changing the visual field from dark obsidian to architectural paper.
- Chapter 02 is a functional Featured Project Explorer, not a decorative carousel.
- Selecting an archive-tray card updates the featured title, tools, media, link, and active state.
- Previous/next controls change the featured project.
- The central media strip supports horizontal drag/swipe and does not autoplay.
- Motion must remain purposeful, mechanical, performant, responsive, and compatible with reduced-motion preferences.

## Next Checkpoint

1. Inspect the current implementation in the browser at desktop and mobile sizes.
2. Verify the Chapter 01 → Chapter 02 parallax transition and Featured Project Explorer interactions.
3. Fix only Phase 1 regressions or visual issues.
4. Stop and request owner approval before proceeding to later homepage sections or publishing.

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
Read AGENTS.md and docs/product/PORTFOLIO_PRD.md, docs/product/AI_CONTEXT.md, docs/product/DESIGN_SYSTEM.md, docs/product/SKILL_PIPELINE.md, and docs/product/TERMINAL_HANDOFF.md. Continue Phase 1 only: homepage Chapter 01 and Chapter 02. Preserve components/sections/BeyondTheCode.tsx and pnpm-workspace.yaml. Do not publish or expand to later sections without my approval. Start by checking git status, then run the tests and typecheck before changing anything.
```
