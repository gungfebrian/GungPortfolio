const withHtmlFallback = (request, pathname) => {
	const url = new URL(request.url);
	url.pathname = pathname.endsWith("/")
		? `${pathname.slice(0, -1)}.html`
		: `${pathname}.html`;
	return new Request(url, request);
};

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (url.pathname === "/api/views") {
			return Response.json({});
		}

		if (url.pathname === "/api/incr" && request.method === "POST") {
			return new Response(null, { status: 202 });
		}

		const asset = await env.ASSETS.fetch(request);
		if (asset.status !== 404 || url.pathname.includes(".")) {
			return asset;
		}

		return env.ASSETS.fetch(withHtmlFallback(request, url.pathname));
	},
};
