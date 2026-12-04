import fs from "node:fs";
import path from "node:path";
import { PortfolioHome } from "@/components/portfolio/PortfolioHome";
import type { CatalogProject } from "@/lib/archive";
import { allProjects } from "contentlayer/generated";

/*
 * Server entry for `/`.
 *
 * Projects published MDX records into plain catalog metadata at build time so
 * the client receives lightweight fields instead of compiled MDX bodies, then
 * hands control to `PortfolioHome` (Simple mode by default, Creative museum on
 * demand or via `/?mode=creative`).
 */
export default function Home() {
	const hasCustom3dModel = fs.existsSync(
		path.join(process.cwd(), "public/models/gung.glb"),
	);
	const projects: CatalogProject[] = allProjects
		.filter((project) => project.published)
		.map((project) => ({
			slug: project.slug,
			title: project.title,
			description: project.description,
			teaser: project.teaser,
			date: project.date,
			image: project.image,
			url: project.url,
			repository: project.repository,
			links: project.links,
			press: project.press,
			tags: project.tags,
			status: project.status,
			platform: project.platform,
			highlights: project.highlights,
		}))
		.sort((a, b) => {
			const parsedA = a.date ? new Date(a.date).getTime() : Number.NaN;
			const parsedB = b.date ? new Date(b.date).getTime() : Number.NaN;
			const timeA = Number.isNaN(parsedA) ? Number.NEGATIVE_INFINITY : parsedA;
			const timeB = Number.isNaN(parsedB) ? Number.NEGATIVE_INFINITY : parsedB;
			if (timeA !== timeB) return timeB - timeA;
			return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
		});

	return (
		<PortfolioHome projects={projects} hasCustom3dModel={hasCustom3dModel} />
	);
}
