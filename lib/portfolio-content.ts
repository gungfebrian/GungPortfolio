export type FeaturedExperiment = {
	title: string;
	subtitle: string;
	href: string;
	image: string;
	tools: readonly string[];
	media: readonly string[];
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
	alt: "Fragmented Ionic limestone pillar restored with restrained brass seams.",
	assetPath: "/images/artifacts/ionic-pillar-specimen-v1.png",
} as const;

export const featuredExperiments: readonly FeaturedExperiment[] = [
	{
		title: "Sea Turtle Photo-ID",
		subtitle: "Computer Vision",
		href: "/projects/sea-turtle-photo-id",
		image: "/images/projects/turtle-contact-sheet.png",
		tools: ["Python", "PyTorch", "OpenCV"],
		media: [
			"/images/projects/turtle-contact-sheet.png",
			"/images/projects/detect.png",
			"/images/projects/graph.png",
		],
	},
	{
		title: "Botcil / Buddy",
		subtitle: "AI + Robotics",
		href: "/projects/botcil-buddy",
		image: "/images/projects/ROVER2.png",
		tools: ["Python", "ROS", "Computer Vision"],
		media: [
			"/images/projects/ROVER2.png",
			"/images/projects/ROVER.png",
			"/images/projects/rova.png",
		],
		placeholder: true,
	},
	{
		title: "Replication changed the conclusion.",
		subtitle: "Research tooling",
		href: "/projects/sea-turtle-photo-id",
		image: "/images/projects/graph.png",
		tools: ["Python", "Evaluation", "Reproducibility"],
		media: [
			"/images/projects/graph.png",
			"/images/projects/histerisis.png",
			"/images/projects/detect.png",
		],
	},
	{
		title: "Sentinel Avoider",
		subtitle: "Embedded systems",
		href: "/projects/embbed",
		image: "/images/projects/sentinel.jpg",
		tools: ["ESP32", "Control", "Sensors"],
		media: [
			"/images/projects/sentinel.jpg",
			"/images/projects/hott.png",
			"/images/projects/histerisis.png",
		],
	},
	{
		title: "Monster Trashcan",
		subtitle: "IoT interface",
		href: "/projects/monsta-can",
		image: "/images/projects/monstaui.png",
		tools: ["IoT", "Interface", "Telemetry"],
		media: [
			"/images/projects/monstaui.png",
			"/images/projects/monsta.png",
			"/images/projects/monsta-can.jpg",
		],
	},
	{
		title: "SKIPY",
		subtitle: "Robotic arm",
		href: "/projects/skipy",
		image: "/images/projects/skippy.png",
		tools: ["Robotics", "Kinematics", "Control"],
		media: [
			"/images/projects/skippy.png",
			"/images/projects/skipY.png",
		],
	},
];
