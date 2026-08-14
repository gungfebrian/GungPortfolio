import assert from "node:assert/strict";
import test from "node:test";

import {
	cycleIndex,
	getCenteredScrollLeft,
	getIntroMotionProfile,
	matchesProjectQuery,
} from "./portfolio.ts";
import {
	ARCHIVE_HERO_CONTENT,
	featuredExperiments,
} from "./portfolio-content.ts";

test("cycleIndex wraps carousel navigation in both directions", () => {
	assert.equal(cycleIndex(5, 1, 6), 0);
	assert.equal(cycleIndex(0, -1, 6), 5);
	assert.equal(cycleIndex(2, 1, 6), 3);
});

test("getCenteredScrollLeft moves only the horizontal rail and clamps its bounds", () => {
	assert.equal(getCenteredScrollLeft(500, 240, 800, 900), 220);
	assert.equal(getCenteredScrollLeft(20, 240, 800, 900), 0);
	assert.equal(getCenteredScrollLeft(1200, 240, 800, 900), 900);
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
		"/images/artifacts/ionic-pillar-specimen-v1.png",
	);
	assert.match(ARCHIVE_HERO_CONTENT.alt, /Ionic limestone pillar/i);
});

test("every featured experiment has inspectable media and technical metadata", () => {
	for (const experiment of featuredExperiments) {
		assert.ok(experiment.tools.length > 0, `${experiment.title} needs tools`);
		assert.ok(experiment.media.length > 0, `${experiment.title} needs media`);
		assert.equal(experiment.image, experiment.media[0]);
	}
});
