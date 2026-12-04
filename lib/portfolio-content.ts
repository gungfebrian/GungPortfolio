export type FeaturedExperiment = {
	title: string;
	subtitle: string;
	href: string;
	image: string;
	tools: readonly string[];
	media: readonly string[];
	placeholder?: boolean;
};

export type PortfolioMode = "simple" | "creative";

export const PORTFOLIO_MODES = ["simple", "creative"] as const;

export function resolvePortfolioMode(search: string): PortfolioMode {
	const params = new URLSearchParams(search);
	const requested = params.get("mode")?.trim().toLowerCase();
	return requested === "creative" ? "creative" : "simple";
}

export function portfolioModeUrl(href: string, mode: PortfolioMode): string {
	const url = new URL(href);
	if (mode === "creative") url.searchParams.set("mode", "creative");
	else url.searchParams.delete("mode");
	return `${url.pathname}${url.search}${url.hash}`;
}

export type HomepageChapter = {
	id: "01" | "02" | "03" | "04";
	label: string;
	href: "#entrance" | "#relic" | "#featured-exhibit" | "#archive-gateway";
};

export type OperatingSystemStep = {
	id: "perceive" | "decide" | "control" | "iterate";
	index: "01" | "02" | "03" | "04";
	title: "Perceive" | "Decide" | "Control" | "Iterate";
	systemLabel: string;
	statement: string;
	annotation: string;
};

export const featuredExperiments: readonly FeaturedExperiment[] = [
	{
		title: "AdaPenyu",
		subtitle: "iOS · macOS · Field AI",
		href: "/projects/ada-penyu",
		image: "/images/projects/ada-penyu/mac-overview.webp",
		tools: ["SwiftUI", "AppKit", "Core ML", "MapKit"],
		media: [
			"/images/projects/ada-penyu/mac-overview.webp",
			"/images/projects/ada-penyu/mac-h3-map.webp",
			"/images/projects/ada-penyu/web-desktop.png",
		],
	},
	{
		title: "WordCatch",
		subtitle: "iOS · Apple Vision",
		href: "/projects/word-catch",
		image: "/images/projects/word-catch.png",
		tools: ["SwiftUI", "Apple Vision", "AVFoundation"],
		media: ["/images/projects/word-catch.png"],
	},
	{
		title: "On-Device Spam Check",
		subtitle: "iOS · Core ML",
		href: "/projects/on-device-spam-check",
		image: "/images/projects/spam-check-hero.png",
		tools: ["SwiftUI", "Core ML", "SwiftData"],
		media: ["/images/projects/spam-check-hero.png"],
	},
	{
		title: "Botcil / Buddy",
		subtitle: "macOS Swift + ESP32",
		href: "/projects/botcil-buddy",
		image: "/images/projects/ROVER2.png",
		tools: ["Swift", "Apple Vision", "ESP32"],
		media: [
			"/images/projects/ROVER2.png",
			"/images/projects/ROVER.png",
			"/images/projects/rova.png",
		],
		placeholder: true,
	},
	{
		title: "Sea Turtle Photo-ID",
		subtitle: "Computer Vision",
		href: "/projects/sea-turtle-photo-id",
		image: "/images/projects/turtle-contact-sheet.png",
		tools: ["PyTorch", "MiewID", "XFeat"],
		media: [
			"/images/projects/turtle-contact-sheet.png",
			"/images/projects/detect.png",
			"/images/projects/graph.png",
		],
	},
	{
		title: "VirtualButton",
		subtitle: "iOS Core Bluetooth + ESP32",
		href: "/projects/virtual-button",
		image: "/images/projects/virtual-button-wiring.png",
		tools: ["SwiftUI", "Core Bluetooth", "ESP32"],
		media: ["/images/projects/virtual-button-wiring.png"],
	},
];

export const HOMEPAGE_FEATURED_EXHIBIT = featuredExperiments[0];

