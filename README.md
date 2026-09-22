<div align="center">
<h1 align="center">Gung Febrian | Portfolio</h1>
<p>Computer Engineering Student at Sepuluh Nopember Institute of Technology, Batch 2023</p>
</div>

A personal digital museum of experiments, machines, and systems — computer
vision, robotics, embedded engineering, and interface work, presented as a
curated archive rather than a list of case studies.

## Tech stack

- **Framework** — Next.js 14, App Router
- **Language** — TypeScript, React 18
- **Styling** — Tailwind CSS 3.3
- **Animation** — GSAP 3.15 (`ScrollTrigger`, `useGSAP`, `ScrollSmoother`)
- **Content** — Contentlayer, with project write-ups in MDX
- **Tooling** — Rome for lint and format
- **Deployment** — OpenNext to Cloudflare

## Running locally

Use Node.js 22.18 or newer (the tests use Node's TypeScript stripping).
The repository includes both npm and pnpm lockfiles; use the same package
manager throughout a session and do not regenerate the other lockfile.

```bash
git clone https://github.com/gungfebrian/GungPortfolio.git
cd GungPortfolio
pnpm install
pnpm dev
```

Then open <http://localhost:3000>.

Environment variables are optional. Copy `.env.example` to `.env.local` if
you want to configure them. The site works without Redis or analytics: view
counts default to zero, and no analytics script loads. With both Upstash
variables configured, project views are counted and deduplicated for 24 hours
when the hosting adapter supplies a trusted request IP. Without an IP, counts
are approximate per request. Redis failures never block an exhibit. Never
commit `.env.local` or put Redis credentials in `NEXT_PUBLIC_` variables.

```bash
npm test          # unit tests
npx tsc --noEmit  # typecheck
npm run build     # production build
```

> `next build` and `next dev` share `.next`, so building while the dev server is
> running will break it. Restart with `pkill -f "next dev"; rm -rf .next; npm run dev`.

## Local production check

Stop the development server before building. Run the checks above, then
`npm start` to inspect the production build. Exercise the entrance, archive
search and filters, an exhibit, contact links, keyboard navigation, and reduced
motion at desktop and mobile widths. `/sitemap.xml`, `/robots.txt`, and
`/opengraph-image` should all return successful responses.

`npm run build:cloudflare` prepares the existing OpenNext worker locally; it
does not publish it. Cloudflare publication, credentials, and live-domain smoke
tests are a separate owner-approved step. The canonical domain is defined in
`lib/site-metadata.ts`. A successful local build is not a live deployment check.

## Maintaining project records

Published MDX files in `content/projects/` drive the archive, exhibit routes,
and sitemap. Use `published: false` for private drafts. Keep `repository` and
`url` empty until the real destination is verified; do not invent links or
outcome metrics. Hero `image` paths must resolve under `public/`. An absent
image uses an explicitly labeled unphotographed-work plate.

SignLens and Hydra remain labeled Upcoming; their narrative claims need an
owner evidence review before publication. Generated concept art must be
identified as an illustration and must not be presented as project evidence.

## Documentation

Design and product documentation lives in [`docs/museum/`](docs/museum/README.md)
— the concept, the design system, the roadmap, and the record of decisions.
