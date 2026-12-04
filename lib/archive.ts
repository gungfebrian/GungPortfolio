/*
 * Catalog logic for the archive room.
 *
 * A museum labels every object with an accession number, and that number has to
 * mean something — it is the one piece of metadata a visitor trusts without
 * checking. These are derived from real facts (the year a system was built, and
 * its position in the collection ordered by date), never invented, so the same
 * work always carries the same number.
 */

export type CatalogProject = {
	slug: string;
	title: string;
	description?: string;
	teaser?: string;
	date?: string | Date;
	image?: string;
	url?: string;
	repository?: string;
	links?: string[];
	press?: string[];
	tags?: string[];
	status?: string;
	platform?: string;
	highlights?: string[];
	markdownBody?: string;
};

export type ProjectReference = {
	label: string;
	href: string;
};

export type PressCitation = {
	outlet: string;
	title: string;
	href: string;
};

const DISCIPLINES: readonly { name: string; tags: readonly string[] }[] = [
	{
		name: "iOS & macOS",
		tags: [
			"ios",
			"macos",
			"swiftui",
			"core ml",
			"apple vision",
			"core bluetooth",
			"swiftdata",
			"mapkit",
			"avfoundation",
			"naturallanguage",
		],
	},
	{
		name: "Computer Vision",
		tags: [
			"computer vision",
			"ml kit",
			"metric learning",
			"deep learning",
			"roboflow",
		],
	},
	{
		name: "Robotics",
		tags: ["robotics", "autonomous navigation", "3d printing"],
	},
	{
		name: "Embedded Systems",
		tags: ["esp32", "embedded systems", "iot", "electronics", "raspberry pi 4"],
	},
	{
		name: "Interface",
		tags: ["flutter", "swift", "web", "firebase", "next.js", "react"],
	},
];

/**
 * Canonical collection order: oldest first, so a new project never renumbers an
 * existing one. Undated works sort last and keep their relative order.
 */
export function sortByAccession<T extends CatalogProject>(
	projects: readonly T[],
): T[] {
	return [...projects].sort((a, b) => {
		const parsedTimeA = a.date ? new Date(a.date).getTime() : Number.NaN;
		const parsedTimeB = b.date ? new Date(b.date).getTime() : Number.NaN;
		const timeA = Number.isNaN(parsedTimeA)
			? Number.POSITIVE_INFINITY
			: parsedTimeA;
		const timeB = Number.isNaN(parsedTimeB)
			? Number.POSITIVE_INFINITY
			: parsedTimeB;
		if (timeA !== timeB) return timeA - timeB;
		if (!Number.isFinite(timeA)) return 0;
		return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
	});
}

/**
 * `GF·2025·04` — collector's initials, the year the work is dated, and its
 * two-digit position in the collection. Undated works get `····` for the year
 * rather than a guess.
 */
export function accessionNumber(
	project: CatalogProject,
	collectionIndex: number,
): string {
	const date = project.date ? new Date(project.date) : null;
	const year =
		date && !Number.isNaN(date.getTime())
			? String(date.getUTCFullYear())
			: "····";
	return `GF·${year}·${String(collectionIndex + 1).padStart(2, "0")}`;
}

/** Accession numbers for a whole collection, keyed by slug. */
export function buildAccessionMap(
	projects: readonly CatalogProject[],
): Map<string, string> {
	const map = new Map<string, string>();
	sortByAccession(projects).forEach((project, index) => {
		map.set(project.slug, accessionNumber(project, index));
	});
	return map;
}

/**
 * The single discipline shown on a catalog label. A work usually spans several,
 * but a label that lists four disciplines has told the visitor nothing — the
 * full tag list appears under "materials" instead.
 */
export function primaryDiscipline(project: CatalogProject): string {
	const tags = (project.tags ?? []).map((tag) => tag.trim().toLowerCase());
	for (const discipline of DISCIPLINES) {
		if (tags.some((tag) => discipline.tags.includes(tag)))
			return discipline.name;
	}
	return project.platform?.trim() || "Experiment";
}

/**
 * Materials, in the museum sense: what the thing is actually made of. `Featured`
 * is a curatorial flag, not a material, so it never appears on a label.
 */
export function materials(project: CatalogProject): string[] {
	const seen = new Set<string>();
	return (project.tags ?? [])
		.map((tag) => tag.trim())
		.filter((tag) => {
			const key = tag.toLowerCase();
			if (!key || key === "featured" || seen.has(key)) return false;
			seen.add(key);
			return true;
		});
}

/** The year alone, for wall labels. */
export function catalogYear(project: CatalogProject): string {
	const date = project.date ? new Date(project.date) : null;
	if (!date || Number.isNaN(date.getTime())) return "Undated";
	return String(date.getUTCFullYear());
}

/** Normalize a GitHub repo shorthand or full URL to a valid href. */
export function resolveRepositoryHref(repository?: string): string | null {
	const trimmed = repository?.trim();
	if (!trimmed) return null;
	if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
		return trimmed;
	}
	return `https://github.com/${trimmed.replace(/^\/+/, "")}`;
}

/** Parse structured `links` entries ('Label|https://...') plus fallback url/repository. */
export function buildProjectReferences(project: {
	url?: string;
	repository?: string;
	links?: string[];
}): ProjectReference[] {
	const refs: ProjectReference[] = [];
	const seen = new Set<string>();

	const push = (label: string, href: string) => {
		const cleanHref = href.trim();
		const cleanLabel = label.trim();
		if (!cleanHref || !cleanLabel || seen.has(cleanHref)) return;
		seen.add(cleanHref);
		refs.push({ label: cleanLabel, href: cleanHref });
	};

	for (const entry of project.links ?? []) {
		const divider = entry.indexOf("|");
		if (divider <= 0) continue;
		push(entry.slice(0, divider), entry.slice(divider + 1));
	}

	if (project.url?.trim()) {
		push("Live site", project.url);
	}

	const repoHref = resolveRepositoryHref(project.repository);
	if (repoHref) {
		push("GitHub", repoHref);
	}

	return refs;
}

/** Parse structured `press` entries ('Outlet|Headline|https://...'). */
export function parsePressCitations(press?: string[]): PressCitation[] {
	const items: PressCitation[] = [];
	const seen = new Set<string>();

	for (const entry of press ?? []) {
		const parts = entry.split("|").map((part) => part.trim());
		if (parts.length < 3) continue;
		const [outlet, title, ...rest] = parts;
		const href = rest.join("|").trim();
		if (!outlet || !title || !href || seen.has(href)) continue;
		seen.add(href);
		items.push({ outlet, title, href });
	}

	return items;
}
