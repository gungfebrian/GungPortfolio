# Asset Inventory

Last updated: 2026-08-17

What art actually exists, what is standing in for something better, and what the
owner still intends to design. Update this whenever you add, swap, or fake an
asset — a placeholder that is not listed here is a placeholder nobody will
remember to replace.

## Real — designed and in use

| Path | Size | Used by | Notes |
|---|---|---|---|
| `public/images/artifacts/ionic-elevation-study-v2.png` | 1024×1536 | Chapter 01 framed artwork and hero field | Pencil-and-ink Ionic column elevation. The specimen you fly into. |
| `public/images/artifacts/marble-maker-bust-v1.png` | 1024×1536 | Chapter 02 hall | Marble bust with a blue inlay seam. Shot on a dark vignette, so it composites cleanly on obsidian but needs masking to sit on a light wall. |
| `public/images/artifacts/ionic-pillar-specimen-v1.png` | 941×1672 | — | Superseded by `-v2`; kept as the earlier study. Safe to delete once nothing references it. |
| `public/images/projects/*` | mixed | `/projects` and Chapter 02 exhibit cards | Real project screenshots. Not museum-treated. |
| `public/images/Background/bg1.png` | 1672×941 | The `/projects` archive wall, and the dimmed backdrop when examining | Owner's gallery wall — warm bone stone, drafting lines, an Ionic column at the right edge. |
| `public/images/Frame/FrameHorizontal.png` | 1200×675 | Every work in the archive, and the examination frame | Gilt landscape frame with a transparent centre. **Opening is 1.563:1 and off-centre** — insets measured in `lib/museum-frames.ts`. |
| `public/images/Frame/Frame1.png` | 675×1200 | — | Gilt portrait frame, opening 0.64:1. Unused: every work is currently a landscape screenshot. |
| `public/images/Frame/Frame2.png` | 736×1308 | — | Gilt portrait frame with a crest, opening 0.72:1. Unused, same reason. |
| `public/images/Frame/Frame 3.png` | 635×900 | — | Engraved caryatid/griffin frame, line art rather than gilt. Unused. |

## Placeholder — works, but the owner intends to replace it

Placeholder image files live in `public/images/placeholders/`, are all named
`*-PLACEHOLDER.svg`, and are marked `PLACEHOLDER` at every call site in the code.

| File or code | Standing in as | What it should become |
|---|---|---|
| `placeholders/marble-wall-PLACEHOLDER.svg` | Gallery marble wall — procedural SVG, fractal veining under a soft key light | A photographed or rendered marble plate |
| `placeholders/marble-floor-PLACEHOLDER.svg` | Hall floor — procedural SVG with slab joints converging on the colonnade's vanishing point | A real floor plate matching the wall stone |
| `placeholders/unphotographed-work-PLACEHOLDER.svg` | Any project with no `image` in its MDX. A catalog plate with registration marks, a centre cross, a measured edge scale, and the words `NOT YET PHOTOGRAPHED`. Cut to 1138×728 so it fills the frame opening rather than letterboxing | Real documentation photography, per project. **Three works need it today:** SignLens, Hydra, and Sentinel Avoider — see the note below. |
| Plinths in `ExhibitColonnade.tsx` | Simple stacked boxes: cap, fluted shaft, base, contact shadow, lit left-to-right | Modelled or photographed plinths consistent with the bust's lighting |
| Exhibit images on the plinths | Existing project screenshots reused | Museum-treated exhibit imagery, framed to match the hall |
| Works on the wall and examination artwork | Existing project screenshots, cropped to the frame's 1.563:1 opening | Museum-treated documentation photography cut to the frame opening |
| `placeholders/plaque-PLACEHOLDER.svg` | The bronze wall plaque under each work and behind the examination label. Patinated bronze, bevelled, engraved rule | A photographed or rendered bronze plate. **Must stay dark** — light engraving sits on it. Built to stretch, so it carries no round detail; the screws are drawn in the component |

> **`embbed.mdx` (Sentinel Avoider) has a one-character bug, not a missing
> asset.** Its frontmatter key is `//image:` rather than `image:`, so the project
> falls back to the unphotographed plate even though
> `public/images/projects/sentinel.jpg` exists. It is also the source of the
> long-standing `//image` build warning. Content is the owner's, so it has been
> left alone — deleting the two slashes fixes the picture and the warning at
> once.

## Missing — nothing renders it yet

| Intended asset | Wanted for | Blocking? |
|---|---|---|
| A second and third specimen drawing | Rooms beyond Chapter 02, so each has its own subject | No |
| A cut-out of the bust with real transparency | Lets the guardian stand on dark surfaces; today `mix-blend-multiply` only works on light stone | No |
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
