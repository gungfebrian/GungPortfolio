import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
	"Contact",
	"Contact Gung Febrian about computer vision, robotics, embedded systems, and interface work.",
	"/contact",
);

export default function ContactLayout({
	children,
}: { children: React.ReactNode }) {
	return children;
}
