import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { ADA_PENYU_SPOTLIGHT, SIMPLE_EXPERIENCE } from "./portfolio-content.ts";

test("ADA_PENYU_SPOTLIGHT exposes 4 distinct showcase views backed by files in public/", () => {
	assert.equal(ADA_PENYU_SPOTLIGHT.slug, "ada-penyu");
	assert.equal(ADA_PENYU_SPOTLIGHT.title, "AdaPenyu");
	assert.ok(ADA_PENYU_SPOTLIGHT.summary.trim().length > 0);
	assert.equal(ADA_PENYU_SPOTLIGHT.views.length, 4);

	const ids = ADA_PENYU_SPOTLIGHT.views.map((view) => view.id);
	assert.deepEqual(ids, ["mac-overview", "ios-match", "mac-map", "website"]);
	assert.equal(new Set(ids).size, 4);

	for (const view of ADA_PENYU_SPOTLIGHT.views) {
		assert.ok(view.label.trim().length > 0);
		assert.ok(view.alt.trim().length > 0);
		assert.ok(view.aspect === "landscape" || view.aspect === "portrait");
		assert.ok(
			view.src.startsWith("/images/"),
			`Expected ${view.id} src to start with /images/: ${view.src}`,
		);
		const diskPath = path.join(process.cwd(), "public", view.src);
		assert.ok(
			fs.existsSync(diskPath),
			`Missing showcase asset on disk for ${view.id}: ${diskPath}`,
		);
	}
});

test("ADA_PENYU_SPOTLIGHT facts, links, and press citations use valid structure and URLs", () => {
	assert.ok(ADA_PENYU_SPOTLIGHT.facts.length >= 3);
	for (const fact of ADA_PENYU_SPOTLIGHT.facts) {
		assert.ok(fact.label.trim().length > 0);
		assert.ok(fact.value.trim().length > 0);
	}

	assert.ok(ADA_PENYU_SPOTLIGHT.links.length >= 1);
	for (const link of ADA_PENYU_SPOTLIGHT.links) {
		assert.ok(link.label.trim().length > 0);
		assert.ok(link.href.startsWith("https://"));
	}

	assert.equal(ADA_PENYU_SPOTLIGHT.press.length, 3);
	for (const item of ADA_PENYU_SPOTLIGHT.press) {
		assert.ok(item.outlet.trim().length > 0);
		assert.ok(item.title.trim().length > 0);
		assert.ok(item.href.startsWith("https://"));
	}
});

test("SIMPLE_EXPERIENCE entries contain required fields, stay reverse-chronological, and link valid slugs", () => {
	assert.equal(SIMPLE_EXPERIENCE.length, 4);

	const startYears = SIMPLE_EXPERIENCE.map((entry) => {
		const match = entry.period.match(/\b(20\d{2})\b/);
		assert.ok(match, `Expected a 4-digit year in period: ${entry.period}`);
		return Number(match[1]);
	});

	for (let i = 1; i < startYears.length; i += 1) {
		assert.ok(
			startYears[i - 1] >= startYears[i],
			`Expected reverse-chronological ordering at index ${i}: ${startYears.join(
				" -> ",
			)}`,
		);
	}

	for (const entry of SIMPLE_EXPERIENCE) {
		assert.ok(entry.role.trim().length > 0);
		assert.ok(entry.org.trim().length > 0);
		assert.ok(entry.period.trim().length > 0);
		assert.ok(entry.focus.trim().length > 0);
		assert.ok(entry.location.trim().length > 0);
		assert.ok(entry.details.length >= 1);
		for (const slug of entry.relatedSlugs) {
			const mdxPath = path.join(
				process.cwd(),
				"content/projects",
				`${slug}.mdx`,
			);
			assert.ok(
				fs.existsSync(mdxPath),
				`Missing MDX file for relatedSlug "${slug}": ${mdxPath}`,
			);
		}
	}
});
