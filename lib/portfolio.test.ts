import assert from "node:assert/strict";
import test from "node:test";

import {
	cycleIndex,
	getCenteredScrollLeft,
	getGatewayMotionProfile,
	getIntroMotionProfile,
	getRelicRevealProfile,
	matchesProjectQuery,
} from "./portfolio.ts";
import {
	HOMEPAGE_FEATURED_EXHIBIT,
	HOMEPAGE_ROOM_ORDER,
	OPERATING_SYSTEM_STEPS,
	featuredExperiments,
} from "./portfolio-content.ts";

test("cycleIndex wraps carousel navigation in both directions", () => {
	assert.equal(cycleIndex(5, 1, 6), 0);
	assert.equal(cycleIndex(0, -1, 6), 5);
	assert.equal(cycleIndex(2, 1, 6), 3);
});

test("cycleIndex wraps jumps larger than the collection", () => {
	assert.equal(cycleIndex(1, 14, 6), 3);
	assert.equal(cycleIndex(1, -14, 6), 5);
});

test("getCenteredScrollLeft moves only the horizontal rail and clamps its bounds", () => {
	assert.equal(getCenteredScrollLeft(500, 240, 800, 900), 220);
	assert.equal(getCenteredScrollLeft(20, 240, 800, 900), 0);
	assert.equal(getCenteredScrollLeft(1200, 240, 800, 900), 900);
});

test("getCenteredScrollLeft never returns a negative offset", () => {
	assert.equal(getCenteredScrollLeft(120, 240, 800, -20), 0);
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

test("matchesProjectQuery matches spaced terms across project metadata", () => {
	const project = {
		title: "Sea Turtle Photo-ID",
		description: "Evidence-driven computer vision for conservation teams.",
		tags: ["Metric Learning"],
	};

	assert.equal(matchesProjectQuery(project, "  turtle   metric  "), true);
	assert.equal(matchesProjectQuery(project, "turtle robotics"), false);
});

test("matchesProjectQuery searches extended catalog metadata", () => {
	const project = {
		title: "Botcil Buddy",
		teaser: "A desk companion for focused work.",
		platform: "ESP32 and macOS",
		status: "In Progress",
		highlights: ["Local wake-word detection"],
	};

	assert.equal(matchesProjectQuery(project, "companion"), true);
	assert.equal(matchesProjectQuery(project, "macos"), true);
	assert.equal(matchesProjectQuery(project, "progress"), true);
	assert.equal(matchesProjectQuery(project, "wake-word"), true);
});

test("getIntroMotionProfile removes pinned motion when reduced motion is requested", () => {
	assert.equal(getIntroMotionProfile({ compact: false, reducedMotion: true }), "static");
});

test("getIntroMotionProfile keeps mobile motion gentle and desktop motion immersive", () => {
	assert.equal(getIntroMotionProfile({ compact: true, reducedMotion: false }), "gentle");
	assert.equal(getIntroMotionProfile({ compact: false, reducedMotion: false }), "immersive");
});

test("gateway removes camera travel when reduced motion is requested", () => {
	assert.deepEqual(
		getGatewayMotionProfile({ compact: false, reducedMotion: true }),
		{
			mode: "static",
			approach: { startZVmin: 0, endZVmin: 0, leafFromDeg: -56, leafToDeg: -56 },
			departure: { endZVmin: 0, duration: 0 },
		},
	);
});

test("gateway gives mobile a complete gentle composition without a scrub", () => {
	const profile = getGatewayMotionProfile({ compact: true, reducedMotion: false });
	assert.equal(profile.mode, "gentle");
	assert.deepEqual(profile.approach, {
		startZVmin: 0,
		endZVmin: 0,
		leafFromDeg: -42,
		leafToDeg: -42,
	});
});

test("gateway desktop approaches and passes through a real threshold", () => {
	const profile = getGatewayMotionProfile({ compact: false, reducedMotion: false });
	assert.equal(profile.mode, "immersive");
	assert.ok(profile.approach.startZVmin < 0);
	assert.ok(profile.approach.endZVmin > profile.approach.startZVmin);
	assert.ok(profile.approach.leafToDeg < profile.approach.leafFromDeg);
	assert.ok(profile.departure.endZVmin > profile.approach.endZVmin);
	assert.ok(profile.departure.duration > 0);
});

test("Clawdelius lights in the center, then scrolls into its catalog position", () => {
	const profile = getRelicRevealProfile();
	assert.equal(profile.mode, "autoplay-light-then-scroll-layout");
	assert.equal(profile.arrivalTrigger, "top 1px");
	assert.deepEqual(profile.framePosition, ["center", "catalog-left"]);
});

test("Clawdelius starts blank, then reveals its lamp before the painting", () => {
	const profile = getRelicRevealProfile();
	assert.deepEqual(profile.frameOpacity, [0, 1]);
	assert.deepEqual(profile.copyOpacity, [0, 1]);
	assert.deepEqual(profile.frameFilter, [
		"brightness(0.22) saturate(0.55)",
		"brightness(1) saturate(1)",
	]);
	assert.deepEqual(profile.lampOpacity, [0, 1]);
	assert.equal(profile.lampDuration, 0.8);
	assert.equal(profile.paintingStart, 0.82);
	assert.equal(profile.paintingDuration, 0.9);
	assert.ok(profile.paintingStart >= profile.lampDuration);
	assert.equal(profile.scrollCueStart, 1.78);
	assert.ok(
		profile.scrollCueStart >= profile.paintingStart + profile.paintingDuration,
	);
});

test("Clawdelius reveals the catalog copy during the scroll layout", () => {
	const profile = getRelicRevealProfile();
	assert.equal(profile.plateStart, 0.35);
	assert.equal(profile.lineStart, 0.45);
	assert.ok(profile.lineStart >= profile.plateStart);
});

test("homepage curates one featured exhibit without duplicating project data", () => {
	assert.equal(HOMEPAGE_FEATURED_EXHIBIT, featuredExperiments[0]);
	assert.equal(HOMEPAGE_FEATURED_EXHIBIT.title, "Sea Turtle Photo-ID");
	assert.equal(HOMEPAGE_FEATURED_EXHIBIT.href, "/projects/sea-turtle-photo-id");
});

test("homepage hands the entrance directly to the standalone relic room", () => {
	assert.deepEqual(HOMEPAGE_ROOM_ORDER, [
		"entrance",
		"relic",
		"featured-exhibit",
		"archive-gateway",
	]);
});

test("operating system follows the approved engineering loop", () => {
	assert.deepEqual(
		OPERATING_SYSTEM_STEPS.map(({ id, title }) => [id, title]),
		[
			["perceive", "Perceive"],
			["decide", "Decide"],
			["control", "Control"],
			["iterate", "Iterate"],
		],
	);
	assert.equal(new Set(OPERATING_SYSTEM_STEPS.map(({ index }) => index)).size, 4);
});

test("every featured experiment has inspectable media and technical metadata", () => {
	for (const experiment of featuredExperiments) {
		assert.ok(experiment.tools.length > 0, `${experiment.title} needs tools`);
		assert.ok(experiment.media.length > 0, `${experiment.title} needs media`);
		assert.equal(experiment.image, experiment.media[0]);
	}
});
