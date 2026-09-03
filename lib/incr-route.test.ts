import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server.js";

test("POST accepts a project view when Redis is not configured", async () => {
	const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
	const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
	delete process.env.UPSTASH_REDIS_REST_URL;
	delete process.env.UPSTASH_REDIS_REST_TOKEN;

	try {
		const { POST } = await import("../app/api/incr/route.ts");
		const request = new NextRequest("http://localhost/api/incr", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ slug: "sea-turtle-photo-id" }),
		});

		const response = await POST(request);
		assert.equal(response.status, 202);
	} finally {
		if (redisUrl === undefined) {
			delete process.env.UPSTASH_REDIS_REST_URL;
		} else {
			process.env.UPSTASH_REDIS_REST_URL = redisUrl;
		}
		if (redisToken === undefined) {
			delete process.env.UPSTASH_REDIS_REST_TOKEN;
		} else {
			process.env.UPSTASH_REDIS_REST_TOKEN = redisToken;
		}
	}
});
