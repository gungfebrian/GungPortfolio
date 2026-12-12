import { withContentlayer } from "next-contentlayer";

const isSitesStaticExport = process.env.SITES_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
	pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
	output: isSitesStaticExport ? "export" : undefined,
	images: {
		unoptimized: isSitesStaticExport,
		formats: ["image/avif", "image/webp"],
	},
	experimental: {
		mdxRs: true,
		optimizePackageImports: ["framer-motion", "@react-three/drei"],
	},
	async headers() {
		return [
			{
				source: "/models/:path*",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
			{
				source: "/showcase-assets/:path*",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
		];
	},
};

export default withContentlayer(nextConfig);
