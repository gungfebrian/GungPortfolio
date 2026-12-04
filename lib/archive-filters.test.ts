import assert from "node:assert/strict";
import test from "node:test";
import { archiveFilterUrl, readArchiveFilters } from "./archive-filters.ts";

test("archive links restore encoded search and validate discipline", () => {
	assert.deepEqual(
		readArchiveFilters("?q=ESP32+%26+vision&discipline=Computer+Vision"),
		{
			query: "ESP32 & vision",
			discipline: "Computer Vision",
		},
	);
	assert.deepEqual(readArchiveFilters("?discipline=Unknown"), {
		query: "",
		discipline: "All",
	});
	assert.equal(readArchiveFilters("?discipline=+robotics+").discipline, "Robotics");
});

test("reset removes only archive filters and keeps other URL state", () => {
	assert.equal(
		archiveFilterUrl(
			"https://example.com/projects?q=robot&discipline=Robotics&ref=portfolio#collection",
			"",
			"All",
		),
		"/projects?ref=portfolio#collection",
	);
	const path = archiveFilterUrl(
		"https://example.com/projects",
		"C++ & cameras",
		"Computer Vision",
	);
	assert.deepEqual(readArchiveFilters(path.slice(path.indexOf("?"))), {
		query: "C++ & cameras",
		discipline: "Computer Vision",
	});
});

test("blank searches do not linger in shareable archive URLs", () => {
	assert.equal(
		archiveFilterUrl("https://example.com/projects?q=old&ref=home", "   ", "All"),
		"/projects?ref=home",
	);
	assert.equal(
		archiveFilterUrl("https://example.com/projects", "  sea turtle  ", "All"),
		"/projects?q=sea+turtle",
	);
});

test("archive filters support the iOS & macOS discipline in URLs", () => {
	const path = archiveFilterUrl(
		"https://example.com/projects",
		"swiftui",
		"iOS & macOS",
	);
	assert.deepEqual(readArchiveFilters(path.slice(path.indexOf("?"))), {
		query: "swiftui",
		discipline: "iOS & macOS",
	});
});
