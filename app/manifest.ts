import { SITE_DESCRIPTION } from "@/lib/site-metadata";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Gung Febrian — iOS & Systems Portfolio",
		short_name: "GF.",
		description: SITE_DESCRIPTION,
		start_url: "/",
		display: "standalone",
		background_color: "#F0F0F0",
		theme_color: "#000000",
		icons: [
			{
				src: "/favicon.png",
				sizes: "any",
				type: "image/png",
			},
		],
	};
}
