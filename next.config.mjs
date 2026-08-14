import { withContentlayer } from "next-contentlayer";

const isSitesStaticExport = process.env.SITES_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
	pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
	output: isSitesStaticExport ? "export" : undefined,
	images: {
		unoptimized: isSitesStaticExport,
	},
	experimental: {
		mdxRs: true,
	},
};

export default withContentlayer(nextConfig);
