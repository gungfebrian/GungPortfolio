import { SITE_URL } from "@/lib/site-metadata";
import { allProjects } from "contentlayer/generated";
import type { MetadataRoute } from "next";

function parseProjectDate(value?: string): Date | undefined {
	if (!value) return undefined;
	const parsed = new Date(value);
	return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();
	const staticRoutes: MetadataRoute.Sitemap = [
		{
			url: SITE_URL,
			lastModified: now,
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${SITE_URL}/projects`,
			lastModified: now,
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/contact`,
			lastModified: now,
			changeFrequency: "monthly",
			priority: 0.6,
		},
	];

	const projectRoutes: MetadataRoute.Sitemap = allProjects
		.filter((project) => project.published)
		.map((project) => ({
			url: `${SITE_URL}/projects/${project.slug}`,
			lastModified: parseProjectDate(project.date) ?? now,
			changeFrequency: "monthly",
			priority: 0.8,
		}));

	return [...staticRoutes, ...projectRoutes];
}
