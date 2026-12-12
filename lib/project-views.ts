type ViewStore = {
	claim: (key: string) => Promise<boolean>;
	increment: (key: string) => Promise<unknown>;
};

/** Keep optional view counts predictable when storage returns a bad value. */
export function projectViewTotals(
	slugs: readonly string[],
	values: readonly (number | null)[],
): Record<string, number> {
	return Object.fromEntries(
		slugs.map((slug, index) => {
			const value = values[index];
			return [
				slug,
				typeof value === "number" && Number.isSafeInteger(value) && value >= 0
					? value
					: 0,
			];
		}),
	);
}

/** Optional analytics must never interrupt project pages. */
export async function recordProjectView(
	request: Request,
	publishedSlugs: readonly string[],
	getStore: () => ViewStore | null,
	ip?: string,
): Promise<Response> {
	if (
		request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
		"application/json"
	) {
		return new Response("Expected JSON", { status: 415 });
	}
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return new Response("Invalid JSON", { status: 400 });
	}
	if (
		!body ||
		typeof body !== "object" ||
		!("slug" in body) ||
		typeof body.slug !== "string"
	) {
		return new Response("Invalid project", { status: 400 });
	}
	const slug = body.slug;
	if (!publishedSlugs.includes(slug)) {
		return new Response("Project not found", { status: 404 });
	}
	try {
		const store = getStore();
		if (!store) return new Response(null, { status: 202 });
		if (ip) {
			const digest = await crypto.subtle.digest(
				"SHA-256",
				new TextEncoder().encode(ip),
			);
			const hash = Array.from(new Uint8Array(digest), (byte) =>
				byte.toString(16).padStart(2, "0"),
			).join("");
			if (!(await store.claim(`deduplicate:${hash}:${slug}`))) {
				return new Response(null, { status: 202 });
			}
		}
		await store.increment(`pageviews:projects:${slug}`);
	} catch {
		console.warn("Project view recording unavailable");
	}
	return new Response(null, { status: 202 });
}
