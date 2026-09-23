type SearchableProject = {
	title: string;
	description?: string;
	teaser?: string;
	tags?: string[];
	date?: string | Date;
	status?: string;
	platform?: string;
	highlights?: string[];
};

type IntroMotionPreferences = {
	compact: boolean;
	reducedMotion: boolean;
};

type GatewayMotionPreferences = {
	compact: boolean;
	reducedMotion: boolean;
};

export type GatewayMotionProfile = {
	mode: "static" | "gentle" | "immersive";
	approach: {
		startZVmin: number;
		endZVmin: number;
		leafFromDeg: number;
		leafToDeg: number;
	};
	departure: { endZVmin: number; duration: number };
};

export function getIntroMotionProfile({
	compact,
	reducedMotion,
}: IntroMotionPreferences) {
	if (reducedMotion) return "static" as const;
	return compact ? ("gentle" as const) : ("immersive" as const);
}

export function getGatewayMotionProfile({
	compact,
	reducedMotion,
}: GatewayMotionPreferences): GatewayMotionProfile {
	if (reducedMotion) {
		return {
			mode: "static",
			approach: { startZVmin: 0, endZVmin: 0, leafFromDeg: -36, leafToDeg: -36 },
			departure: { endZVmin: 0, duration: 0 },
		};
	}
	if (compact) {
		return {
			mode: "gentle",
			approach: { startZVmin: 0, endZVmin: 0, leafFromDeg: -32, leafToDeg: -32 },
			departure: { endZVmin: 0, duration: 0 },
		};
	}
	return {
		mode: "immersive",
		approach: { startZVmin: -18, endZVmin: 8, leafFromDeg: -12, leafToDeg: -44 },
		departure: { endZVmin: 82, duration: 1.05 },
	};
}

export function getRelicRevealProfile() {
	return {
		mode: "autoplay-light-then-scroll-layout" as const,
		arrivalTrigger: "top 1px" as const,
		framePosition: ["center", "catalog-left"] as const,
		frameOpacity: [0, 1] as const,
		copyOpacity: [0, 1] as const,
		frameFilter: [
			"brightness(0.22) saturate(0.55)",
			"brightness(1) saturate(1)",
		] as const,
		lampOpacity: [0, 1] as const,
		lampDuration: 0.8,
		paintingStart: 0.82,
		paintingDuration: 0.9,
		scrollCueStart: 1.78,
		plateStart: 0.35,
		lineStart: 0.45,
	};
}

export function cycleIndex(current: number, delta: number, length: number) {
	if (length <= 0) return 0;
	return ((current + delta) % length + length) % length;
}

export function getCenteredScrollLeft(
	itemOffset: number,
	itemWidth: number,
	containerWidth: number,
	maxScroll: number,
) {
	const centered = itemOffset - (containerWidth - itemWidth) / 2;
	const upperBound = Math.max(0, maxScroll);
	return Math.min(upperBound, Math.max(0, centered));
}

export function matchesProjectQuery(
	project: SearchableProject,
	query: string,
) {
	const normalize = (value: string) =>
		value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
	const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
	if (terms.length === 0) return true;

	const date = project.date ? new Date(project.date) : null;
	const searchable = normalize([
		project.title,
		project.description ?? "",
		project.teaser ?? "",
		...(project.tags ?? []),
		project.status ?? "",
		project.platform ?? "",
		...(project.highlights ?? []),
		date && !Number.isNaN(date.getTime()) ? String(date.getUTCFullYear()) : "",
	].join(" "));

	return terms.every((term) => searchable.includes(term));
}
