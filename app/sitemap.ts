import type { MetadataRoute } from "next";
import { allProjects } from "contentlayer/generated";
import { SITE_URL } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		...["", "/projects", "/contact"].map((path) => ({
			url: `${SITE_URL}${path}`,
		})),
		...allProjects
			.filter((project) => project.published)
			.map((project) => ({ url: `${SITE_URL}/projects/${project.slug}` })),
	];
}
