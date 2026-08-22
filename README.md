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

```bash
git clone https://github.com/gungfebrian/GungPortfolio.git
cd GungPortfolio
pnpm install
pnpm dev
```

Then open <http://localhost:3000>.

```bash
npm test          # unit tests
npx tsc --noEmit  # typecheck
npm run build     # production build
```

> `next build` and `next dev` share `.next`, so building while the dev server is
> running will break it. Restart with `pkill -f "next dev"; rm -rf .next; npm run dev`.

## Documentation

Design and product documentation lives in [`docs/museum/`](docs/museum/README.md)
— the concept, the design system, the roadmap, and the record of decisions.
