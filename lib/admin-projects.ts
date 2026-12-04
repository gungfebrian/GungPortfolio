import path from "node:path";

export const PROJECT_STATUSES = [
	"Completed",
	"In Progress",
	"Upcoming",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export type AdminProjectPayload = {
	slug: string;
	title: string;
	description: string;
	teaser: string;
	date: string;
	published: boolean;
	image: string;
	url: string;
	repository: string;
	status: ProjectStatus;
	platform: string;
	tags: string[];
	highlights: string[];
	links: string[];
	press: string[];
	body: string;
};

const VALID_SLUG = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;

export function isValidProjectSlug(slug: string): boolean {
	return VALID_SLUG.test(slug);
}

export function slugifyTitle(input: string): string {
	const cleaned = input
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 64);
	return cleaned || "new-project";
}

export function resolveSafeProjectFile(
	projectsDir: string,
	slug: string,
): string | null {
	if (!isValidProjectSlug(slug)) return null;
	const root = path.resolve(projectsDir);
	const candidate = path.resolve(root, `${slug}.mdx`);
	if (!candidate.startsWith(`${root}${path.sep}`)) return null;
	return candidate;
}

function unquoteScalar(raw: string): string {
	const trimmed = raw.trim();
	if (trimmed.length >= 2) {
		if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
			try {
				return String(JSON.parse(trimmed));
			} catch {
				return trimmed.slice(1, -1);
			}
		}
		if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
			return trimmed.slice(1, -1).replace(/''/g, "'");
		}
	}
	return trimmed;
}

function parseFrontmatterBlock(block: string): Record<string, string | string[]> {
	const result: Record<string, string | string[]> = {};
	const lines = block.split(/\r?\n/);
	let currentListKey: string | null = null;

	for (const rawLine of lines) {
		const trimmed = rawLine.trim();
		if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("//")) {
			continue;
		}

		if (currentListKey && /^\s*-\s+/.test(rawLine)) {
			const item = rawLine.replace(/^\s*-\s+/, "");
			const existing = result[currentListKey];
			if (Array.isArray(existing)) {
				existing.push(unquoteScalar(item));
			}
			continue;
		}

		const keyMatch = rawLine.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
		if (!keyMatch) {
			currentListKey = null;
			continue;
		}

		const [, key, rest] = keyMatch;
		const value = rest.trim();

		if (value === "") {
			result[key] = [];
			currentListKey = key;
		} else if (value.startsWith("[") && value.endsWith("]")) {
			currentListKey = null;
			const inner = value.slice(1, -1).trim();
			result[key] = inner
				? inner.split(",").map((part) => unquoteScalar(part))
				: [];
		} else {
			currentListKey = null;
			result[key] = unquoteScalar(value);
		}
	}

	return result;
}

function asString(value: string | string[] | undefined): string {
	if (typeof value === "string") return value;
	return "";
}

function asStringList(value: string | string[] | undefined): string[] {
	if (Array.isArray(value)) {
		return value.map((item) => item.trim()).filter(Boolean);
	}
	return [];
}

function asStatus(value: string): ProjectStatus {
	const match = PROJECT_STATUSES.find(
		(option) => option.toLowerCase() === value.trim().toLowerCase(),
	);
	return match ?? "Completed";
}

export function parseProjectMdx(
	slug: string,
	rawContent: string,
): AdminProjectPayload {
	const match = rawContent.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
	const frontmatter = match ? parseFrontmatterBlock(match[1]) : {};
	const body = match ? match[2].trim() : rawContent.trim();
	const publishedRaw = asString(frontmatter.published).toLowerCase();

	return {
		slug,
		title: asString(frontmatter.title) || slug,
		description: asString(frontmatter.description),
		teaser: asString(frontmatter.teaser),
		date: asString(frontmatter.date),
		published: publishedRaw === "" ? true : publishedRaw === "true",
		image: asString(frontmatter.image),
		url: asString(frontmatter.url),
		repository: asString(frontmatter.repository),
		status: asStatus(asString(frontmatter.status)),
		platform: asString(frontmatter.platform),
		tags: asStringList(frontmatter.tags),
		highlights: asStringList(frontmatter.highlights),
		links: asStringList(frontmatter.links),
		press: asStringList(frontmatter.press),
		body,
	};
}

function formatYamlString(value: string): string {
	return JSON.stringify(value.trim());
}

