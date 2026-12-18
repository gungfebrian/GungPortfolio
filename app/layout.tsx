import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { SITE_URL } from "@/lib/site-metadata";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ClientLayout from "./client-layout";

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#F0F0F0" },
		{ media: "(prefers-color-scheme: dark)", color: "#000000" },
	],
};

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	alternates: { canonical: "/" },
	title: {
		default: "Gung Febrian | iOS & Systems Portfolio",
		template: "%s | Gung Febrian",
	},
	description:
		"Portfolio of Gung Febrian — iOS & macOS apps (SwiftUI, Core ML, Apple Vision), computer vision, robotics, and embedded systems.",
	openGraph: {
		title: "Gung Febrian",
		description:
			"Portfolio of Gung Febrian — iOS & macOS apps (SwiftUI, Core ML, Apple Vision), computer vision, robotics, and embedded systems.",
		url: "https://gungfebrian.site/",
		siteName: "Gung Portfolio",
		locale: "en-US",
		type: "website",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	twitter: {
		title: "Gung Febrian | Portfolio",
		card: "summary_large_image",
		images: [`${SITE_URL}/opengraph-image`],
	},
	icons: {
		shortcut: "/favicon.png",
	},
};
const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-jakarta",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={plusJakartaSans.variable}
		>
			<head>
				<script
					// rome-ignore lint/security/noDangerouslySetInnerHtml: static literal prevents dark-mode flash before first paint
					dangerouslySetInnerHTML={{
						__html:
							'try{if(localStorage.getItem("gung-theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}',
					}}
				/>
				<Analytics />
			</head>
			<body className="bg-[#F0F0F0] dark:bg-black">
				<ClientLayout>{children}</ClientLayout>
			</body>
		</html>
	);
}
