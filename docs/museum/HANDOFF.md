# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
dated session records live in `changelog/`.

Last updated: 2026-09-23.

## Production readiness inspection

The owner requested a comprehensive production-readiness pass covering UI, UX,
logic, assets, and documentation. The read-only inspection is complete. A
narrow post-audit correction pass is authorised: responsive corner chrome,
duplicate homepage curation, inaccurate project alt/copy, and below-fold image
preloads only. Findings and acceptance checks live in
[`PRODUCTION_READINESS.md`](PRODUCTION_READINESS.md).

The catalog now uses UTC years consistently for labels and search, stable
same-date accession ordering, clean platform/material labels, forgiving filter
URLs, and accent-insensitive search. Invalid view totals fall back to zero.
Verification on the current tree: 44 tests pass, TypeScript passes, and the
production build succeeds with the existing Browserslist data warning. The focused mobile
check at 320×568 confirms the compact corner chrome no longer overlaps. The
owner's protected files were preserved. The generated `.playwright-cli/`
browser cache is now ignored.

---

## The building, in the order you walk it

| # | Room | Ground | Component |
|---|---|---|---|
| 01 | The entrance — camera pushes through an ebonized blue aperture | bone → obsidian | `IntroPortal` |
| 02 | Clawdelius Maximoules — centered light reveal, then scrolls left beside its plaque | obsidian | `ClawdeliusMaximoules` |
| 03 | The hall — works hung on a wall that slides behind a fixed portico | obsidian | `ExhibitColonnade` |
| 04 | The door — a tall hinged threshold with sill and daylight beyond | bone | `ArchiveGateway` |

Then `/projects` (the archive wall), `/projects/[slug]` (the showcase), and
`/contact` (the accession desk). All three are obsidian: they are one vault
rather than three rooms.

**Two rooms are built and deliberately not rendered**, both tagged `#unactive`
in their own files with restore instructions:

- `OperatingSystemChapter` — the signal-to-evidence corridor of Greek gates.
- `CuratorsNote` — the "who built these" portrait room, whose place the relic
  currently holds. Its copy is still a draft, not the owner's voice.

## Verification — last run on this tree

```bash
npm test          # 37/37 pass
npx tsc --noEmit  # clean
npm run build     # succeeds, all routes prerendered
```

Focused post-audit corrections: the compact corner chrome no longer overlaps at
320px; the homepage no longer repeats Sea Turtle; incorrect project copy/alt
text was corrected; and below-fold relic images no longer preload.

Archive utilities now treat invalid dates as undated, wrap carousel jumps of
any size, clamp scroll offsets to non-negative bounds, and match multi-term
queries despite irregular spacing. Undated works retain their source order;
discipline and material tags are whitespace-safe; search also covers teaser,
platform, status, and highlights.

The prior motion session was browser-verified at 1200×750 desktop and 390×844
mobile with 0 console errors. Motion was confirmed by measurement, not by eye —

- At the portal handoff, the entrance is fully transparent and the relic room
  sits at the viewport top; the centered frame's midpoint is `600px` at
  1200×750, with lamp and painting visible while plaque remains hidden.
- Relic starts lighting as soon as it enters from the portal: empty room → lamp
  → centered painting → subtle scroll cue. The next downward scroll moves the
  painting left and reveals its plaque on the right.
- After the cue/downward scroll, the frame reaches `x: 283.35px`, the plaque is
  visible, and the cue is hidden.
- The compact entrance opening measures smaller than and centred within its
  slim ebonized frame. An ink-black rail between two drafting hairlines keeps
  the rectangle precise without restoring the ornate gilt silhouette. Once the
  horizontal rails clear the viewport, the remaining sides fade before the wall
  cuts dark, preventing perspective-scaled overlap. Its
  recess is one continuous obsidian colour; the earlier gilt plate and striped
  cavity are gone. The entrance is fully still until the visitor scrolls.
  Compact and reduced-motion fallbacks retain the light wall so the surround
  does not disappear into the recess.
- Project detail pages treat view counting as optional in local development.
  When Upstash credentials are absent, `/api/incr` accepts the view request
  with `202` instead of throwing an invalid `/pipeline` URL and surfacing a
  browser-console error.
- The archive exit now reads as a real door: recessed daylight, four depth
  faces, a hinged two-panel leaf with brass handle, a contained stone sill, and
  a separate collection label. Its follow-up material pass replaced the stark
  white/black treatment with layered warm plaster light, gentler shadows,
  quieter typography, and less aggressive camera and leaf movement. Compact and
  reduced-motion modes stay still and remain a normal link.
- The door was verified at 1200×750, 768×1024, and 390×844. The measured gateway
  has no horizontal overflow at any size. Native compact navigation and the
  desktop walk-through both reach `/projects`; browser QA reported 0 console
  errors.
- `/projects` now exposes meaningful exhibit link names and documentation-image
  alt text. The site title and metadata describe the actual computer vision,
  robotics, embedded-systems, and interface work.

> `npm run build` kills a running dev server — they share `.next`.
> Recover with `pkill -f "next dev"; rm -rf .next; npm run dev`.

## Known problems still open

- **Full-screen chapters is unfinished.** `ChapterHold` pins each room for its
  turn, which is the first working answer, but snapping was attempted and backed
  out. See `DECISIONS.md` for the three routes worth trying next.
- **No GitHub or live links on exhibits.** Only 3 of 12 projects carry
  `repository:` or `url:` in their MDX frontmatter, and those are placeholders
  (`your-username/repo-name`, an empty value, and someone else's repo). The
  exhibit page renders a References list whenever the fields exist — there is
  simply nothing to render.
- **Two works have no photograph** — SignLens and Hydra. Sentinel has a real
  photograph and its frontmatter is valid.
- **`app/globals.css` still holds dead CSS** from the pre-museum design.
- **View counting is optional.** Both API routes fall back when Redis is absent
  or unavailable. Live counting still needs service-backed verification.
- `bg1.png`, the marble wall/floor plates, and the unused portrait frame plates
  are currently outside the rendered homepage. See `ASSET_INVENTORY.md`.
- The new doorway is deliberately procedural rather than a generated raster
  asset. The existing museum tokens and shared `MuseumShadowBoxFaces` geometry
  give it a sharper, more authored result at mobile widths.

## Next checkpoint

1. Finish full-screen chapters — pin-based, per `DECISIONS.md`.
2. Add `repository:` and `url:` to project frontmatter so exhibits carry links.
3. Rewrite the curator's copy in the owner's own voice, then decide whether that
   room returns alongside the relic or instead of it.
4. Audit dead CSS in `app/globals.css`, per-route.
5. Keep the generated `.playwright-cli/` browser cache ignored; preserve the
   owner's protected files when integrating future changes.

---

## Paste into a new terminal agent

```text
Read .claude/skills/museum-art-direction/SKILL.md, then AGENTS.md and docs/museum/README.md. The site is a museum you walk through: the entrance pushes through an ebonized blue aperture directly into the standalone Clawdelius room on one continuous obsidian ground; a time-based arrival reveals its lamp and centered painting, then scroll moves the painting left and reveals its plaque. The hall follows, then the door leads to /projects. Read docs/museum/DECISIONS.md before changing ANY motion or colour — obvious ideas have already been tried and reversed, and silent-failure traps are recorded there. Verify motion by measuring computed styles, never by eye. Style in Tailwind in the component, motion in GSAP on data-museum hooks, viewport units for any 3D scene. Preserve components/sections/BeyondTheCode.tsx and pnpm-workspace.yaml. Start with git status, then npm test and npx tsc --noEmit before changing anything.
```
