import { ArchiveHall } from "@/components/portfolio/ArchiveHall";
import { DoorwayArrival } from "@/components/portfolio/DoorwayArrival";
import { MuseumChrome } from "@/components/portfolio/MuseumChrome";
import type { CatalogProject } from "@/lib/archive";
import { allProjects } from "contentlayer/generated";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
	"Project archive",
	"Explore Gung Febrian’s collection of iOS & macOS, computer vision, robotics, and embedded systems projects.",
	"/projects",
);

/*
 * The archive room, reached through the doorway at the end of the homepage.
 *
 * The old page carried its own navigation bar with a search field in it. The
 * museum has no navigation bars — the corner chrome is the same one the
 * homepage uses, and the search moved into the room, where it belongs: a
 * catalog control, not a site feature.
 *
 * This stays a server component on purpose. `allProjects` carries every
 * project's compiled MDX body, and reading it from a client component ships all
 * of that to the browser for a page that only ever renders catalog fields. The
 * projection below is the whole point: it runs at build time, and the client
 * receives nine fields per work instead of an entire content library.
 */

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
		}));

	/*
	 * Order matters here, and not for stacking — both overlays are `fixed` with
	 * their own z-index. Next's router refuses to auto-scroll a new route to the
	 * top when the first element it finds is fixed or sticky, and logs "Skipping
	 * auto-scroll behavior". With the overlays first, arriving through the door
	 * dropped you wherever the previous page had been scrolled to.
	 */
	return (
		<main id="main-content" tabIndex={-1} className="bg-archive-obsidian focus:outline-none">
			<ArchiveHall projects={projects} />
			<DoorwayArrival />
			<MuseumChrome />
		</main>
	);
}
