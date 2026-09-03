# Asset Inventory

Last updated: 2026-08-20

What art actually exists, what is standing in for something better, and what the
owner still intends to design. Update this whenever you add, swap, or fake an
asset — a placeholder that is not listed here is a placeholder nobody will
remember to replace.

## Real — designed assets

| Path | Size | Used by | Notes |
|---|---|---|---|
| `public/images/artifacts/ionic-elevation-study-v2.png` | 1024×1536 | — | Unused since the owner replaced the Chapter 01 specimen with an empty blue aperture on 2026-08-20. |
| `public/images/artifacts/marble-maker-bust-v1.png` | 1024×1536 | — | Unused since the hall's guardian was removed. Marble bust with a blue inlay seam. |
| `public/images/artifacts/ionic-pillar-specimen-v1.png` | 941×1672 | — | Superseded by `-v2`; kept as the earlier study. Safe to delete once nothing references it. |
| `public/images/projects/*` | mixed | `/projects` and Chapter 03 hall frames | Real project screenshots. Not museum-treated. |
| `public/images/Background/bg1.png` | 1672×941 | The `/projects` archive wall, and the dimmed backdrop when examining | Owner's gallery wall — warm bone stone, drafting lines, an Ionic column at the right edge. |
| `public/images/Frame/FrameHorizontal.png` | 1200×675 | Every work in the archive, and the examination frame | Gilt landscape frame with a transparent centre. **Opening is 1.563:1 and off-centre** — insets measured in `lib/museum-frames.ts`. |
| `public/images/Frame/Frame1.png` | 675×1200 | — | Unused since the Chapter 01 entrance switched to a simple black rectangular border on 2026-09-03. |
| `public/images/Frame/Frame2.png` | 736×1308 | `ClawdeliusMaximoules` via `FRAME_PORTRAIT` | Gilt portrait frame with a crest, opening 0.72:1. |
| `public/images/Frame/Frame 3.png` | 635×900 | — | Engraved caryatid/griffin frame, line art rather than gilt. Unused. |

## Placeholder — works, but the owner intends to replace it

Placeholder image files live in `public/images/placeholders/`, are all named
`*-PLACEHOLDER.svg`, and are marked `PLACEHOLDER` at every call site in the code.

| File or code | Standing in as | What it should become |
|---|---|---|
| `placeholders/marble-wall-PLACEHOLDER.svg` | `ArchiveGateway` wall behind the archive threshold | Replace with a more dimensional stone surface only if the doorway needs a physical wall asset |
| `placeholders/marble-floor-PLACEHOLDER.svg` | **Currently unused.** The tiled floor was deleted — a receding tile grid drew too much attention for the depth it bought | Only needed again if a room shows its floor |
| `placeholders/unphotographed-work-PLACEHOLDER.svg` | Any project with no `image` in its MDX. A catalog plate with registration marks, a centre cross, a measured edge scale, and the words `NOT YET PHOTOGRAPHED`. Cut to 1138×728 so it fills the frame opening rather than letterboxing | Real documentation photography, per project. **Three works need it today:** SignLens, Hydra, and Sentinel Avoider — see the note below. |
| `placeholders/ionic-column-PLACEHOLDER.svg` | The two columns standing nearest the camera in the hall, cropped by the viewport. Flat vector: Ionic capital with volutes, fluted shaft with a slight entasis, moulded base | **A photographed or rendered Ionic column in real marble**, lit from the upper left to match the hall, cut out with real transparency, roughly 1:6 so it crops at any viewport. It is the nearest thing to the camera, so it needs the most detail of anything in the room — veining, chipped arris edges, visible entasis. A flat vector reads as a cardboard cut-out at this scale. |
| `placeholders/cornice-PLACEHOLDER.svg` | The entablature capping the hall wall: architrave, dentil course, projecting cornice, and the shadow it throws | **A photographed or rendered marble entablature**, lit from *below* the way a real cornice is (the underside catches bounce off the wall, the top face is in shadow), tiling seamlessly left-to-right to span any viewport. It is the element that tells the visitor the room has a ceiling. |
| Exhibit images in the hall frames | Existing project screenshots reused | Museum-treated exhibit imagery, framed to match the hall |
| Works on the wall and examination artwork | Existing project screenshots, cropped to the frame's 1.563:1 opening | Museum-treated documentation photography cut to the frame opening |
| `placeholders/plaque-PLACEHOLDER.svg` | The bronze wall plaque under each work and behind the examination label. Patinated bronze, bevelled, engraved rule | A photographed or rendered bronze plate. **Must stay dark** — light engraving sits on it. Built to stretch, so it carries no round detail; the screws are drawn in the component |

> **`embbed.mdx` (Sentinel Avoider) has a one-character bug, not a missing
> asset.** Its frontmatter key is `//image:` rather than `image:`, so the project
> falls back to the unphotographed plate even though
> `public/images/projects/sentinel.jpg` exists. It is also the source of the
> long-standing `//image` build warning. Content is the owner's, so it has been
> left alone — deleting the two slashes fixes the picture and the warning at
> once.

> **Plinths are no longer used anywhere.** The hall stood its framed works on
> pedestals; paintings hang, objects stand, so they now hang on the wall like
> they do in the archive and the exhibit room. If a future room ever displays a
> physical artefact rather than a picture, a plinth plate becomes worth making
> again — see `DECISIONS.md`.

## Missing — nothing renders it yet

| Intended asset | Wanted for | Blocking? |
|---|---|---|
| A second and third specimen drawing | Rooms beyond Chapter 02, so each has its own subject | No |
| A cut-out of the bust with real transparency | Only needed if a guardian returns to a rendered room | No |
| Favicon and OG image in museum identity | Site-wide polish | No |

## Rules

- Placeholders must still respect the palette and the anti-pattern list in
  `.claude/skills/museum-art-direction/SKILL.md`. A placeholder is allowed to be
  simple; it is not allowed to be off-brand.
- Never ship a stock "abstract tech" render, even temporarily.
- Every placeholder gets a row in this file the moment it lands.
- **Make the placeholder rather than leaving a hole.** If a surface needs art
  that does not exist, generate a procedural SVG into
  `public/images/placeholders/`, name it `*-PLACEHOLDER.svg`, and say
  `PLACEHOLDER` in the comment where it is used. An empty div is not a
  placeholder — it is a missing room.

The archive doorway is intentionally not a raster placeholder. Its leaf,
recess, sill, daylight, and label are authored as responsive CSS/3D geometry,
so the threshold remains crisp and proportionate on mobile.
