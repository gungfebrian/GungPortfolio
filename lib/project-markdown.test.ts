import assert from "node:assert/strict";
import test from "node:test";
import { parseProjectMarkdown } from "./project-markdown.ts";

test("parseProjectMarkdown strips JSX blocks and parses headings, lists, and tables", () => {
	const raw = `
# AdaPenyu

Conservation telemetry platform.

<div className="my-8">
  <Image src="/images/projects/ada-penyu/mac-h3-map.webp" alt="Map" width={1600} height={973} />
</div>

## Benchmarks
| Model | Accuracy |
| :--- | :--- |
| Naive Bayes | 99.04% |
| MaxEnt | 97.72% |

- **Offline-first** sync
- Verified on Nikoi Island

Note: The current image is a temporary visual stand-in until real hardware frames arrive.
`;

	const blocks = parseProjectMarkdown(raw, "AdaPenyu");
	assert.equal(blocks.length, 4);
	assert.deepEqual(blocks[0], {
		type: "paragraph",
		text: "Conservation telemetry platform.",
	});
	assert.deepEqual(blocks[1], {
		type: "heading",
		level: 2,
		text: "Benchmarks",
	});
	assert.deepEqual(blocks[2], {
		type: "table",
		headers: ["Model", "Accuracy"],
		rows: [
			["Naive Bayes", "99.04%"],
			["MaxEnt", "97.72%"],
		],
	});
	assert.deepEqual(blocks[3], {
		type: "list",
		ordered: false,
		items: ["**Offline-first** sync", "Verified on Nikoi Island"],
	});
	assert.equal(
		blocks.some(
			(b) =>
				b.type === "paragraph" && /temporary visual stand-in/i.test(b.text),
		),
		false,
	);
});
