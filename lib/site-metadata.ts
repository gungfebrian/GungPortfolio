import type { Metadata } from "next";

export const SITE_URL = "https://gungfebrian.site";
export const SITE_DESCRIPTION =
	"Portfolio of Gung Febrian — computer vision, robotics, embedded systems, and interface work.";

export function pageMetadata(
	title: string,
	description: string,
	path: string,
): Metadata {
	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: {
			title,
			description,
			url: path,
			siteName: "Gung Portfolio",
			type: "website",
		},
		twitter: {
			title,
			description,
			card: "summary_large_image",
			images: [`${SITE_URL}/opengraph-image`],
		},
	};
}
