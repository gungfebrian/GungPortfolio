export type FeaturedExperiment = {
	title: string;
	subtitle: string;
	href: string;
	image: string;
	tools: readonly string[];
	media: readonly string[];
	placeholder?: boolean;
};

export type HomepageChapter = {
	id: "01" | "02" | "03";
	label: string;
	href: "#entrance" | "#featured-exhibit" | "#operating-system";
};

export type OperatingSystemStep = {
	id: "perceive" | "decide" | "control" | "iterate";
	index: "01" | "02" | "03" | "04";
	title: "Perceive" | "Decide" | "Control" | "Iterate";
	systemLabel: string;
	statement: string;
	annotation: string;
};

export const ARCHIVE_HERO_CONTENT = {
	collection: "ARCHIVE OF APPLIED INTELLIGENCE",
	artifactId: "GF–A01",
	discipline: "COMPUTER ENGINEERING / ROBOTICS",
	location: "BALI, INDONESIA",
	status: "ACTIVE EXPERIMENT",
	thesis: "Systems built to perceive, decide, and act.",
	scrollCue: "Enter the collection",
	alt: "Pencil-and-ink Ionic column elevation shown as an engineering archive plate.",
	assetPath: "/images/artifacts/ionic-elevation-study-v2.png",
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

export const HOMEPAGE_FEATURED_EXHIBIT = featuredExperiments[0];

export const HOMEPAGE_CHAPTERS: readonly HomepageChapter[] = [
	{ id: "01", label: "Entrance", href: "#entrance" },
	{ id: "02", label: "Featured exhibit", href: "#featured-exhibit" },
	{ id: "03", label: "Operating system", href: "#operating-system" },
];

export const OPERATING_SYSTEM_STEPS: readonly OperatingSystemStep[] = [
	{
		id: "perceive",
		index: "01",
		title: "Perceive",
		systemLabel: "Signal acquisition",
		statement: "Turn physical signals into usable observations.",
		annotation: "Sensors / images / field conditions",
	},
	{
		id: "decide",
		index: "02",
		title: "Decide",
		systemLabel: "Reasoning layer",
		statement: "Reduce uncertainty into an explicit system choice.",
		annotation: "Models / thresholds / constraints",
	},
	{
		id: "control",
		index: "03",
		title: "Control",
		systemLabel: "Action layer",
		statement: "Translate decisions into reliable physical or interface action.",
		annotation: "Motion / feedback / interaction",
	},
	{
		id: "iterate",
		index: "04",
		title: "Iterate",
		systemLabel: "Evidence loop",
		statement: "Compare behavior with evidence and refine the system.",
		annotation: "Observe / test / adjust",
	},
];
