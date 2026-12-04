import { SimpleProjectsPage } from "@/components/portfolio/SimpleProjectsPage";
import type { CatalogProject } from "@/lib/archive";
import { sanitizeProjectMdxBody } from "@/lib/project-markdown";
import { pageMetadata } from "@/lib/site-metadata";
import { allProjects } from "contentlayer/generated";

export const metadata = pageMetadata(
	"Projects",
	"Explore Gung Febrian’s collection of iOS & macOS, computer vision, robotics, and embedded systems projects.",
	"/projects",
);

export default function ProjectsPage() {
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
			markdownBody: sanitizeProjectMdxBody(project.body.raw),
		}))
		.sort((a, b) => {
			const parsedA = a.date ? new Date(a.date).getTime() : Number.NaN;
			const parsedB = b.date ? new Date(b.date).getTime() : Number.NaN;
			const timeA = Number.isNaN(parsedA) ? Number.NEGATIVE_INFINITY : parsedA;
			const timeB = Number.isNaN(parsedB) ? Number.NEGATIVE_INFINITY : parsedB;
			if (timeA !== timeB) return timeB - timeA;
			return a.slug.localeCompare(b.slug);
		});

	return <SimpleProjectsPage projects={projects} />;
}
