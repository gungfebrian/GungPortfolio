# Digital Museum Design System

Status: Phase 1 working contract. Finalize after visual approval.

## Design tokens

### Color

| Token | Value | Role |
|---|---:|---|
| `--archive-cobalt` | `#2947FF` | Museum entrance field and primary identity |
| `--archive-bone` | `#F1F0E8` | Gallery paper and primary light text |
| `--archive-carbon` | `#0B0C0C` | Primary dark field and text |
| `--archive-acid` | `#D8FF3E` | Active state, control, and status accent |
| `--archive-blueprint` | `#2444D8` | Functional notes on bone surfaces |

No additional accent color may be introduced during Phase 1.

### Typography

| Role | Existing family | Treatment |
|---|---|---|
| Exhibit title | Condensed display | Monumental, uppercase or title case, compressed line height |
| Statement | Sans-serif | Direct, readable, medium weight |
| Catalog metadata | Monospace | Uppercase, compact scale, controlled tracking |

Do not introduce an ornamental classical serif during Phase 1.

### Geometry

- Primary exhibit surfaces: square corners or maximum 8px radius.
- Pill controls: allowed only where the current navigation language requires them.
- Rules: 1px carbon/bone lines used to establish catalog structure.
- Shadows: only when required to separate a physical specimen from its field; never use soft card elevation.

### Spacing

- Base unit: 4px.
- Micro metadata gaps: 8–12px.
- Component interior spacing: 16–24px.
- Chapter rhythm: 48–96px, responsive to viewport.
- Outer page clearance: minimum 16px mobile and 28px desktop.

## Motion tokens

| Token | Value | Use |
|---|---:|---|
| `--motion-fast` | `180ms` | Focus and control feedback |
| `--motion-ui` | `320ms` | Hover/selection transitions |
| `--motion-reveal` | `800ms` | Non-scroll entrance sequence |
| Scroll scrub | `0.9` | Desktop museum handoff |
| Maximum bust rotation | `7deg` | Restrained specimen parallax |
| Maximum bust scale | `1.08` | Depth without distortion |

Motion easing should feel precise. Avoid elastic and bouncy spring behavior.

## Pattern: Museum Specimen

### Purpose

Introduces the archive through one central artifact and structured metadata.

### Required elements

- Transparent artifact image.
- Collection label.
- Exhibit ID.
- Discipline and location.
- Status marker.
- Thesis statement.
- Scroll cue.

### Accessibility

- Artifact receives meaningful alt text.
- Decorative scan/rule elements use `aria-hidden="true"`.
- Reading order remains logical without CSS positioning.
- Reduced-motion state shows all content immediately.

## Pattern: Archive Tray

### Purpose

Lets visitors manually scan and open selected project exhibits.

### Required behavior

- Manual horizontal scroll.
- Previous/next controls.
- Direct project links.
- Visible focus.
- 44px minimum controls.
- No autoplay.

### Visual treatment

- Rectangular black image wells.
- Bone captions.
- Thin catalog rules.
- Acid-lime action controls.
- Existing real discipline labels.

## Change policy

- Phase 1 may refine spacing and type scale after screenshot review.
- Color roles, motion character, geometry constraints, and the no-autoplay rule require explicit owner approval to change.
- After Phase 1 approval, convert this contract into the project-local art-direction skill referenced in `AI_CONTEXT.md`.
