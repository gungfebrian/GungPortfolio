import assert from "node:assert/strict";
import { test } from "node:test";
import { projectViewTotals, recordProjectView } from "./project-views.ts";

const slugs = ["sea-turtle-photo-id"];
const request = (body: string, contentType = "application/json") =>
	new Request("http://localhost/api/incr", {
		method: "POST",
		headers: { "Content-Type": contentType },
		body,
	});

test("view totals use zero for missing or invalid stored counts", () => {
	assert.deepEqual(
		projectViewTotals(["first", "second", "third", "fourth"], [3, null, -1, Number.NaN]),
		{ first: 3, second: 0, third: 0, fourth: 0 },
	);
});

test("view recording accepts an existing work without Redis", async () => {
	const response = await recordProjectView(
		request(
			JSON.stringify({ slug: slugs[0] }),
			"application/json; charset=utf-8",
		),
		slugs,
		() => null,
	);
	assert.equal(response.status, 202);
});

test("view recording rejects malformed JSON, invalid bodies, and unpublished slugs before accessing storage", async () => {
	for (const [body, status] of [
		["{", 400],
		["null", 400],
		["[]", 400],
		['{"slug":42}', 400],
		['{"slug":"draft"}', 404],
		['{"slug":""}', 404],
	] as const) {
		const response = await recordProjectView(request(body), slugs, () => {
			throw new Error("Storage must not be accessed");
		});
		assert.equal(response.status, status, body);
	}
	assert.equal(
		(await recordProjectView(request("{}", "text/plain"), slugs, () => null))
			.status,
		415,
	);
});

test("repeat visitors are deduplicated and raw IP addresses are never used as storage keys", async () => {
	const keys = new Set<string>();
	let increments = 0;
	const store = {
		claim: async (key: string) => {
			if (keys.has(key)) return false;
			keys.add(key);
			return true;
		},
		increment: async (key: string) => {
			assert.equal(key, "pageviews:projects:sea-turtle-photo-id");
			increments += 1;
		},
	};
	for (let count = 0; count < 2; count += 1) {
		assert.equal(
			(
				await recordProjectView(
					request(JSON.stringify({ slug: slugs[0] })),
					slugs,
					() => store,
					"192.0.2.1",
				)
			).status,
			202,
		);
	}
	assert.equal(increments, 1);
	assert.equal(keys.size, 1);
	assert.ok(Array.from(keys).every((key) => !key.includes("192.0.2.1")));
});

test("storage outages are accepted without exposing upstream errors", async () => {
	const response = await recordProjectView(
		request(JSON.stringify({ slug: slugs[0] })),
		slugs,
		() => ({
			claim: async () => true,
			increment: async () => {
				throw new Error("private upstream details");
			},
		}),
	);
	assert.equal(response.status, 202);
	assert.equal(await response.text(), "");
});
