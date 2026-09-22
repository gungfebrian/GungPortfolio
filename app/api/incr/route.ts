import { Redis } from "@upstash/redis";
import { NextRequest } from "next/server";
import { allProjects } from "contentlayer/generated";
import { recordProjectView } from "@/lib/project-views";

export const runtime = "nodejs";

export async function POST(req: NextRequest): Promise<Response> {
	return recordProjectView(
		req,
		allProjects
			.filter((project) => project.published)
			.map((project) => project.slug),
		() => {
			if (
				!process.env.UPSTASH_REDIS_REST_URL ||
				!process.env.UPSTASH_REDIS_REST_TOKEN
			)
				return null;
			const redis = Redis.fromEnv();
			return {
				claim: async (key) =>
					(await redis.set(key, true, { nx: true, ex: 24 * 60 * 60 })) === "OK",
				increment: (key) => redis.incr(key),
			};
		},
		req.ip,
	);
}
