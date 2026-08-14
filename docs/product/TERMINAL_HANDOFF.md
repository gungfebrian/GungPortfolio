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

Only work on homepage Chapter 01, Chapter 02, and the newly approved Chapter 03. Do not redesign later sections or routes, and do not publish, until the owner explicitly approves this checkpoint.

## Current Implementation

- Chapter 01 is an obsidian technical-museum hero with a fragmented Ionic pillar, architectural annotations, strong paper/ink contrast, and scroll-linked parallax.
- The transition reveals Chapter 02 by changing the visual field from dark obsidian to architectural paper.
- Chapter 02 is one curated Featured Project Explorer plus a gateway into `/projects`.
- The central media strip supports horizontal drag/swipe and does not autoplay.
- Chapter 03 presents `Perceive → Decide → Control → Iterate` as one long-scroll operating-system sequence.
- Motion must remain purposeful, mechanical, performant, responsive, and compatible with reduced-motion preferences.

## Next Checkpoint

1. Implement the approved Greek architectural-plate redesign documented in `docs/superpowers/specs/2026-08-15-greek-museum-three-chapter-design.md`.
2. Verify the Chapter 01 → Chapter 02 parallax transition, Featured Project Explorer, archive gateway, and Chapter 03 sequence.
3. Fix only approved Chapters 01–03 regressions or visual issues.
4. Stop and request owner approval before proceeding to later homepage sections, project-route redesign, or publishing.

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
Read AGENTS.md and docs/product/PORTFOLIO_PRD.md, docs/product/AI_CONTEXT.md, docs/product/DESIGN_SYSTEM.md, docs/product/SKILL_PIPELINE.md, docs/product/TERMINAL_HANDOFF.md, and docs/superpowers/specs/2026-08-15-greek-museum-three-chapter-design.md. Continue the approved Phase 1 extension only: homepage Chapter 01, Chapter 02, and Chapter 03. Preserve components/sections/BeyondTheCode.tsx, pnpm-lock.yaml, and pnpm-workspace.yaml. Do not publish or expand to later sections without my approval. Start by checking git status, then run the tests and typecheck before changing anything.
```
