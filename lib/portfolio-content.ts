export type FeaturedExperiment = {
	title: string;
	subtitle: string;
	href: string;
	image: string;
	placeholder?: boolean;
};

export const ARCHIVE_HERO_CONTENT = {
	collection: "ARCHIVE OF APPLIED INTELLIGENCE",
	artifactId: "GF–A01",
	discipline: "COMPUTER ENGINEERING / ROBOTICS",
	location: "BALI, INDONESIA",
	status: "ACTIVE EXPERIMENT",
	thesis: "Systems built to perceive, decide, and act.",
	scrollCue: "Enter the collection",
	alt: "Fragmented white-marble bust representing engineering craft.",
	assetPath: "/images/artifacts/marble-maker-bust-v1.png",
} as const;

export const featuredExperiments: readonly FeaturedExperiment[] = [
	{
		title: "Sea Turtle Photo-ID",
		subtitle: "Computer Vision",
		href: "/projects/sea-turtle-photo-id",
		image: "/images/projects/turtle-contact-sheet.png",
	},
	{
		title: "Botcil / Buddy",
		subtitle: "AI + Robotics",
		href: "/projects/botcil-buddy",
		image: "/images/projects/ROVER2.png",
		placeholder: true,
	},
	{
		title: "Replication changed the conclusion.",
		subtitle: "Research tooling",
		href: "/projects/sea-turtle-photo-id",
		image: "/images/projects/graph.png",
	},
	{
		title: "Sentinel Avoider",
		subtitle: "Embedded systems",
		href: "/projects/embbed",
		image: "/images/projects/sentinel.jpg",
	},
	{
		title: "Monster Trashcan",
		subtitle: "IoT interface",
		href: "/projects/monsta-can",
		image: "/images/projects/monstaui.png",
	},
	{
		title: "SKIPY",
		subtitle: "Robotic arm",
		href: "/projects/skipy",
		image: "/images/projects/skippy.png",
	},
];
