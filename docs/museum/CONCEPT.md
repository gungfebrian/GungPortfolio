# The Concept

What this site is, what it feels like to be inside it, and what would break it.

Read this before proposing anything new. It carries no hex codes and no component
names — those live in `DESIGN_SYSTEM.md` and `EXPERIENCE_MAP.md`. This is the
file you read to decide whether an idea *belongs*, not how to build it.

---

## 1. The thesis

Most engineering portfolios are a résumé with better typography. You scroll a
list, you read some claims, you leave. The work is described to you.

This is a museum instead. An archive of machines built to perceive, decide, and
act — presented the way a museum presents objects: one at a time, at scale, with
room around them, and with the confidence not to explain itself in the first
five seconds. A museum does not greet you with a banner reading *Welcome to the
Museum*. It gives you a room and trusts you.

That trust is the whole idea. **The site withholds.** It opens without a job
title or introductory claim. It makes you walk in before it gives you a catalog
label. Every design argument on this project eventually comes back to the same
question: *does this respect the visitor enough to stay quiet?*

## 2. The visit

Written as a visitor experiences it, not as it is built.

**You arrive facing a wall.** Cool white, evenly lit, and cut by a single black
frame around a blue-black recess. There is no headline or scroll indicator
begging you downward. Just a room with one opening in it, and the mild social
pressure of a gallery: you look through the frame, because it is the only thing
there.

**Then the opening starts getting bigger.** Not sliding, not fading — growing,
the way an aperture grows when you walk toward it. The frame's moulding drifts
past the edges of your vision. The cavity faces sweep outward. For a moment the
opening is larger than the screen and you understand what is happening: *you are
not looking at an image, you are going through an opening.* The frame is a
threshold.

**You come out in the dark.** The white wall is gone and the same blue-black
ground continues without a new backdrop. The room is empty at first. As you
continue, its lamp appears; only after the light is established does Clawdelius
Maximoules resolve beneath it in the center. On the next scroll the painting
moves left and its catalog plate appears on the right. The first thing the
building gives you is a holding, not an introduction.

**You walk into the collection.** A dark hall, lit from above. Works hang at
fixed intervals along one wall while a shadowed portico stands between you and
them. You move one bay at a time: the wall travels behind the columns, while
every framed work keeps its place and scale. It behaves like walking a gallery,
not like rearranging a carousel. Nothing advances on its own. You decide when
to move.

**At the end of the hall there is a door**, cut back into the wall with real
depth, daylight past it. Walking through it is not a page transition — the door
passes you, the light beyond fills everything, and you open your eyes in the
archive. You came in through a framed aperture and you leave through a door.

**And there is a room about how the machine thinks** — Perceive, Decide,
Control, Iterate — where each stage arrives out of the depth, faces you, and
passes on. The engineering loop as a procession rather than four cards.

## 3. The rules of this world

These are in-fiction laws. They are not style preferences, and breaking one
breaks the illusion for the whole visit.

1. **The frame is a threshold.** Depth is never faked with layers tuned to look
   deep. There is a real camera, in a real perspective scene, travelling a real
   distance. If depth is decorative, cut it.
2. **You never see a menu on the wall.** Galleries do not hang navigation next
   to the art. Wayfinding lives in the corners, at the size of a room number.
3. **You leave a room through something, never by cutting.** Every crossing —
   between chapters, between routes — passes through an object: a frame, a door,
   a light. A hard cut is a broken promise.
4. **One subject per room.** A single specimen, given space. The moment two
   things compete for the eye, it stops being a museum and becomes a homepage.
5. **Nothing moves by itself.** No autoplay, no drifting ambience, no carousel
   advancing while you read. The visitor walks; the building holds still.
6. **Every label refers to something real.** A dimension, an ID, a discipline, a
   date. Catalog metadata is the museum's voice — but a tick mark that measures
   nothing is just decoration wearing a lab coat.
7. **The site says less than it could.** If a line of text describes what the
   visitor is already looking at, delete the line, not the picture.

## 4. What each room is for

Rooms have emotional jobs, not just content.

| Room | Its job | It has failed when |
|---|---|---|
| **The entrance** | Disorientation resolving into arrival. Withhold, then pass through the dark aperture. | It explains itself. A visitor who reads a job title before travelling has been robbed of the trip. |
| **The masterpiece** | Establish the collection through one fully catalogued work, revealed by light. | The work slides into place or shares attention with another subject. |
| **The hall** | The collection, one piece at a time, at full scale. Breadth without a grid. | It becomes a list. Six things visible at once is a portfolio, not a gallery. |
| **The doorway** | The promise that there is more, and more depth to it. | It reads as a button. A "View all projects" link on an empty field is a caption, not an exit. |
| **The operating system** | How the machine thinks. The one room that argues rather than shows. | It turns into four bullet points wearing a serif. |
| **The archive** (`/projects`) | The object store. Everything, in low light, catalogued — breadth the hall deliberately withholds. | It reads as a list of links. The count and the accession numbers are what make it a collection rather than a menu. |
| **Examining a work** | Standing in front of one object. The label does the talking. | It becomes a modal with a picture in it — the room has to dim and the object has to *arrive*, or nothing was examined. |

## 5. What would break it

Concept-level failure modes. These are not covered by the token system — a
change can be perfectly on-palette and still destroy the idea.

- **A navigation bar.** The single fastest way to turn a museum back into a
  website.
- **A grid of project cards.** The hall exists specifically to avoid this. If
  breadth is needed, that is what `/projects` is for.
- **Explaining the metaphor.** No copy may contain the words *museum*, *gallery*,
  or *exhibit* as an instruction to the visitor. The building is the argument.
- **A second accent colour.** One accent, reserved for what is active. Two
  accents means neither means anything.
- **Motion that decorates.** Every movement must either carry the visitor
  somewhere or reveal a relationship. Idle float is banned.
- **Warm-cream minimalism.** The wall is a *cool* bone white on purpose. Warm
  cream plus a high-contrast serif plus terracotta is the house style of
  AI-generated design, and drifting there undoes the whole point.
- **Marketing adjectives.** *Innovative*, *cutting-edge*, *world-class*. The
  catalog voice is precise and understated; authority comes from specificity.

## 6. Open questions

Honest gaps in the concept as built. These are not bugs — they are places where
the idea is not finished.

- **The museum now stops one level deeper.** `/projects` became the archive room
  on 2026-08-17, so the door leads somewhere that belongs. But
  `/projects/[slug]` and `/contact` still use the previous visual language —
  so the cut moved rather than closed. A visitor who examines a work and then
  opens its full record leaves the building at that point.
- **The entrance is now intentionally empty.** Its framed aperture is
  architecture rather than an exhibit. Clawdelius is real, while several hall
  surfaces and works remain stand-ins. The building is still under construction;
  see `ASSET_INVENTORY.md`.
- **What is the visitor's reward for reaching the end?** The door currently ends
  the sequence. A museum usually ends somewhere — a last room, a signature, a
  way to say something to the curator. Chapter 04
  (experiments) and Chapter 05 (contact) are sketched in `ROADMAP.md` but
  unapproved.