export const HOMEPAGE_ROOM_ORDER = [
	"entrance",
	"relic",
	"featured-exhibit",
	"archive-gateway",
] as const;

export const SIMPLE_PROFILE = {
	name: "Gung Febrian",
	role: "iOS & macOS Developer · Applied AI & Systems",
	credential:
		"Apple Developer Academy @ BINUS Bali (2026) · Computer Engineering @ ITS",
	summary:
		"Native SwiftUI, Core ML, and Apple Vision apps — backed by computer vision and embedded robotics.",
	links: [
		{ label: "GitHub", href: "https://github.com/gungfebrian", external: true },
		{
			label: "LinkedIn",
			href: "https://linkedin.com/in/gungfebrian",
			external: true,
		},
		{ label: "Email", href: "mailto:gunkfebrian@gmail.com", external: false },
	],
} as const;

export const ADA_PENYU_SPOTLIGHT = {
	slug: "ada-penyu",
	eyebrow: "Flagship · Apple Developer Academy 2026 Showcase",
	title: "AdaPenyu",
	summary: "Facial-scale photo-ID for sea turtles across iOS, macOS, and web.",
	facts: [
		{
			label: "Field Trials",
			value:
				"Pulau Nikoi & Pulau Cempedak · 138,500 ha marine conservation area",
		},
		{
			label: "Apple Stack",
			value:
				"SwiftUI · AppKit · Core ML YOLO11 · MapKit · I3S 97/97 parity · 233 unit tests",
		},
		{
			label: "AI & Reach",
			value:
				"MiewID + XFeat · 84.5% Rank-1 · 86.5% open-set DIR · App Store (org-gated)",
		},
	],
	views: [
		{
			id: "mac-overview",
			label: "macOS App",
			src: "/images/projects/ada-penyu/mac-overview.webp",
			alt: "AdaPenyu macOS desktop analytics overview showing observed sea turtles and sighting timeline",
			aspect: "landscape" as const,
		},
		{
			id: "ios-match",
			label: "iOS Field App",
			src: "/images/projects/ada-penyu/ios-match.webp",
			alt: "AdaPenyu iOS field app showing facial-scale candidate match verification",
			aspect: "portrait" as const,
		},
		{
			id: "mac-map",
			label: "Sighting Map",
			src: "/images/projects/ada-penyu/mac-h3-map.webp",
			alt: "AdaPenyu macOS MapKit H3 hexagon sighting aggregation map",
			aspect: "landscape" as const,
		},
		{
			id: "website",
			label: "Website",
			src: "/images/projects/ada-penyu/web-desktop.png",
			alt: "AdaPenyu public website at adapenyu.com",
			aspect: "landscape" as const,
		},
	],
	links: [
		{ label: "adapenyu.com", href: "https://www.adapenyu.com" },
		{
			label: "macOS Repo",
			href: "https://github.com/gungfebrian/Ada_Penyu_Mac",
		},
		{ label: "Web Repo", href: "https://github.com/gungfebrian/adaPenyuWeb" },
		{
			label: "ML Backend",
			href: "https://github.com/gungfebrian/turtle-identification-be",
		},
	],
	press: [
		{
			outlet: "detikINET",
			title: '"Face ID" untuk Identifikasi Penyu',
			href: "https://inet.detik.com/cyberlife/d-8778572/keren-anak-muda-ri-bikin-face-id-untuk-identifikasi-penyu",
		},
		{
			outlet: "kumparanTEKNO",
			title: "Apple Developer Academy 2026 Showcase",
			href: "https://kumparan.com/kumparantekno/apple-developer-academy-dan-institute-cetak-840-talenta-digital-berkualitas-28gDMfQtxPL",
		},
		{
			outlet: "SuaraGarut.ID",
			title: "Anak Muda RI Kembangkan AdaPenyu",
			href: "https://suaragarut.id/anak-muda-kembangkan-adapenyu",
		},
	],
} as const;