function pushListField(lines: string[], key: string, values: readonly string[]) {
	const cleaned = values.map((value) => value.trim()).filter(Boolean);
	if (cleaned.length === 0) return;
	lines.push(`${key}:`);
	for (const item of cleaned) {
		lines.push(`  - ${formatYamlString(item)}`);
	}
}

export function serializeProjectMdx(project: AdminProjectPayload): string {
	const lines: string[] = ["---"];
	lines.push(`title: ${formatYamlString(project.title)}`);
	lines.push(`description: ${formatYamlString(project.description)}`);
	if (project.teaser.trim()) {
		lines.push(`teaser: ${formatYamlString(project.teaser)}`);
	}
	if (project.date.trim()) {
		lines.push(`date: ${formatYamlString(project.date)}`);
	}
	lines.push(`published: ${project.published ? "true" : "false"}`);
	if (project.image.trim()) {
		lines.push(`image: ${formatYamlString(project.image)}`);
	}
	if (project.url.trim()) {
		lines.push(`url: ${formatYamlString(project.url)}`);
	}
	if (project.repository.trim()) {
		lines.push(`repository: ${formatYamlString(project.repository)}`);
	}
	pushListField(lines, "links", project.links);
	pushListField(lines, "press", project.press);
	pushListField(lines, "tags", project.tags);
	lines.push(`status: ${formatYamlString(project.status)}`);
	if (project.platform.trim()) {
		lines.push(`platform: ${formatYamlString(project.platform)}`);
	}
	pushListField(lines, "highlights", project.highlights);
	lines.push("---");

	const body = project.body.trim();
	return body ? `${lines.join("\n")}\n\n${body}\n` : `${lines.join("\n")}\n`;
}

export type ValidationResult =
	| { ok: true; data: AdminProjectPayload }
	| { ok: false; error: string };

function normalizeList(input: unknown): string[] {
	if (!Array.isArray(input)) return [];
	return input
		.filter((item): item is string => typeof item === "string")
		.map((item) => item.trim())
		.filter(Boolean);
}

export function validateAdminProjectInput(input: unknown): ValidationResult {
	if (!input || typeof input !== "object") {
		return { ok: false, error: "Invalid request payload." };
	}
	const record = input as Record<string, unknown>;
	const title = typeof record.title === "string" ? record.title.trim() : "";
	const description =
		typeof record.description === "string" ? record.description.trim() : "";
	const rawSlug =
		typeof record.slug === "string" && record.slug.trim()
			? record.slug.trim()
			: slugifyTitle(title);

	if (!title) return { ok: false, error: "Title is required." };
	if (!description) return { ok: false, error: "Description is required." };
	if (!isValidProjectSlug(rawSlug)) {
		return {
			ok: false,
			error:
				"Slug must use letters, numbers, dashes, or underscores (no spaces or slashes).",
		};
	}

	const image = typeof record.image === "string" ? record.image.trim() : "";
	if (
		image &&
		!image.startsWith("/") &&
		!image.startsWith("https://") &&
		!image.startsWith("http://")
	) {
		return {
			ok: false,
			error: "Image path must start with / (e.g. /images/projects/...).",
		};
	}

	const url = typeof record.url === "string" ? record.url.trim() : "";
	if (url && !url.startsWith("https://") && !url.startsWith("http://")) {
		return { ok: false, error: "Website URL must start with https:// or http://." };
	}

	const statusRaw =
		typeof record.status === "string" ? record.status.trim() : "Completed";
	if (!PROJECT_STATUSES.includes(statusRaw as ProjectStatus)) {
		return {
			ok: false,
			error: "Status must be Completed, In Progress, or Upcoming.",
		};
	}

	return {
		ok: true,
		data: {
			slug: rawSlug,
			title,
			description,
			teaser: typeof record.teaser === "string" ? record.teaser.trim() : "",
			date: typeof record.date === "string" ? record.date.trim() : "",
			published:
				typeof record.published === "boolean" ? record.published : true,
			image,
			url,
			repository:
				typeof record.repository === "string" ? record.repository.trim() : "",
			status: statusRaw as ProjectStatus,
			platform:
				typeof record.platform === "string" ? record.platform.trim() : "",
			tags: normalizeList(record.tags),
			highlights: normalizeList(record.highlights),
			links: normalizeList(record.links),
			press: normalizeList(record.press),
			body: typeof record.body === "string" ? record.body.trim() : "",
		},
	};
}
