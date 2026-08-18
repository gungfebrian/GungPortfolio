# Handoff — current state

**Overwrite this file each session. Do not append.** It answers one question:
*if I sat down right now, what is true?* History belongs in `DECISIONS.md`;
the full session record is in `changelog/17-08-26.md`.

Last updated: 2026-08-18.

---

## The building, in the order you walk it

| # | Room | Ground | Component |
|---|---|---|---|
| 01 | The entrance — camera pushes through a framed painting onto the name | bone → obsidian | `IntroPortal` |
| 02 | The hall — works hung on a wall that slides behind a fixed portico | obsidian | `ExhibitColonnade` |
| 03 | Clawdelius Maximoules — the museum's one masterpiece | obsidian | `ClawdeliusMaximoules` |
| 04 | The door — out into the archive | bone | `ArchiveGateway` |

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
npm test          # 18/18 pass
npx tsc --noEmit  # clean
npm run build     # succeeds, all routes prerendered
```

Browser-verified at 1440×900: 0 console errors on every route. Key motion
confirmed by measurement, not by eye —

- Hall slides one bay (−414px) while the portico holds at 0.
- Hall→relic cross-dissolve sums to 1.00 at every sampled point.
- Relic arrival: `frameX 257 → 0`, `offCentreBy: 0` when centred.
- Columns overlap the entablature stone by 4px.
- Examination FLIP starts at exactly the clicked frame's width.
- Door pushes z 126 → 433 and lands on `/projects`.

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
- **`content/projects/embbed.mdx` has `//image:` instead of `image:`** — a
  two-character typo hiding `sentinel.jpg` and the source of the standing build
  warning. Content is the owner's, so it was left alone.
- **Three works have no photograph** — SignLens, Hydra, Sentinel Avoider.
- **`app/globals.css` still holds dead CSS** from the pre-museum design.
- **`/api/incr` 500s locally** — Upstash env vars are unset. Pre-existing; the
  page catches it and shows 0 views.
- `bg1.png`, the marble wall/floor plates, and two portrait frames are currently
  unused. See `ASSET_INVENTORY.md`.

## Next checkpoint

1. Finish full-screen chapters — pin-based, per `DECISIONS.md`.
2. Add `repository:` and `url:` to project frontmatter so exhibits carry links.
3. Rewrite the curator's copy in the owner's own voice, then decide whether that
   room returns alongside the relic or instead of it.
4. Audit dead CSS in `app/globals.css`, per-route.
5. **Nothing is committed.** The whole museum is in the working tree on
   `UpdateV2`.

---

## Paste into a new terminal agent

```text
Read .claude/skills/museum-art-direction/SKILL.md, then AGENTS.md and docs/museum/README.md. The site is a museum you walk through: the entrance pushes the camera through a framed painting onto the name, the hall hangs works on a wall that slides behind a fixed portico, Clawdelius Maximoules is the one masterpiece, and the door leads out to /projects. Read docs/museum/DECISIONS.md before changing ANY motion or colour — a great many obvious ideas have already been tried and reversed, and two silent-failure traps are recorded there (gsap.matchMedia with a non-matching condition, and useGSAP selector scope). Verify motion by measuring computed styles, never by eye. Style in Tailwind in the component, motion in GSAP on data-museum hooks, viewport units for any 3D scene. Preserve components/sections/BeyondTheCode.tsx and pnpm-workspace.yaml. Start with git status, then npm test and npx tsc --noEmit before changing anything.
```
