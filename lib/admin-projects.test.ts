import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
	isValidProjectSlug,
	parseProjectMdx,
	resolveSafeProjectFile,
	serializeProjectMdx,
	slugifyTitle,
	validateAdminProjectInput,
} from "./admin-projects.ts";

test("slugifyTitle creates clean URL-safe slugs", () => {
	assert.equal(slugifyTitle("AdaPenyu — iOS & Mac"), "adapenyu-ios-mac");
	assert.equal(slugifyTitle("  Café Vision 2.0  "), "cafe-vision-2-0");
	assert.equal(slugifyTitle("!!!"), "new-project");
});

test("resolveSafeProjectFile blocks path traversal and accepts valid slugs", () => {
	const root = "/tmp/projects";
	assert.equal(
		resolveSafeProjectFile(root, "ada-penyu"),
		path.resolve(root, "ada-penyu.mdx"),
	);
	assert.equal(
		resolveSafeProjectFile(root, "Greenrover"),
		path.resolve(root, "Greenrover.mdx"),
	);
	assert.equal(resolveSafeProjectFile(root, "../secret"), null);
	assert.equal(resolveSafeProjectFile(root, "nested/file"), null);
	assert.equal(isValidProjectSlug("bad slug"), false);
});

test("parseProjectMdx and serializeProjectMdx round-trip cleanly", () => {
	const sample = {
		slug: "test-ios-app",
		title: "Test iOS App",
		description: "On-device SwiftUI app.",
		teaser: "Fast Core ML test.",
		date: "2026-12-03",
		published: true,
		image: "/images/projects/test.png",
		url: "https://example.com",
		repository: "gungfebrian/test-ios-app",
		status: "Completed" as const,
		platform: "iOS",
		tags: ["iOS", "SwiftUI", "Core ML"],
		highlights: ["60 FPS inference", "Zero cloud calls"],
		links: ["Website|https://example.com"],
		press: ["detikINET|Headline|https://inet.detik.com/test"],
		body: "# Overview\n\nBuilt in Swift.",
	};

	const serialized = serializeProjectMdx(sample);
	const parsed = parseProjectMdx("test-ios-app", serialized);
	assert.deepEqual(parsed, sample);
});

test("parseProjectMdx parses every existing MDX file in content/projects without errors", () => {
	const dir = path.resolve("content/projects");
	const files = fs.readdirSync(dir).filter((file) => file.endsWith(".mdx"));
	assert.ok(files.length >= 17);

	for (const file of files) {
		const slug = file.replace(/\.mdx$/, "");
		const raw = fs.readFileSync(path.join(dir, file), "utf8");
		const parsed = parseProjectMdx(slug, raw);
		assert.ok(parsed.title.length > 0, `${file} should parse title`);
	}
});

test("validateAdminProjectInput rejects missing title, bad slug, or invalid URL", () => {
	assert.equal(validateAdminProjectInput({ title: "", description: "x" }).ok, false);
	assert.equal(
		validateAdminProjectInput({ title: "A", description: "B", slug: "../etc" }).ok,
		false,
	);
	assert.equal(
		validateAdminProjectInput({ title: "A", description: "B", url: "javascript:alert(1)" }).ok,
		false,
	);

	const valid = validateAdminProjectInput({
		title: "My Swift App",
		description: "Clean iOS prototype.",
		tags: ["iOS", "SwiftUI"],
		status: "Completed",
	});
	assert.equal(valid.ok, true);
	if (valid.ok) {
		assert.equal(valid.data.slug, "my-swift-app");
		assert.equal(valid.data.published, true);
	}
});
