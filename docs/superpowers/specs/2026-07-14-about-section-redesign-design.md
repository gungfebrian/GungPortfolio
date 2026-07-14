# About Section Redesign — Design

**Date:** 2026-07-14
**Scope:** `components/sections/About.tsx` + first-time shadcn/ui setup

## Problem

The current About section center-stacks a huge heading, an orbiting photo widget
(rings, floating specialty chips, pointer tilt), two paragraphs, CTA buttons, an
availability badge, and a stats strip. There is no clear focal point or reading
path — it reads as cluttered/"AI generated". Goal: simple but impressive, built
on shadcn/ui primitives, keeping a parallax photo as the centerpiece.

## Decisions (confirmed with user)

- Keep the photo as the centerpiece, drop the orbit rings, floating chips, and
  pointer tilt.
- Two-column split layout on desktop: photo left, content right.
- Proper shadcn/ui install via CLI (not hand-rolled copies).
- Of the supporting elements, only the faint Scene3D background survives.
  Stats strip, availability badge, and hover tilt are removed.

## Layout

Two-column grid on desktop (`lg:grid-cols-2`, gap ~16), stacked on mobile with
the photo first. Container max-width ~`max-w-6xl`, generous vertical padding
matching the current section (`py-32 md:py-48`). The Scene3D canvas stays as an
absolute background at reduced opacity, behind everything, pointer-events-none.

### Left column — photo

- Existing profile image (`/images/profile/Untitled.png`) in a `rounded-2xl`
  frame with a hairline border (`border-white/10`) and deep shadow. No circle,
  no rings, no chips.
- Scroll parallax via the existing `useScroll` + `useSpring` pattern already in
  the file: the frame translates ~±6% vertically against scroll, and the image
  inside translates slightly less (or opposite) so the frame and image move at
  different rates for depth.
- Grayscale by default; transitions to full color on hover (kept from the
  current version). ~1s ease transition.
- No pointer-tilt interaction.

### Right column — content, single top-to-bottom reading path

1. **Eyebrow label:** `ABOUT ME` — small, mono, uppercase, wide tracking,
   muted zinc (matches existing style language elsewhere on the site).
2. **Heading:** `Who is Gung?` keeping the outlined-text treatment on "Gung?"
   (`-webkit-text-stroke`), sized down to ~`text-5xl md:text-6xl` since it no
   longer carries the whole section alone.
3. **Bio paragraph:** the current two paragraphs merged into one tighter
   statement — third-year Computer Engineering student at Sepuluh Nopember
   Institute of Technology, work at the intersection of software precision,
   embedded hardware robustness, and human-centric coordination.
4. **Specialties:** three rows separated by shadcn `Separator` hairlines. Each
   row: lucide icon (Activity / Cpu / Globe) + label + one short descriptor.
   Labels: Software Precision, Embedded Hardware, Human-Centric Coordination.
5. **CTAs:** shadcn `Button` components — default (light) variant for
   "View Projects" (links to `/projects`, FolderOpen + ArrowUpRight icons),
   `outline` variant for "Download CV" (links to `/resume.pdf`, Download icon).
   Both wrapped in the existing `Magnetic` component. Rendered as links via
   Button `asChild` + Next `Link`.

### Removed entirely

Orbit rings, traveling dot, floating specialty chips, pointer tilt,
"Available for projects" badge, stats strip (`10+ / 3+ / 5+`), and the second
standalone paragraph.

## shadcn/ui setup

- `npx shadcn@latest init` on the existing Tailwind 3 setup (supported).
- Theme: dark, CSS variables mapped to the current zinc/black palette so
  existing sections render unchanged. Review the diff `init` makes to
  `globals.css` and `tailwind.config` and merge manually — do not let it
  clobber existing custom styles.
- Add components: `button`, `separator`.
- New files: `components.json`, `lib/utils.ts` (`cn` helper),
  `components/ui/button.tsx`, `components/ui/separator.tsx` (lowercase names —
  no collision with existing PascalCase files in `components/ui/`).
- New deps: `class-variance-authority`, `clsx`, `tailwind-merge`,
  `tailwindcss-animate`, `@radix-ui/react-separator`, `@radix-ui/react-slot`.
  Package manager: pnpm.

## Animation

- Content items use the existing `fadeInUp` blur-reveal variant with a small
  stagger (~0.1s per item), `viewport: { once: true }`.
- Parallax is scroll-driven only. No infinite/looping animations in the section.

## Risks / testing

- Main risk: `shadcn init` rewriting `globals.css` / `tailwind.config.js`.
  Mitigation: inspect and hand-merge its changes; verify other pages/sections
  are visually unchanged.
- Verify with the dev server: About section at mobile (~375px) and desktop
  widths; photo parallax on scroll; buttons navigate correctly; Scene3D still
  renders behind the content.
