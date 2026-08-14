import "./globals.css";
import { Barlow_Condensed, Inter } from "next/font/google";
import LocalFont from "next/font/local";
import { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import ClientLayout from "./client-layout";

export const metadata: Metadata = {
	title: {
		default: "Gung Febrian |  Portofolio",
		template: "%s | Gung Febrian",
	},
	description: "Portfolio of Gung Febrian",
	openGraph: {
		title: "Gung Febrian",
		description: "Portfolio of Gung Febrian: Computer Engineering Student",
		url: "https://gungfebrian.site/",
		siteName: "Gung Portfolio",
		images: [
			{
				url: "/og.png",
				width: 1920,
				height: 1080,
			},
		],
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
		title: "Gung Febrian | Hybrid Engineering",
		card: "summary_large_image",
	},
	icons: {
		shortcut: "/favicon.png",
	},
};
const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
});

const calSans = LocalFont({
	src: "../public/fonts/CalSans-SemiBold.ttf",
	variable: "--font-calsans",
});

const barlowCondensed = Barlow_Condensed({
	subsets: ["latin"],
	weight: ["500", "600", "700"],
	variable: "--font-barlow-condensed",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			className={[inter.variable, calSans.variable, barlowCondensed.variable].join(" ")}
		>
			<head>
				<Analytics />
			</head>
			<body
				className={`bg-black ${
					process.env.NODE_ENV === "development" ? "debug-screens" : undefined
				}`}
			>
				<ClientLayout>{children}</ClientLayout>
			</body>
		</html>
	);
}
