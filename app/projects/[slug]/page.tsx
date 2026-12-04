import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import { Redis } from "@upstash/redis";
import { buildAccessionMap, sortByAccession } from "@/lib/archive";
import { ProjectWrapper } from "./wrapper";
import { pageMetadata } from "@/lib/site-metadata";

export const revalidate = 60;
export const dynamicParams = false;

type Props = {
	params: {
		slug: string;
	};
};

export async function generateStaticParams(): Promise<Props["params"][]> {
	return allProjects
		.filter((p) => p.published)
		.map((p) => ({
			slug: p.slug,
		}));
}

export function generateMetadata({ params }: Props) {
	const project = allProjects.find(
		(project) => project.published && project.slug === params.slug,
	);
	if (!project) notFound();
	return pageMetadata(
		project.title,
		project.description,
		`/projects/${project.slug}`,
	);
}

export default async function PostPage({ params }: Props) {
	const slug = params?.slug;
	const project = allProjects.find(
		(project) => project.published && project.slug === slug,
	);

	if (!project) {
		notFound();
	}

	let views = 0;
	try {
		if (
			process.env.UPSTASH_REDIS_REST_URL &&
			process.env.UPSTASH_REDIS_REST_TOKEN
		) {
			const redis = Redis.fromEnv();
			views =
				(await redis.get<number>(["pageviews", "projects", slug].join(":"))) ??
				0;
		}
	} catch (e) {
		console.warn("Redis connection failed, defaulting views to 0");
	}

	/*
	 * Accession numbers are a property of the whole collection, so they are
	 * computed here from every published work rather than from this one — the
	 * same map the archive wall uses, so a work carries one number everywhere.
	 */
	const published = allProjects.filter((p) => p.published);
	const accession = buildAccessionMap(published).get(slug) ?? "GF·——·——";

	/* "Next in the collection" follows accession order, so it is the next object
	 * on the wall rather than an arbitrary one. */
	const ordered = sortByAccession(published);
	const position = ordered.findIndex((p) => p.slug === slug);
	const following = ordered[(position + 1) % ordered.length];
	const next =
		ordered.length > 1 && following
			? { slug: following.slug, title: following.title }
			: null;

	return (
		<ProjectWrapper
			project={{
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
				body: { code: project.body.code },
			}}
			accession={accession}
			views={views}
			next={next}
		/>
	);
}
