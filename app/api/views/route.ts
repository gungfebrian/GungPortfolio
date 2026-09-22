import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";
import { allProjects } from "contentlayer/generated";

export const revalidate = 60;

export async function GET() {
	const slugs = allProjects
		.filter((project) => project.published)
		.map((project) => project.slug);
	const fallback = Object.fromEntries(slugs.map((slug) => [slug, 0]));
	if (
		!process.env.UPSTASH_REDIS_REST_URL ||
		!process.env.UPSTASH_REDIS_REST_TOKEN
	) {
		return NextResponse.json(fallback);
	}
	try {
		const redis = Redis.fromEnv();

		// Get all project slugs

		// Create keys for Redis
		const keys = slugs.map((slug) => ["pageviews", "projects", slug].join(":"));

		if (keys.length === 0) {
			return NextResponse.json({});
		}

		// Fetch all views in one go
		const viewsData = await redis.mget<number[]>(...keys);

		// Map views back to slugs
		const views = viewsData.reduce((acc, v, i) => {
			acc[slugs[i]] = v ?? 0;
			return acc;
		}, {} as Record<string, number>);

		return NextResponse.json(views);
	} catch (error) {
		console.warn("Project view totals unavailable");
		return NextResponse.json(fallback);
	}
}
