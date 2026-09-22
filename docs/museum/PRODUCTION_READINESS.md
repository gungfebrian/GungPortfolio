# Production readiness

Initial inspection: 2026-09-11. This is an evidence-backed repair checklist,
not a publication approval or a completed accessibility audit.

## Baseline

- `npm test`: 32 tests passed.
- `npx tsc --noEmit`: passed.
- `npm run build`: passed on installed Next.js 14.2.35, with Contentlayer,
  dependency-cache, Browserslist, and missing optional Redis warnings.
- Reachable content: homepage, archive, 11 published project records, contact.
- Browser interaction, responsive layout, and reduced-motion verification are
  still required for the production pass.

## Repair checklist

| Priority | Finding | Required result |
|---|---|---|
| High | `app/api/incr/route.ts` does not return after deduplication; malformed JSON and invalid payloads can throw | Validate requests, restrict project keys, stop duplicate increments, handle unavailable counting |
| High | `app/api/views/route.ts` errors when optional Redis is absent and includes unpublished projects | Graceful optional-service behavior; published records only |
| High | Project view reporting has no fetch rejection handler | A failed counter must not create an unhandled browser rejection |
| High | Sentinel frontmatter uses `//image` and a missing filename | Use the existing `/images/projects/sentinel.jpg` photograph |
| High | SignLens carries an unverified repository link | Verify ownership or omit the reference; never invent a replacement |
| Medium | Archive search and discipline are local state only | Preserve filters through reload, shareable URLs, and return navigation |
| Medium | Archive lacks an `h1`; project detail lacks a `main` landmark | Meaningful page structure and keyboard navigation |
| Medium | Root metadata references missing `/og.png` | A real social preview asset and route-specific metadata |
| Medium | No sitemap or robots route | Deliberate crawl configuration using published routes |
| Medium | `.env.example` is empty; setup instructions omit optional services and test runtime requirements | Reproducible local setup and release instructions |
| Review | SignLens and Hydra are Upcoming but describe implemented outcomes | Owner-confirmed status and evidence; do not invent achievements |
| Review | ROADMAP contradicts implemented detail and contact rooms | Reconcile the scope gate with the owner's current decision |

## Acceptance checks after repairs

Verify the homepage journey, archive search/filter/reset, examination open/next/
previous/Escape/focus return, full-record navigation, browser Back, contact
destinations, and unknown routes. Check desktop, small phone, landscape,
keyboard-only use, and reduced motion. Inspect broken images, console errors,
horizontal overflow, readable contrast, and navigation hit areas.

Run unit tests, TypeScript, and the production build after relevant changes.
Verify the Cloudflare build separately before claiming deployment readiness.
Record remaining asset substitutions in `ASSET_INVENTORY.md`; illustration must
not masquerade as a photograph of completed hardware or measured evidence.

Nothing was deployed during this inspection. Application fixes are pending the
scope decision requested because `ROADMAP.md` explicitly gates deeper routes.
