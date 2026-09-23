import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";
import { allProjects } from "contentlayer/generated";
import { projectViewTotals } from "@/lib/project-views";

export const revalidate = 60;

export async function GET() {
	const slugs = allProjects
		.filter((project) => project.published)
		.map((project) => project.slug);
	const fallback = projectViewTotals(slugs, []);
	if (slugs.length === 0) return NextResponse.json(fallback);
	if (
		!process.env.UPSTASH_REDIS_REST_URL ||
		!process.env.UPSTASH_REDIS_REST_TOKEN
	) {
		return NextResponse.json(fallback);
	}
	try {
		const redis = Redis.fromEnv();

		const keys = slugs.map((slug) => ["pageviews", "projects", slug].join(":"));
		const viewsData = await redis.mget<(number | null)[]>(...keys);
		return NextResponse.json(projectViewTotals(slugs, viewsData));
	} catch {
		console.warn("Project view totals unavailable");
		return NextResponse.json(fallback);
	}
}
