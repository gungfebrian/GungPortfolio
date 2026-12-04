import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
	"Contact",
	"Contact Gung Febrian about iOS & macOS engineering, computer vision, robotics, and embedded systems.",
	"/contact",
);

export default function ContactLayout({
	children,
}: { children: React.ReactNode }) {
	return children;
}
