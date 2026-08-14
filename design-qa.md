# Design QA — checkpoint 01

## Comparison

- Source: `/Users/gung/.codex/generated_images/019fffe4-725c-77a3-80d1-d5885724bfa0/exec-f3abc8d5-f638-483e-b754-c9b968ad7d31.png`
- Implementation: `/Users/gung/Documents/CodingProject/gungporto/.codex-implementation-home.png`
- Combined comparison: `/Users/gung/Documents/CodingProject/gungporto/.codex-design-comparison.png`
- Viewport and state: 1536 × 1024, homepage after the entrance sequence settles.

## QA history

1. The first pass showed a workbench that was too tall, a project rail that was too dense, and a desktop centering transform that could be lost after crossing the mobile breakpoint.
2. The workbench media, header, footer, specimens, display type, and rail proportions were retuned. Centering now uses the independent CSS `translate` property so GSAP drag transforms cannot overwrite it.
3. The second combined pass matches the selected composition: near-white canvas, distributed condensed statement, offset black workbench, blue technical notes, chartreuse signals, floating evidence, and the bottom experiment rail.

## Final findings

- P3 — The locally available condensed font is slightly wider than the mockup's display face. A horizontal optical correction keeps the line lengths and hierarchy close without introducing another font dependency.
- P3 — Several secondary specimen images use the closest real assets already in the repository. The Botcil/Buddy card is explicitly marked as temporary, per the requested placeholder workflow.
- No P1 or P2 fidelity, behavior, accessibility, or responsive defects remain in the two-page checkpoint.

## Functional and responsive checks

- Navigation links, project search, category filters, empty state reset, and project links work.
- The project rail advances at tablet width and remains fully visible at desktop width.
- Homepage and projects index were checked at 1536 × 1024 and 390 × 844 with no horizontal overflow.
- Keyboard focus indicators, semantic labels, alt text, and reduced-motion handling are present.

final result: passed