export const SIMPLE_STACK = [
	{
		group: "iOS & macOS",
		items:
			"Swift · SwiftUI · AppKit · Core ML · Apple Vision · AVFoundation · MapKit · Core Bluetooth · SwiftData · XCTest",
	},
	{
		group: "AI & Vision",
		items: "PyTorch · YOLO11 · MiewID · XFeat · OpenCV · Core ML Tools",
	},
	{
		group: "Systems & Web",
		items: "ESP32 · C++ · Python · FastAPI · TypeScript · Next.js",
	},
] as const;

export const SIMPLE_EXPERIENCE = [
	{
		role: "iOS Developer",
		org: "Apple Developer Academy @ BINUS",
		period: "Mar – Nov 2026",
		focus: "SwiftUI, Core ML, Apple Vision, AdaPenyu",
		location: "Bali, Indonesia",
		badge: "",
		details: [
			"Engineered AdaPenyu across macOS (MapKit + Uber H3 indexing) and iOS (BLE field sync + photo matching), field-tested with marine biologists on Nikoi & Cempedak Islands.",
			"Built WordCatch (Apple Vision OCR + SwiftData + AVSpeechSynthesizer) and an on-device Core ML spam classifier reaching 99.04% NB / 97.72% MaxEnt NLModel accuracy.",
		],
		relatedSlugs: [
			"ada-penyu",
			"botcil-buddy",
			"word-catch",
			"on-device-spam-check",
			"dodoro",
		],
	},
	{
		role: "Laboratory Assistant",
		org: "MIOT Lab, ITS",
		period: "2025 – Present",
		focus: "Embedded systems, IoT & sensors",
		location: "Surabaya, Indonesia",
		badge: "ITS",
		details: [
			"Mentor undergraduate coursework in embedded microcontrollers, sensor interfacing, and connected IoT prototyping with ESP32 and Raspberry Pi.",
			"Develop Python host telemetry tooling, troubleshooting playbooks, and closed-loop hardware rigs including Thermal Chamber and Sentinel Avoider.",
		],
		relatedSlugs: ["i", "embbed", "virtual-button"],
	},
	{
		role: "International Relations & Events",
		org: "AIESEC in Surabaya",
		period: "2024 – 2025",
		focus: "1,500+ participants · Global partnerships",
		location: "Surabaya, Indonesia",
		badge: "AI",
		details: [
			"Led a 10-person organizing team for ART4Earth and managed international exchange partnerships across the Philippines, Vietnam, and India.",
			"Scaled cross-border youth programs reaching 1,500+ total participants with 9 keynote speakers and standardized documentation workflows.",
		],
		relatedSlugs: [],
	},
	{
		role: "Computer Engineering",
		org: "Institut Teknologi Sepuluh Nopember",
		period: "2023 – 2027",
		focus: "Computer Vision, ML, Robotics",
		location: "Surabaya, Indonesia",
		badge: "B.Eng",
		details: [
			"Pursuing B.Eng. in Computer Engineering with focus across computer vision, embedded robotics, and on-device machine learning.",
			"Shipped autonomous navigation, OpenCV gesture systems, 3-DOF robotic arm control, and WebGPU compute prototypes.",
		],
		relatedSlugs: ["Greenrover", "pcv", "skipy", "projecthydra"],
	},
] as const;

export const SIMPLE_BACKGROUND = [
	{
		period: "2026",
		title: "Apple Developer Academy @ BINUS — Bali",
		detail: "Cohort C26 · iOS, macOS & on-device ML apps",
	},
	{
		period: "2023–2027",
		title: "Institut Teknologi Sepuluh Nopember (ITS)",
		detail: "B.Eng. Computer Engineering · MIOT Lab Assistant",
	},
	{
		period: "Leadership",
		title: "AIESEC Surabaya · TEDxITS",
		detail: "ART4Earth team lead · Internal Affairs",
	},
] as const;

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
		statement:
			"Translate decisions into reliable physical or interface action.",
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
