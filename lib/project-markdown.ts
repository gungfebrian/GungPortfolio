export type ProjectMarkdownBlock =
	| { type: "heading"; level: 2 | 3; text: string }
	| { type: "paragraph"; text: string }
	| { type: "list"; ordered: boolean; items: string[] }
	| { type: "table"; headers: string[]; rows: string[][] };

function isTableSeparator(line: string): boolean {
	const trimmed = line.trim();
	if (!trimmed.includes("|")) return false;
	const cells = trimmed
		.replace(/^\|/, "")
		.replace(/\|$/, "")
		.split("|")
		.map((c) => c.trim());
	return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function splitTableRow(line: string): string[] {
	return line
		.trim()
		.replace(/^\|/, "")
		.replace(/\|$/, "")
		.split("|")
		.map((cell) => cell.trim());
}

/**
 * Strips raw MDX JSX components, HTML blocks, horizontal rules, and temporary
 * asset disclaimers before converting remaining Markdown into structured blocks.
 */
export function sanitizeProjectMdxBody(raw: string): string {
	if (!raw) return "";
	const lines = raw.replace(/\r\n/g, "\n").split("\n");
	const kept: string[] = [];
	let jsxDepth = 0;

	for (const line of lines) {
		const trimmed = line.trim();

		// Skip MDX/HTML comments
		if (/^(\{\/\*.*\*\/\}|<!--.*-->)$/.test(trimmed)) {
			continue;
		}

		// Track multi-line JSX component tags such as <div ...>, <Image .../>, <YouTube .../>
		if (jsxDepth > 0) {
			const opens = (trimmed.match(/<[A-Za-z][^>/]*(?<!\/)>/g) || []).length;
			const closes = (trimmed.match(/<\/[A-Za-z]+>/g) || []).length;
			jsxDepth = Math.max(0, jsxDepth + opens - closes);
			continue;
		}

		if (
			/^<(div|section|figure|figcaption|Image|img|YouTube|p\s+className|span|br|hr)\b/i.test(
				trimmed,
			) ||
			/^<\/(div|section|figure|figcaption|p|span)>/i.test(trimmed)
		) {
			const selfClosing =
				trimmed.endsWith("/>") ||
				/^<(img|br|hr|Image|YouTube)\b[^>]*\/>$/i.test(trimmed);
			const inlineClosed = /<\/[A-Za-z]+>\s*$/.test(trimmed);
			if (!selfClosing && !inlineClosed) {
				jsxDepth = 1;
			}
			continue;
		}

		// Skip standalone JSX prop lines left inside broken tags
		if (
			/^(className|src|alt|width|height)=["'{]/.test(trimmed) ||
			trimmed === "/>"
		) {
			continue;
		}

		// Skip horizontal rules and temporary image disclaimers
		if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
			continue;
		}
		if (/temporary visual stand-in/i.test(trimmed)) {
			continue;
		}

		kept.push(line);
	}

	return kept.join("\n").trim();
}

/**
 * Parses clean MDX body text into renderable structured blocks so every project
 * sheet renders rich in-page documentation without raw JSX runtime evaluation.
 */
export function parseProjectMarkdown(
	raw: string | undefined,
	projectTitle?: string,
): ProjectMarkdownBlock[] {
	const cleaned = sanitizeProjectMdxBody(raw ?? "");
	if (!cleaned) return [];

	const lines = cleaned.split("\n");
	const blocks: ProjectMarkdownBlock[] = [];
	const normalizedTitle = (projectTitle ?? "").trim().toLowerCase();

	let i = 0;
	while (i < lines.length) {
		const line = lines[i];
		const trimmed = line.trim();

		if (!trimmed) {
			i += 1;
			continue;
		}

		// Headings (#, ##, ###)
		const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
		if (headingMatch) {
			const rawLevel = headingMatch[1].length;
			const text = headingMatch[2].trim();
			// Skip a duplicate top-level H1 that repeats the project title
			if (
				rawLevel === 1 &&
				normalizedTitle &&
				(text.toLowerCase() === normalizedTitle ||
					normalizedTitle.startsWith(text.toLowerCase()))
			) {
				i += 1;
				continue;
			}
			blocks.push({
				type: "heading",
				level: rawLevel <= 2 ? 2 : 3,
				text,
			});
			i += 1;
			continue;
		}

		// Markdown Pipe Table
		if (
			trimmed.includes("|") &&
			i + 1 < lines.length &&
			isTableSeparator(lines[i + 1])
		) {
			const headers = splitTableRow(trimmed);
			const rows: string[][] = [];
			i += 2;
			while (i < lines.length && lines[i].trim().includes("|")) {
				const rowCells = splitTableRow(lines[i]);
				if (rowCells.some(Boolean)) {
					rows.push(rowCells);
				}
				i += 1;
			}
			blocks.push({ type: "table", headers, rows });
			continue;
		}

		// Bullet / Ordered list
		const isUnordered = /^[-*+]\s+/.test(trimmed);
		const isOrdered = /^\d+\.\s+/.test(trimmed);
		if (isUnordered || isOrdered) {
			const ordered = isOrdered;
			const items: string[] = [];
			while (i < lines.length) {
				const cur = lines[i].trim();
				const match = ordered
					? cur.match(/^\d+\.\s+(.+)$/)
					: cur.match(/^[-*+]\s+(.+)$/);
				if (!match) break;
				items.push(match[1].trim());
				i += 1;
			}
			if (items.length > 0) {
				blocks.push({ type: "list", ordered, items });
			}
			continue;
		}

		// Paragraph: accumulate contiguous non-empty, non-block lines
		const paraLines: string[] = [];
		while (i < lines.length) {
			const cur = lines[i].trim();
			if (
				!cur ||
				/^(#{1,3})\s+/.test(cur) ||
				/^[-*+]\s+/.test(cur) ||
				/^\d+\.\s+/.test(cur) ||
				(cur.includes("|") &&
					i + 1 < lines.length &&
					isTableSeparator(lines[i + 1]))
			) {
				break;
			}
			paraLines.push(cur);
			i += 1;
		}
		if (paraLines.length > 0) {
			blocks.push({ type: "paragraph", text: paraLines.join(" ") });
		}
	}

	return blocks;
}
