# Requirements

The non-negotiable behaviour contract: what must work, for whom, and how fast.

This file deliberately does **not** cover art direction (`CONCEPT.md`,
`DESIGN_SYSTEM.md`), what is approved to build (`ROADMAP.md`), or how any
chapter is composed (`EXPERIENCE_MAP.md`).

---

## 1. What the portfolio is for

A personal digital museum of experiments, machines, and systems — computer
vision, robotics, embedded engineering, and interface work presented as a curated
archive rather than a list of case studies.

It must let a visitor answer three questions without effort:

1. Who is Gung, and what kind of systems does he build?
2. What evidence demonstrates his engineering judgment and craft?
3. How do I open a project or make contact without fighting the interface?

**Audience:** engineering and product hiring teams; robotics, computer-vision,
embedded-systems and applied-AI collaborators; technical founders and research
teams assessing whether he can turn an ambiguous problem into a working system;
creative technologists interested in engineering-led interactive work.

## 2. Functional

- Every navigation destination resolves.
- Every visible control performs its advertised action.
- Carousel controls wrap correctly and remain fully operable by keyboard.
- Horizontal rails must not create page-level horizontal overflow.
- Project content comes from repository MDX/content sources — never hardcoded
  duplicates.
- Reduced-motion users receive complete static content, not a degraded subset.
- Mobile works at 390px width with 44px minimum interactive targets.
- The site stays functional when optional page-view infrastructure (Upstash) is
  unavailable — project pages fall back to zero views.

## 3. Motion

- GSAP runs only in client lifecycle hooks, via `useGSAP` with component scope
  and cleanup.
- Prefer transform and opacity. Avoid animating layout properties.
- **Pinning is limited to two places:** the Chapter 01 desktop transition and the
  Chapter 03 desktop sequence. Adding a third pin needs a reason.
- Parallax stays restrained — no element may move far enough to break reading
  order or induce motion discomfort.
- `ScrollTrigger.refresh()` only after meaningful layout or asset changes.
- **Banned:** autoplay carousels, cursor hijacking, WebGL heroes, continuous idle
  animation.
- **Not banned:** scroll *smoothing*. `ScrollSmoother` is active site-wide. It
  eases the scroll value without changing page length, scrollbar behaviour,
  anchors, or keyboard scrolling — that is smoothing, not hijacking. See
  `DECISIONS.md` for why this reversed an earlier ban.

## 4. Accessibility

Target WCAG 2.1 AA-informed implementation. This is a standard to build against,
not a certification claim.

- Preserve semantic headings and landmarks.
- Meaningful alt text on informative assets; `aria-hidden` on registration lines,
  scan fields, and purely decorative metadata.
- Visible focus, logical focus order.
- Never communicate status or category by colour alone.
- Respect `prefers-reduced-motion` everywhere — including creating no
  `ScrollSmoother` at all.
- Reading order must remain logical without CSS positioning. This matters more
  than usual here, because several chapters are positioned in 3D.

## 5. Performance

- One responsive hero raster, through `next/image`.
- No video, canvas, or 3D *runtime* in Phase 1 — the depth is CSS perspective,
  which is free.
- Load only the motion code the current route needs.
- Keep animation on compositor-friendly properties.
- **Do not claim Core Web Vitals numbers without a real trace.** No tracing
  backend has been available in this workspace so far.

## 6. Content governance

- MDX is the source of truth for projects.
- Copy is specific, concise, and evidence-backed.
- **Do not invent** awards, client names, performance numbers, research claims,
  or project outcomes. New claims require owner-provided evidence.
- Generated imagery may frame a project or the museum identity, but must never
  impersonate real project evidence.
- Avoid empty superlatives — *innovative*, *cutting-edge*, *world-class*,
  *revolutionary* — unless a specific piece of evidence backs the word.

### Vocabulary

The catalog register, preferred over generic web-product language:

archive index · specimen · exhibit · catalog label · field note · system trace ·
instrument panel · archive tray · exhibit ID · active experiment

Note the constraint in `CONCEPT.md` §5: this vocabulary is for *labels and
metadata*. Visitor-facing copy must never instruct the visitor that they are in a
museum.
