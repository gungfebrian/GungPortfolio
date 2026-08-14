# Gung Febrian Digital Museum Portfolio — Product Requirements

## 1. Product summary

Gung Febrian's portfolio is a personal digital museum of experiments, machines, and systems. It presents computer vision, robotics, embedded engineering, and interface work as a curated archive rather than as a generic list of case studies.

The portfolio must answer three questions quickly:

1. Who is Gung and what kind of systems does he build?
2. What evidence demonstrates his engineering judgment and craft?
3. How can a visitor explore a project or contact him without fighting the interface?

## 2. Primary audience

- Engineering and product hiring teams.
- Robotics, computer-vision, embedded-systems, and applied-AI collaborators.
- Technical founders and research teams evaluating Gung's ability to turn ambiguous problems into working systems.
- Creative technologists interested in engineering-led interactive work.

## 3. Product position

**Classical Engineering Archive — an archive of systems built to perceive, decide, and act.**

The experience combines the authority of a technical museum, the density of a digital archive, and the personality of an experimental engineering notebook.

## 4. Experience principles

### 4.1 Editorial first, dashboard second

The site may contain metadata and technical labels, but composition and narrative must lead. It must never become a generic admin dashboard or SaaS landing page.

### 4.2 Evidence over claims

Projects use real titles, disciplines, tools, images, process evidence, and outcomes from repository content. Do not invent awards, client names, performance numbers, research claims, or project results.

### 4.3 One memorable motion per chapter

Motion is mechanical, archival, and instrument-like. Prefer a strong orchestrated sequence over many unrelated hover effects. Parallax must communicate depth or reveal relationships, not exist as decoration.

### 4.4 Contrast is structural

Use obsidian navy, architectural paper, charcoal ink, and antique brass to establish hierarchy. The light chapter must still hold hard dark contrast; it must not become soft beige editorial minimalism.

### 4.5 Manual exploration

Carousels and project trays do not autoplay. Visitors decide when to advance, drag, scroll, or open an exhibit.

## 5. Information architecture

### 5.1 Homepage `/`

#### Chapter 01 — Museum entrance

- Establish Gung's name, disciplines, location, and systems thesis.
- Use one original fragmented Ionic architectural specimen as the central museum artifact.
- Introduce the archive vocabulary and invite the visitor to enter the collection.
- Transition into Chapter 02 through scroll-controlled GSAP choreography.

#### Chapter 02 — Selected systems

- Present Sea Turtle Photo-ID as one curated featured exhibit.
- Allow direct project opening and manual media exploration.
- End with a monumental gateway into `/projects`, framed as the deeper museum collection.
- Do not duplicate the complete project archive as a homepage tray or carousel.

#### Chapter 03 — Operating system

- Present Gung's engineering loop as `Perceive → Decide → Control → Iterate`.
- Use one long-scroll architectural sequence rather than four unrelated cards.
- Connect each principle to truthful engineering practice without inventing project outcomes.
- End the approved homepage sequence without publishing or redesigning later routes.

#### Future homepage chapters

- Chapter 04 — Current experiments: smaller prototypes, field notes, and work in progress.
- Chapter 05 — Contact accession: concise invitation and contact routes.

Only Chapters 01–03 are approved for implementation in the Phase 1 extension.

### 5.2 Projects index `/projects`

Future phase requirements:

- Search and filter by discipline, tool, and year.
- Maintain fast keyboard and touch interaction.
- Use an archive-index layout rather than a generic card grid.
- Preserve truthful project content sourced from MDX.
- Provide a clear empty state and reset action.

### 5.3 Project exhibit `/projects/[slug]`

Future phase requirements:

- Present project role, context, constraints, system architecture, key decisions, evidence, and outcomes.
- Use a consistent exhibit header and project-specific art direction.
- Keep long-form reading accessible and avoid motion that competes with technical content.
- Cross-link to the next relevant project rather than a random project.

