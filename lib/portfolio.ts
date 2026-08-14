type SearchableProject = {
	title: string;
	description?: string;
	tags?: string[];
	date?: string | Date;
};

type IntroMotionPreferences = {
	compact: boolean;
	reducedMotion: boolean;
};

export function getIntroMotionProfile({
	compact,
	reducedMotion,
}: IntroMotionPreferences) {
	if (reducedMotion) return "static" as const;
	return compact ? ("gentle" as const) : ("immersive" as const);
}

export function cycleIndex(current: number, delta: number, length: number) {
	if (length <= 0) return 0;
	return (current + delta + length) % length;
}

export function getCenteredScrollLeft(
	itemOffset: number,
	itemWidth: number,
	containerWidth: number,
	maxScroll: number,
) {
	const centered = itemOffset - (containerWidth - itemWidth) / 2;
	return Math.min(maxScroll, Math.max(0, centered));
}

export function matchesProjectQuery(
	project: SearchableProject,
	query: string,
) {
	const normalized = query.trim().toLowerCase();
	if (!normalized) return true;

	const date = project.date ? new Date(project.date) : null;
	const searchable = [
		project.title,
		project.description ?? "",
		...(project.tags ?? []),
		date && !Number.isNaN(date.getTime()) ? String(date.getFullYear()) : "",
	]
		.join(" ")
		.toLowerCase();

	return searchable.includes(normalized);
}
