export type ProjectMarkdownImage = {
	src: string;
	alt: string;
	caption?: string;
};

export type ProjectMarkdownBlock =
	| { type: "heading"; level: 2 | 3; text: string }
	| { type: "paragraph"; text: string }
	| { type: "list"; ordered: boolean; items: string[] }
	| { type: "table"; headers: string[]; rows: string[][] }
	| { type: "blockquote"; text: string }
	| { type: "figure"; image: ProjectMarkdownImage }
	| { type: "figure-row"; images: ProjectMarkdownImage[]; caption?: string };

const IMAGE_TOKEN_RE =
	/!\[([^\]]*)\]\(([^)\s]+)(?:\s+(?:"([^"]*)"|'([^']*)'))?\)/g;

function isSafeImageSrc(src: string): boolean {
	const trimmed = src.trim();
	return (
		trimmed.startsWith("/") ||
		trimmed.startsWith("https://") ||
		trimmed.startsWith("http://")
	);
}

function parseImagesOnLine(line: string): ProjectMarkdownImage[] | null {
	const trimmed = line.trim();
	if (!trimmed.startsWith("![")) return null;

	IMAGE_TOKEN_RE.lastIndex = 0;
	const images: ProjectMarkdownImage[] = [];
	let cursor = 0;

	let match = IMAGE_TOKEN_RE.exec(trimmed);
	while (match !== null) {
		const index = match.index;
		const gap = trimmed.slice(cursor, index);
		if (gap.trim().length > 0) {
			return null;
		}
		const alt = (match[1] ?? "").trim();
		const src = (match[2] ?? "").trim();
		const title = (match[3] ?? match[4] ?? "").trim();
		if (!isSafeImageSrc(src)) {
			return null;
		}
		const caption = title || alt || undefined;
		images.push({ src, alt, ...(caption ? { caption } : {}) });
		cursor = index + match[0].length;
		match = IMAGE_TOKEN_RE.exec(trimmed);
	}

	if (images.length === 0 || trimmed.slice(cursor).trim().length > 0) {
		return null;
	}

	return images;
}

function isFullWidthDiagramSrc(src: string): boolean {
	return /(pipeline|architecture|diagram|wiring)/i.test(src);
}

function parseItalicCaption(line: string): string | null {
	const trimmed = line.trim();
	if (
		!trimmed ||
		trimmed.startsWith("**") ||
		trimmed.startsWith("__") ||
		/^[-*+]\s+/.test(trimmed)
	) {
		return null;
	}
	const starMatch = trimmed.match(/^\*([^*]+)\*$/);
	if (starMatch) {
		const text = starMatch[1].trim();
		return text.length > 0 ? text : null;
	}
	if (
		trimmed.startsWith("_") &&
		trimmed.endsWith("_") &&
		!trimmed.startsWith("__") &&
		!trimmed.endsWith("__") &&
		trimmed.length > 2
	) {
		const text = trimmed.slice(1, -1).trim();
		return text.length > 0 ? text : null;
	}
	return null;
}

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

		// Headings (#, ##, ###, ####)
		const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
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

		// Standalone Markdown images (single figure or consecutive 2+ image figure-row)
		const firstLineImages = parseImagesOnLine(trimmed);
		if (firstLineImages) {
			// Full-width technical diagrams (pipelines, architectures, wiring schematics)
			// remain standalone full-width figures so fine annotations stay readable.
			if (
				firstLineImages.length === 1 &&
				isFullWidthDiagramSrc(firstLineImages[0].src)
			) {
				let image = firstLineImages[0];
				i += 1;
				if (i < lines.length) {
					const italicCaption = parseItalicCaption(lines[i]);
					if (italicCaption) {
						image = { ...image, caption: italicCaption };
						i += 1;
					}
				}
				blocks.push({ type: "figure", image });
				continue;
			}

			const collected: ProjectMarkdownImage[] = [];
			let sharedCaption: string | undefined;
			let hadIndividualCaption = false;

			while (i < lines.length) {
				const lineImages = parseImagesOnLine(lines[i]);
				if (!lineImages) break;
				if (
					collected.length > 0 &&
					lineImages.length === 1 &&
					isFullWidthDiagramSrc(lineImages[0].src)
				) {
					break;
				}
				collected.push(...lineImages);
				i += 1;

				// Optional italic caption immediately following this image line
				if (i < lines.length) {
					const italicCaption = parseItalicCaption(lines[i]);
					if (italicCaption) {
						let peekNext = i + 1;
						while (peekNext < lines.length && !lines[peekNext].trim()) {
							peekNext += 1;
						}
						const hasFollowingImage =
							peekNext < lines.length &&
							parseImagesOnLine(lines[peekNext]) !== null;
						if (collected.length === 1) {
							collected[0] = { ...collected[0], caption: italicCaption };
							hadIndividualCaption = true;
						} else if (
							lineImages.length === 1 &&
							(hadIndividualCaption || hasFollowingImage)
						) {
							collected[collected.length - 1] = {
								...collected[collected.length - 1],
								caption: italicCaption,
							};
							hadIndividualCaption = true;
						} else {
							sharedCaption = italicCaption;
						}
						i += 1;
					}
				}

				// Peek past blank lines so consecutive gallery images separated by blank
				// lines group cleanly into multi-column figure rows (unless a full-width
				// technical diagram follows).
				let nextNonEmpty = i;
				while (nextNonEmpty < lines.length && !lines[nextNonEmpty].trim()) {
					nextNonEmpty += 1;
				}
				if (nextNonEmpty < lines.length) {
					const nextImages = parseImagesOnLine(lines[nextNonEmpty]);
					if (
						nextImages &&
						!(
							nextImages.length === 1 &&
							isFullWidthDiagramSrc(nextImages[0].src)
						)
					) {
						i = nextNonEmpty;
						continue;
					}
				}
				break;
			}

			if (collected.length === 1) {
				blocks.push({ type: "figure", image: collected[0] });
			} else if (collected.length > 1) {
				blocks.push({
					type: "figure-row",
					images: collected,
					...(sharedCaption ? { caption: sharedCaption } : {}),
				});
			}
			continue;
		}

		// Blockquote (> ...)
		if (/^>\s?/.test(trimmed)) {
			const quoteParagraphs: string[] = [];
			let currentPara: string[] = [];

			while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
				const content = lines[i].trim().replace(/^>\s?/, "").trim();
				if (!content) {
					if (currentPara.length > 0) {
						quoteParagraphs.push(currentPara.join(" "));
						currentPara = [];
					}
				} else {
					currentPara.push(content);
				}
				i += 1;
			}
			if (currentPara.length > 0) {
				quoteParagraphs.push(currentPara.join(" "));
			}
			const quoteText = quoteParagraphs.join("\n\n").trim();
			if (quoteText) {
				blocks.push({ type: "blockquote", text: quoteText });
			}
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
				/^(#{1,4})\s+/.test(cur) ||
				/^>\s?/.test(cur) ||
				/^[-*+]\s+/.test(cur) ||
				/^\d+\.\s+/.test(cur) ||
				parseImagesOnLine(cur) !== null ||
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
