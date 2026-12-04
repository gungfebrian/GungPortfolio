import assert from "node:assert/strict";
import test from "node:test";

import {
	accessionNumber,
	buildAccessionMap,
	buildProjectReferences,
	catalogYear,
	materials,
	parsePressCitations,
	primaryDiscipline,
	resolveRepositoryHref,
	sortByAccession,
} from "./archive.ts";

const collection = [
	{ slug: "newer", title: "Newer", date: "2026-07-08", tags: ["Robotics", "ESP32", "Featured"] },
	{ slug: "oldest", title: "Oldest", date: "2025-03-11", tags: ["IoT"] },
	{ slug: "middle", title: "Middle", date: "2025-11-01", tags: ["Computer Vision", "Python"] },
	{ slug: "undated", title: "Undated", tags: ["Flutter"] },
];

test("sortByAccession orders oldest first so numbers never shift", () => {
	assert.deepEqual(
		sortByAccession(collection).map((project) => project.slug),
		["oldest", "middle", "newer", "undated"],
	);
});

test("sortByAccession treats invalid dates as undated without blocking valid sorting", () => {
	const projects = [
		{ slug: "invalid", title: "Invalid", date: "not-a-date" },
		{ slug: "newer", title: "Newer", date: "2026-04-02" },
		{ slug: "older", title: "Older", date: "2024-01-15" },
	];

	assert.deepEqual(
		sortByAccession(projects).map((project) => project.slug),
		["older", "newer", "invalid"],
	);
});

test("sortByAccession preserves the input order of undated works", () => {
	const projects = [
		{ slug: "z-invalid", title: "Invalid", date: "not-a-date" },
		{ slug: "a-undated", title: "Undated" },
		{ slug: "dated", title: "Dated", date: "2025-02-03" },
	];

	assert.deepEqual(
		sortByAccession(projects).map((project) => project.slug),
		["dated", "z-invalid", "a-undated"],
	);
});

test("same-date accessions use a locale-independent slug order", () => {
	const projects = [
		{ slug: "a", title: "Lowercase", date: "2025-03-11" },
		{ slug: "B", title: "Uppercase", date: "2025-03-11" },
	];
	assert.deepEqual(sortByAccession(projects).map(({ slug }) => slug), ["B", "a"]);
});

test("accessionNumber encodes the real year and catalog position", () => {
	assert.equal(accessionNumber(collection[1], 0), "GF·2025·01");
	assert.equal(accessionNumber(collection[0], 9), "GF·2026·10");
});

test("accessionNumber refuses to guess a year it does not have", () => {
	assert.equal(accessionNumber(collection[3], 3), "GF······04");
});

test("buildAccessionMap assigns one stable number per slug", () => {
	const map = buildAccessionMap(collection);
	assert.equal(map.get("oldest"), "GF·2025·01");
	assert.equal(map.get("middle"), "GF·2025·02");
	assert.equal(map.get("newer"), "GF·2026·03");
	assert.equal(map.size, 4);
});

test("primaryDiscipline picks one discipline rather than listing every tag", () => {
	assert.equal(primaryDiscipline(collection[2]), "Computer Vision");
	assert.equal(primaryDiscipline(collection[0]), "Robotics");
	assert.equal(primaryDiscipline(collection[1]), "Embedded Systems");
});

test("primaryDiscipline ignores surrounding whitespace in tags", () => {
	assert.equal(
		primaryDiscipline({ slug: "x", title: "X", tags: ["  Robotics  "] }),
		"Robotics",
	);
});

test("primaryDiscipline falls back to platform, then to a truthful default", () => {
	assert.equal(primaryDiscipline({ slug: "x", title: "X", platform: "Mobile Application" }), "Mobile Application");
	assert.equal(primaryDiscipline({ slug: "x", title: "X", platform: "  Web  " }), "Web");
	assert.equal(primaryDiscipline({ slug: "x", title: "X", platform: "  " }), "Experiment");
	assert.equal(primaryDiscipline({ slug: "x", title: "X" }), "Experiment");
});

test("materials drops the curatorial Featured flag", () => {
	assert.deepEqual(materials(collection[0]), ["Robotics", "ESP32"]);
});

test("materials trims labels and drops blank or padded Featured tags", () => {
	assert.deepEqual(
		materials({
			slug: "x",
			title: "X",
			tags: ["  Robotics  ", " Featured ", "", "   ", "ESP32"],
		}),
		["Robotics", "ESP32"],
	);
});

test("materials list each tag only once regardless of casing", () => {
	assert.deepEqual(
		materials({ slug: "x", title: "X", tags: [" ESP32 ", "esp32", "Robotics", "robotics"] }),
		["ESP32", "Robotics"],
	);
});

test("catalogYear reports Undated instead of inventing a date", () => {
	assert.equal(catalogYear(collection[0]), "2026");
	assert.equal(catalogYear(collection[3]), "Undated");
});

test("catalog years follow the date's UTC year at timezone boundaries", () => {
	const project = { slug: "boundary", title: "Boundary", date: "2025-01-01T00:30:00+08:00" };
	assert.equal(catalogYear(project), "2024");
	assert.equal(accessionNumber(project, 0), "GF·2024·01");
});

test("primaryDiscipline classifies native Apple projects as iOS & macOS", () => {
	assert.equal(
		primaryDiscipline({ slug: "ada", title: "AdaPenyu", tags: ["iOS", "macOS", "Computer Vision"] }),
		"iOS & macOS",
	);
	assert.equal(
		primaryDiscipline({ slug: "wc", title: "WordCatch", tags: ["SwiftUI", "Apple Vision"] }),
		"iOS & macOS",
	);
	assert.equal(
		primaryDiscipline({ slug: "bot", title: "Botcil", tags: ["Robotics", "Swift"] }),
		"Robotics",
	);
});

test("buildProjectReferences resolves multi-links, shorthand repos, and deduplicates URLs", () => {
	assert.equal(resolveRepositoryHref("gungfebrian/Ada_Penyu_Mac"), "https://github.com/gungfebrian/Ada_Penyu_Mac");
	assert.equal(
		resolveRepositoryHref("https://github.com/gungfebrian/Project/tree/main/Desiot"),
		"https://github.com/gungfebrian/Project/tree/main/Desiot",
	);
	assert.equal(resolveRepositoryHref("   "), null);

	const refs = buildProjectReferences({
		url: "https://www.adapenyu.com",
		repository: "gungfebrian/Ada_Penyu_Mac",
		links: [
			"Website|https://www.adapenyu.com",
			"macOS App Repo|https://github.com/gungfebrian/Ada_Penyu_Mac",
			"Web Repo|https://github.com/gungfebrian/adaPenyuWeb",
			"malformed-entry",
		],
	});
	assert.deepEqual(refs, [
		{ label: "Website", href: "https://www.adapenyu.com" },
		{ label: "macOS App Repo", href: "https://github.com/gungfebrian/Ada_Penyu_Mac" },
		{ label: "Web Repo", href: "https://github.com/gungfebrian/adaPenyuWeb" },
	]);
});

test("parsePressCitations parses outlet, title, and URL while ignoring invalid rows", () => {
	const press = parsePressCitations([
		"detikINET|Face ID untuk Penyu|https://inet.detik.com/example",
		"detikINET|Duplicate|https://inet.detik.com/example",
		"incomplete|only-two",
	]);
	assert.deepEqual(press, [
		{
			outlet: "detikINET",
			title: "Face ID untuk Penyu",
			href: "https://inet.detik.com/example",
		},
	]);
});