### 5.4 About chapter

Future phase requirements:

- Describe Gung's engineering perspective without turning into a résumé dump.
- Include real background, capabilities, current interests, and preferred collaboration areas.
- Use a field-notes or curator's-note format.

### 5.5 Contact `/contact`

Future phase requirements:

- Keep the contact path short and reliable.
- Display realistic response expectations and relevant social/contact links.
- Use clear success, error, and offline states if a form is retained.

## 6. Phase roadmap

### Phase 1 — Entrance, selected system, and operating system

Scope:

- Chapter 01 Ionic architectural technical-museum hero.
- Hero reveal, pillar-depth parallax, and a scroll transition in which the pillar becomes Chapter 02's drafting frame.
- Chapter 02 curated featured exhibit and gateway to the full project archive.
- Chapter 03 operating-system sequence: perceive, decide, control, iterate.
- Responsive, reduced-motion, accessibility, and build verification.

Exit gate:

- Owner approves desktop hero, mobile hero, transition midpoint, Chapter 02 gateway, and Chapter 03 desktop/mobile sequence.

### Phase 2 — Archive index

Scope:

- Projects search/filter behavior first.
- Archive-index visual system second.
- URL/query persistence and empty states.

### Phase 3 — Project exhibits

Scope:

- Shared project-exhibit shell.
- Rewrite and structure priority projects using real evidence.
- Related-project navigation.

### Phase 4 — About and contact

Scope:

- Field-note biography.
- Capabilities and current interests.
- Reliable contact journey.

### Phase 5 — System hardening and publication

Scope:

- Full accessibility review.
- Measured performance work when Chrome DevTools tracing is available.
- Dependency modernization.
- Production publishing and smoke tests.

## 7. Functional requirements

- All navigation destinations must resolve.
- Every visible button and project card must perform its advertised action.
- Carousel controls wrap correctly and remain available by keyboard.
- Horizontal rails must not create page-level horizontal overflow.
- Project content must come from repository MDX/content sources.
- Reduced-motion users receive complete static content.
- Mobile layouts must work at 390px width and use 44px minimum interactive targets.
- The site remains functional when optional page-view infrastructure is unavailable.

## 8. Motion requirements

- GSAP runs only in client lifecycle hooks.
- Use `useGSAP` with component scope and cleanup.
- Prefer transform and opacity. Avoid animated layout properties where possible.
- Pin only the Chapter 01 desktop transition and Chapter 03 desktop sequence.
- Parallax range remains restrained: no element should move far enough to break reading order or induce motion discomfort.
- No autoplay carousel, cursor hijacking, scroll-jacking, WebGL hero, or continuous idle animation.
- Call `ScrollTrigger.refresh()` only after meaningful layout or asset changes.

## 9. Accessibility requirements

- Target WCAG 2.1 AA-informed implementation.
- Preserve semantic headings and landmarks.
- Provide meaningful alt text for informative assets.
- Mark registration lines, scan fields, and purely decorative metadata as hidden from assistive technology.
- Maintain visible focus and logical focus order.
- Do not communicate project status or category by color alone.
- Respect `prefers-reduced-motion`.

## 10. Performance requirements

- Use one responsive hero raster through `next/image`.
- Avoid video, canvas, and 3D runtime in Phase 1.
- Load only motion code required by the current route.
- Keep animation on compositor-friendly properties.
- Do not claim Core Web Vitals values without a real trace.

## 11. Content governance

- MDX remains the source of truth for projects.
- Portfolio copy must be specific, concise, and evidence-backed.
- New project claims require user-provided evidence.
- Generated imagery may frame a project or the museum identity, but must not impersonate real project evidence.

## 12. Delivery and approval

- Work proceeds in phase checkpoints.
- Local visual QA comes before publication.
- Phase 1 is not republished until the owner explicitly approves the Chapter 01–03 checkpoint.
- Later-phase requirements in this PRD are context, not authorization to implement them early.
