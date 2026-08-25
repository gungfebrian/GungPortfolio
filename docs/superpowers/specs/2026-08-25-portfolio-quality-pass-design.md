# Portfolio Quality Pass and Threshold Repair

Status: Owner-approved direction, August 25, 2026.

## Objective

Bring the approved Digital Museum homepage and `/projects` archive to a
production-ready quality bar without replacing their existing art direction.
The priority defect is the homepage exit: its current light-filled square reads
as a framed placard rather than a door. The pass also closes focused interaction,
accessibility, metadata, and release-quality gaps found during a browser audit.

The current state is preserved in commit `e8be601` and pushed to `origin/main`
before implementation begins.

## Scope

Included:

- Homepage Chapters 01–03 and the `/projects` archive room.
- The homepage-to-archive threshold and its route handoff.
- Shared museum geometry where repeated shadow-box construction benefits from a
  small reusable component.
- Focus states, interactive target sizing, keyboard behavior, reduced-motion
  fallbacks, and page-level overflow checks.
- Mobile-specific composition and pacing, treated as a designed museum visit
  rather than a scaled-down desktop scene.
- Safe build-quality cleanup that does not change owner-authored project content,
  including route metadata configuration.
- Updates to current museum handoff/changelog documentation.

Excluded:

- `components/sections/BeyondTheCode.tsx` and `pnpm-workspace.yaml`.
- Redesigning `/projects/[slug]`, `/contact`, or the About chapter.
- New homepage chapters, new content claims, new dependencies, or publishing.
- Replacing the cool gallery / obsidian / brass visual language.
- Autoplay, ambient motion, scroll hijacking, or a third accent color.

## Design direction

### Threshold repair

Replace the current square light panel with a tall rectangular threshold that
has an unmistakable spatial sequence:

1. A darker opening plane establishes the near side of the wall.
2. Four depth faces create visible left/right jambs, a lintel, and a sill.
3. A warm daylight plane sits behind the opening at real negative z-depth.
4. A restrained door-specific detail, such as a small handle and floor
   transition, reinforces that this is an exit rather than a poster.
5. The label remains monumental and direct, but is composed as wayfinding in
   the threshold instead of being centered like title text on a card.

The threshold remains a single semantic link to `/projects`. Its click motion
pushes the threshold past the visitor, fades the sign, fills the viewport with
light, and then navigates. Modified clicks and reduced-motion navigation retain
normal browser behavior.

### Reusable geometry

Extract the repeated four-face depth construction into a focused museum utility
component or primitive with a narrow API. It must keep layout in Tailwind,
motion on `data-museum` hooks, and all scene lengths in `vmin`. The primitive
must not become a general design-system abstraction or alter the existing
entrance camera behavior.

### Focused polish

- Preserve the corner-only museum chrome and correct any small interaction
  affordance issues discovered in the audit.
- Keep the archive's manual filtering, search, examination overlay, and keyboard
  navigation behavior intact while tightening responsive spacing and focus
  visibility where needed.
- Ensure informative project media has meaningful accessible text and structural
  faces remain hidden from assistive technology.
- Add `metadataBase` from the existing production URL so production builds do
  not fall back to localhost for metadata resolution.

### Art direction and asset policy

The pass must remain recognizably authored rather than settling into common
AI-generated portfolio patterns. Keep the existing cool stone, obsidian, gilt,
catalog type, deadpan copy, and one-object-per-room discipline. Do not introduce
glass cards, aurora or mesh gradients, floating abstract technology shapes,
oversized marketing claims, decorative numbering, or a second accent color.

Use the repository's real frame plates and project evidence first. A new visual
asset may be generated only when it solves a concrete architectural gap that
the current plates cannot solve, and it must read as museum architecture rather
than fabricated project evidence. Generated imagery may never impersonate a
real project outcome.

### Mobile composition

- Preserve the same entrance → relic → hall → threshold narrative at 390px.
- Size the threshold as a tall, immediately recognizable doorway with adequate
  breathing room around the corner chrome.
- Keep labels readable without covering the opening or colliding with controls.
- Avoid desktop-style pinned choreography on compact screens; use intentional
  static or gently revealed compositions with the full content present.
- Keep all controls at least 44px and prevent page-level horizontal overflow.

## Motion and accessibility constraints

- GSAP remains the only animation implementation for museum motion.
- Preserve the existing entrance and relic motion profiles unless browser QA
  shows a concrete regression.
- Keep the threshold transition compositor-friendly: transform, opacity, and
  filter only; no layout animation.
- Under 900px and under reduced motion, render a complete static threshold with
  no perspective dependency and a usable 44px-or-larger link target.
- The semantic reading order must remain meaningful without 3D transforms.
- Do not claim WCAG certification or Core Web Vitals numbers; report measured
  checks and their limits.

## Verification

Automated checks:

```bash
npm test
npx tsc --noEmit
npm run build
```

Browser checks:

- 1200×750: entrance, relic arrival, hall controls, threshold, and route handoff.
- 390×844: entrance, archive filters/search, examination overlay, and threshold.
- Progressive wheel scrolling rather than only programmatic jumps, to catch
  empty pinned states and timing regressions.
- Keyboard focus for corner navigation, archive controls, examination close/
  previous/next, and the threshold link.
- Reduced-motion mode: complete static content, no pin/scrub overlap, and plain
  route navigation.
- No page-level horizontal overflow and no console errors on tested routes.

## Documentation

Update `docs/museum/HANDOFF.md` with the final state, known limitations, and
verification results. Add a dated changelog entry for this pass. Update
`docs/museum/DECISIONS.md` only if a motion decision is changed or reversed.
