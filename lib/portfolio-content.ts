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
			outlet: "CNBC Indonesia",
			title: "Developer RI Pakai AI Buat Lacak Penyu",
			href: "https://www.cnbcindonesia.com/tech/20261204075254-37-791037/developer-ri-pakai-ai-buat-peta-ramah-kursi-roda-hingga-lacak-penyu",
		},
		{
			outlet: "SuaraGarut.ID",
			title: "Anak Muda RI Kembangkan AdaPenyu",
			href: "https://suaragarut.id/anak-muda-kembangkan-adapenyu",
		},
	],
} as const;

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
