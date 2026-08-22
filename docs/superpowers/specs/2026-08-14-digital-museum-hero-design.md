# Digital Museum Hero Design Specification

> **Approved revision — August 15, 2026:** The owner replaced the bust/cobalt direction with the **Ionic Architectural Archive** direction. Any bust, cobalt, acid-lime, decorative-prop, or whole-card-drag detail below is historical and superseded by `docs/product/PORTFOLIO_PRD.md`, `docs/product/DESIGN_SYSTEM.md`, and `docs/product/SKILL_PIPELINE.md`. Chapter 01 now uses a transparent fragmented Ionic pillar; its parts become the drafting frame of Chapter 02. Chapter 02 uses architectural paper, obsidian, charcoal ink, and antique brass. The central element is a functional Featured Project Explorer controlled by the archive tray; users inspect project media rather than dragging the whole card.

## Objective

Turn Chapter 01 from a personal-profile hero into the entrance to a technical museum and digital archive. Chapter 02 remains the working systems exhibit and carousel; this iteration changes its visual framing, not its data or navigation behavior.

## Visual thesis

**Digital Museum of Machines — an archive of systems built to perceive, decide, and act.**

The page should feel monumental, technical, and authored. Classical sculpture supplies the human idea of craft; archival metadata and instrument-like motion connect it to computer engineering. The result must not resemble a mythology fan site, luxury fragrance campaign, vaporwave poster, or generic futuristic dashboard.

## Chapter 01 composition

- Replace both personal images with one original, fictional white-marble Greek bust.
- Use a head-and-shoulders fragment, centered but optically offset by asymmetrical metadata.
- Render the bust on a genuine transparent background. Lighting must create hard white highlights and deep charcoal self-shadow.
- Allow one restrained cobalt restoration seam in the marble. No clothing, armor, columns, laurel wreath, decorative borders, or other Greek props.
- Keep the solid cobalt field. Use black, white, and acid lime to create the contrast hierarchy.
- Preserve the large GUNG / FEBRIAN wordmark, but treat it as an exhibit title partially occluded by the specimen.
- Replace profile metadata with catalog information: collection name, artifact ID, discipline, location, and status.

## Copy

- Collection: `ARCHIVE OF APPLIED INTELLIGENCE`
- Artifact ID: `GF–A01`
- Discipline: `COMPUTER ENGINEERING / ROBOTICS`
- Location: `BALI, INDONESIA`
- Status: `ACTIVE EXPERIMENT`
- Thesis: `Systems built to perceive, decide, and act.`
- Scroll cue: `Enter the collection`

## Color and typography

- Cobalt field: `#2947FF`
- Bone white: `#F1F0E8`
- Carbon: `#0B0C0C`
- Acid lime: `#D8FF3E`
- Functional blueprint blue on bone: `#2444D8`
- Display: current condensed display face for monumental titles.
- Body: current sans-serif for readable statements.
- Metadata: current mono face, uppercase, compact tracking.

No gradients, grain overlays, glass panels, warm beige editorial styling, excessive rounding, soft shadows, or ornamental serif typography.

## Motion language

- One orchestrated sequence, not many unrelated animations.
- Initial reveal: vertical scan aperture exposes the bust; catalog rules and labels resolve afterward.
- Desktop scroll: pin Chapter 01, rotate the bust by no more than seven degrees, scale it slightly, shift exhibit labels to measured positions, then flatten the cobalt field into Chapter 02's bone-white archive.
- The transition should feel like a museum vitrine opening into a storage drawer.
- Mobile: no pinning; use a short reveal and direct vertical transition.
- Reduced motion: no scan, pin, scrub, rotation, or parallax. All content is immediately visible.

## Chapter 02 and carousel

- Keep the current Chapter 02 content, selected project, horizontal carousel, project links, and previous/next controls.
- Do not rebuild the carousel interaction in this iteration.
- Restyle its surrounding language as an archive tray: rectangular frames, exhibit IDs, thin rules, functional black fields, bone labels, and restrained lime controls.
- Do not add autoplay. Manual exploration remains the primary interaction.

## Responsive behavior

- Desktop: bust occupies approximately 38–46% of viewport width and may overlap title typography.
- Tablet: reduce overlap, keep catalog labels on a two-column grid, retain horizontal project rail.
- Mobile: bust is fully visible in the first viewport without horizontal overflow; labels stack beneath the collection name; carousel keeps touch scrolling and 44px controls.

## Accessibility and performance

- The artifact image alt text is `Fragmented white-marble bust representing engineering craft.`
- Decorative scan lines and registration marks are hidden from assistive technology.
- Text contrast must meet WCAG 2.1 AA thresholds appropriate to its size.
- Preserve keyboard navigation and visible focus styles for navigation, carousel buttons, and project links.
- Use a single optimized raster asset with responsive sizes. Avoid canvas, WebGL, video, and continuous animation.

## Approval boundaries

- First approval checkpoint: generated artifact plus static desktop/mobile hero composition.
- Second approval checkpoint: hero-to-carousel motion and Chapter 02 visual integration.
- No production republish until the second checkpoint is approved.
- The proposed `gung-archive-art-direction` custom skill is a separate follow-up after this direction is visually approved; it will not be created during this iteration.
