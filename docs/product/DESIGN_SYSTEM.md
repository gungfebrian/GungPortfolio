# Digital Museum Design System

Status: Phase 1 working contract. Finalize after visual approval.

## Design tokens

### Color

| Token | Value | Role |
|---|---:|---|
| `--archive-obsidian` | `#07111A` | Museum entrance field and dark exhibit surfaces |
| `--archive-paper` | `#E8E1D2` | Architectural plate and primary light text |
| `--archive-ink` | `#111820` | Primary ink and hard contrast |
| `--archive-brass` | `#B3943E` | Active state, controls, dimension lines, and accession accents |
| `--archive-drafting` | `#77766F` | Secondary construction lines and metadata |

No cobalt, acid lime, or additional accent color may be introduced during the revised Phase 1.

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
| Maximum pillar rotation | `2deg` | Restrained architectural parallax |
| Maximum pillar scale | `1.06` | Depth without distortion |

Motion easing should feel precise. Avoid elastic and bouncy spring behavior.

## Pattern: Architectural Specimen

### Purpose

Introduces the archive through one central artifact and structured metadata.

### Required elements

- Transparent fragmented Ionic pillar image.
- Collection label.
- Exhibit ID.
- Discipline and location.
- Status marker.
- Thesis statement.
- Scroll cue.

### Accessibility

- Architectural artifact receives meaningful alt text.
- Decorative scan/rule elements use `aria-hidden="true"`.
- Reading order remains logical without CSS positioning.
- Reduced-motion state shows all content immediately.

## Pattern: Archive Tray

### Purpose

Lets visitors manually scan and open selected project exhibits.

### Required behavior

- Manual horizontal scroll.
- Previous/next controls update the featured project.
- Selecting a tray item updates the featured project in place.
- The featured media region supports manual horizontal inspection.
- Direct project links.
- Visible focus.
- 44px minimum controls.
- No autoplay.

### Visual treatment

- Rectangular obsidian image wells.
- Architectural-paper captions.
- Thin catalog rules.
- Antique-brass action controls.
- Existing real discipline labels.

The Archive Tray remains the visual language for the `/projects` collection. It
is no longer rendered as a six-entry rail on the homepage.

## Pattern: Museum Gateway

### Purpose

Turns Chapter 02 from a duplicate project index into a curated threshold leading
to the deeper `/projects` collection.

### Required elements

- One featured exhibit with truthful media and technical metadata.
- Direct `Open exhibit` action.
- Manual media inspection with no autoplay.
- Monumental `Enter the project archive` link with an architectural doorway frame.
- Clear focus treatment and a minimum 44px interactive target.

## Pattern: Operating System Plate

### Purpose

Explains the engineering loop as one continuous sequence: perceive, decide,
control, iterate.

### Required behavior

- Desktop may pin one chapter container while the four states progress.
- Each state uses typography, one measured line system, and restrained depth.
- Mobile is unpinned and reads as four stacked editorial plates.
- Reduced motion exposes all four states without transitional overlap.
- No additional project claims, metrics, video, canvas, or ambient animation.

## Change policy

- Phase 1 may refine spacing and type scale after screenshot review.
- Color roles, motion character, geometry constraints, and the no-autoplay rule require explicit owner approval to change.
- After Phase 1 approval, convert this contract into the project-local art-direction skill referenced in `AI_CONTEXT.md`.
