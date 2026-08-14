import assert from "node:assert/strict";
import test from "node:test";

import {
	cycleIndex,
	getIntroMotionProfile,
	matchesProjectQuery,
} from "./portfolio.ts";
import { ARCHIVE_HERO_CONTENT } from "./portfolio-content.ts";

test("cycleIndex wraps carousel navigation in both directions", () => {
	assert.equal(cycleIndex(5, 1, 6), 0);
	assert.equal(cycleIndex(0, -1, 6), 5);
	assert.equal(cycleIndex(2, 1, 6), 3);
});

test("matchesProjectQuery searches title, description, tags, and year", () => {
	const project = {
		title: "Sea Turtle Photo-ID",
		description: "Evidence-driven computer vision for conservation teams.",
		tags: ["Computer Vision", "Metric Learning"],
		date: "2026-08-11",
	};

	assert.equal(matchesProjectQuery(project, "turtle"), true);
	assert.equal(matchesProjectQuery(project, "metric"), true);
	assert.equal(matchesProjectQuery(project, "2026"), true);
	assert.equal(matchesProjectQuery(project, "robotics"), false);
});

test("getIntroMotionProfile removes pinned motion when reduced motion is requested", () => {
	assert.equal(getIntroMotionProfile({ compact: false, reducedMotion: true }), "static");
});

test("getIntroMotionProfile keeps mobile motion gentle and desktop motion immersive", () => {
	assert.equal(getIntroMotionProfile({ compact: true, reducedMotion: false }), "gentle");
	assert.equal(getIntroMotionProfile({ compact: false, reducedMotion: false }), "immersive");
});

test("archive hero content uses the approved museum identity", () => {
	assert.equal(ARCHIVE_HERO_CONTENT.collection, "ARCHIVE OF APPLIED INTELLIGENCE");
	assert.equal(ARCHIVE_HERO_CONTENT.artifactId, "GF–A01");
	assert.equal(
		ARCHIVE_HERO_CONTENT.assetPath,
		"/images/artifacts/marble-maker-bust-v1.png",
	);
	assert.match(ARCHIVE_HERO_CONTENT.alt, /white-marble bust/i);
});
