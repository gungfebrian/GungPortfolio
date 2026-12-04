"use client";

import "./dousan-glass.css";
import {
	AnimatePresence,
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import { Check, Mail, Moon, Sun } from "lucide-react";
import Image from "next/image";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	type CatalogProject,
	catalogYear,
	primaryDiscipline,
} from "@/lib/archive";
import {
	ADA_PENYU_SPOTLIGHT,
	SIMPLE_EXPERIENCE,
} from "@/lib/portfolio-content";
import { BottomViewportBlur, DarkModeCard } from "./BentoWidgets";
import {
	AiesecEmblem,
	AppleMark,
	BluetoothMark,
	CoreMLMark,
	Esp32Mark,
	GfMark,
	GitHubMark,
	ItsEmblem,
	LinkedInMark,
	MiotEmblem,
	SwiftUIMark,
	VisionMark,
} from "./BrandIcons";
import { GlassPill } from "./GlassPill";
import { Gung3DBust } from "./Gung3DBust";
import { MobileGlassDock } from "./MobileGlassDock";
import { ProjectSheet } from "./ProjectSheet";
import { SenbuzyHeroStage } from "./SenbuzyHeroStage";

type SimplePortfolioProps = {
	projects: readonly CatalogProject[];
	hasCustom3dModel?: boolean;
};

type LayoutVariant = "bento" | "stage";

type AdaViewId = typeof ADA_PENYU_SPOTLIGHT.views[number]["id"];

const LAYOUT_VARIANT_OPTIONS: readonly {
	id: LayoutVariant;
	label: string;
}[] = [
	{ id: "bento", label: "A · Bento" },
	{ id: "stage", label: "B · Stage" },
] as const;

const BENTO_CARD_IDS = [
	"ada-ios",
	"bust-3d",
	"darkmode",
	"hero",
	"ada-mac",
	"wordcatch",
	"press",
	"virtual",
	"botcil",
	"dodoro",
	"spam",
	"bali-live",
] as const;

type BentoCardId = typeof BENTO_CARD_IDS[number];

const BENTO_CARD_INDEX: Record<BentoCardId, number> = BENTO_CARD_IDS.reduce(
	(acc, id, index) => {
		acc[id] = index;
		return acc;
	},
	{} as Record<BentoCardId, number>,
);

type CardCenter = {
	cx: number;
	cy: number;
};

const BENTO_RADIAL: Record<BentoCardId, { x: number; y: number }> = {
	"ada-ios": { x: -80, y: -24 },
	wordcatch: { x: -80, y: 0 },
	dodoro: { x: -80, y: 24 },
	"bust-3d": { x: 0, y: -32 },
	hero: { x: 0, y: 12 },
	press: { x: 0, y: 12 },
	virtual: { x: 0, y: 22 },
	spam: { x: 0, y: 32 },
	darkmode: { x: 80, y: -24 },
	"ada-mac": { x: 80, y: 0 },
	botcil: { x: 80, y: 16 },
	"bali-live": { x: 80, y: 28 },
};

const WORK_FILTERS = [
	"All",
	"iOS & macOS",
	"Vision & AI",
	"Robotics & IoT",
] as const;

type WorkFilter = typeof WORK_FILTERS[number];

const FEATURED_BENTO_SLUGS = new Set([
	"ada-penyu",
	"word-catch",
	"dodoro",
	"on-device-spam-check",
	"botcil-buddy",
]);

const MORE_PRIORITY_SLUGS = [
	"virtual-button",
	"albert-dog-robot",
	"sea-turtle-photo-id",
] as const;

const STAGE_MORE_PRIORITY_SLUGS = [
	"albert-dog-robot",
	"sea-turtle-photo-id",
	"skipy",
	"projecthydra",
] as const;

const IOS_MACOS_TAGS = new Set([
	"ios",
	"macos",
	"swift",
	"swiftui",
	"core ml",
	"apple vision",
	"core bluetooth",
	"swiftdata",
	"mapkit",
	"avfoundation",
	"naturallanguage",
]);

const VISION_AI_TAGS = new Set([
	"computer vision",
	"ai",
	"artificial intelligence",
	"core ml",
	"apple vision",
	"ml kit",
	"metric learning",
	"deep learning",
	"roboflow",
	"opencv",
	"yolo",
	"tensorflow.js",
	"naturallanguage",
]);

const ROBOTICS_IOT_TAGS = new Set([
	"robotics",
	"iot",
	"esp32",
	"embedded systems",
	"electronics",
	"raspberry pi 4",
	"autonomous navigation",
	"3d printing",
	"core bluetooth",
	"hardware",
]);

const VERIFIED_PROJECT_ARTWORK: Record<
	string,
	{
		src: string;
		mode: "contain" | "studio-dark" | "warm-contain";
		alt: string;
	}
> = {
	"ada-penyu": {
		src: "/images/projects/ada-penyu/mac-overview.webp",
		mode: "contain",
		alt: "AdaPenyu for Mac analytics workspace",
	},
	"botcil-buddy": {
		src: "/images/projects/ROVER2.png",
		mode: "studio-dark",
		alt: "Botcil / Buddy AI desk companion robot",
	},
	dodoro: {
		src: "/images/projects/dodoro-icon.png",
		mode: "warm-contain",
		alt: "Dodoro spin-wheel focus timer icon",
	},
	"on-device-spam-check": {
		src: "/images/projects/spam-check-hero.png",
		mode: "contain",
		alt: "On-Device Spam Check iOS icon",
	},
};

const ALBERT_SERVO_CHANNELS = [
	{ id: "FL", angle: "92°", level: "72%" },
	{ id: "FR", angle: "88°", level: "64%" },
	{ id: "RL", angle: "94°", level: "78%" },
	{ id: "RR", angle: "90°", level: "68%" },
] as const;

const INITIAL_MORE_LIMIT = 3;

const PASTEL_SHIMMER = [
	"#FFD6FF",
	"#E7C6FF",
	"#C8B6FF",
	"#B8C0FF",
	"#BBD0FF",
] as const;

const IOS_APPS_GLYPHS = Array.from("iOS apps").map((char, position) => ({
	id: `ios-${position}-${char}`,
	char,
	position,
}));

const VISION_GLYPHS = Array.from("vision").map((char, position) => ({
	id: `vision-${position}-${char}`,
	char,
	position,
}));

const BENTO_BUTTON_BASE =
	"group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 text-left ring-1 ring-black/[0.05] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#161616] dark:ring-white/10 lg:rounded-[32px]";

type BaliTimeSnapshot = {
	time: string;
	period: "AM" | "PM";
};

function readBaliTime(formatter: Intl.DateTimeFormat): BaliTimeSnapshot {
	const parts = formatter.formatToParts(new Date());
	const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
	const minutes = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
	const hours = rawHour % 24;
	const period: "AM" | "PM" = hours >= 12 ? "PM" : "AM";
	const displayHour = hours % 12 === 0 ? 12 : hours % 12;

	return {
		time: `${String(displayHour).padStart(2, "0")}:${String(minutes).padStart(
			2,
			"0",
		)}`,
		period,
	};
}

function matchesWorkFilter(
	project: CatalogProject,
	filter: WorkFilter,
): boolean {
	if (filter === "All") {
		return true;
	}

	const normalizedTags = (project.tags ?? []).map((tag) =>
		tag.trim().toLowerCase(),
	);
	const normalizedPlatform = (project.platform ?? "").toLowerCase();

	if (filter === "iOS & macOS") {
		return (
			normalizedTags.some((tag) => IOS_MACOS_TAGS.has(tag)) ||
			normalizedPlatform.includes("ios") ||
			normalizedPlatform.includes("macos") ||
			normalizedPlatform.includes("ipados")
		);
	}

	if (filter === "Vision & AI") {
		return normalizedTags.some((tag) => VISION_AI_TAGS.has(tag));
	}

	return (
		normalizedTags.some((tag) => ROBOTICS_IOT_TAGS.has(tag)) ||
		normalizedPlatform.includes("iot") ||
		normalizedPlatform.includes("robotics") ||
		normalizedPlatform.includes("embedded") ||
		normalizedPlatform.includes("esp32")
	);
}

function getAllProjectsRank(
	project: CatalogProject,
	isStageLayout: boolean,
): number {
	if (isStageLayout) {
		if (project.slug === "virtual-button") {
			return 20;
		}
		const stagePriorityIndex = STAGE_MORE_PRIORITY_SLUGS.indexOf(
			project.slug as typeof STAGE_MORE_PRIORITY_SLUGS[number],
		);
		if (stagePriorityIndex !== -1) {
			return stagePriorityIndex;
		}
	} else {
		const priorityIndex = MORE_PRIORITY_SLUGS.indexOf(
			project.slug as typeof MORE_PRIORITY_SLUGS[number],
		);
		if (priorityIndex !== -1) {
			return priorityIndex;
		}
	}
	if (project.status === "Upcoming") {
		return 30;
	}
	if (FEATURED_BENTO_SLUGS.has(project.slug)) {
		return 20;
	}
	return 10;
}

function ExperienceEmblem({ org, index }: { org: string; index: number }) {
	const normalized = org.toLowerCase();

	if (normalized.includes("apple") || index === 0) {
		return <AppleMark className="h-5 w-5" />;
	}
	if (normalized.includes("miot") || index === 1) {
		return <MiotEmblem className="h-5 w-5" />;
	}
	if (normalized.includes("sepuluh nopember") || index === 2) {
		return <ItsEmblem className="h-5 w-5" />;
	}
	return <AiesecEmblem className="h-5 w-5" />;
}

function DisciplinePlaceholderIcon({ project }: { project: CatalogProject }) {
	const normalizedTags = (project.tags ?? []).map((tag) =>
		tag.trim().toLowerCase(),
	);
	const discipline = primaryDiscipline(project).toLowerCase();

	if (
		normalizedTags.some((tag) => VISION_AI_TAGS.has(tag)) ||
		discipline.includes("vision")
	) {
		return <VisionMark className="h-5 w-5 text-[#121212] dark:text-white" />;
	}
	if (
		normalizedTags.some((tag) => ROBOTICS_IOT_TAGS.has(tag)) ||
		discipline.includes("robot") ||
		discipline.includes("embedded")
	) {
		return <Esp32Mark className="h-5 w-5 text-[#121212] dark:text-white" />;
	}
	if (
		normalizedTags.some((tag) => IOS_MACOS_TAGS.has(tag)) ||
		discipline.includes("ios")
	) {
		return <SwiftUIMark className="h-5 w-5 text-[#121212] dark:text-white" />;
	}
	return <CoreMLMark className="h-5 w-5 text-[#121212] dark:text-white" />;
}

/**
 * Dieter-Rams minimalist matte BLE hardware trigger plate for VirtualButton.
 * Reused in Version B's Bento column and in the More Projects shelf.
 */
function VirtualButtonStudioPlate({ compact = false }: { compact?: boolean }) {
	return (
		<span
			className={`relative flex w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-[#ECECE9] bg-[radial-gradient(#C8C8C2_1px,transparent_1px)] [background-size:16px_16px] ring-1 ring-black/[0.05] dark:bg-[#141416] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] dark:ring-white/10 ${
				compact ? "h-full px-4 py-4" : "min-h-[224px] flex-1 px-4 pb-4 pt-12"
			}`}
		>
			<span
				className={`relative flex flex-1 items-center justify-center ${
					compact ? "py-1" : "py-3"
				}`}
			>
				<span
					aria-hidden="true"
					className={`flex items-center justify-center rounded-full bg-[#E1E1DC] p-2 shadow-[inset_0_2px_6px_rgba(0,0,0,0.13),0_1px_0_rgba(255,255,255,0.8)] ring-1 ring-black/[0.06] dark:bg-[#1E1E22] dark:shadow-[inset_0_2px_8px_rgba(0,0,0,0.68),0_1px_0_rgba(255,255,255,0.06)] dark:ring-white/10 ${
						compact ? "h-[68px] w-[68px]" : "h-[88px] w-[88px]"
					}`}
				>
					<span className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-full bg-gradient-to-b from-white to-[#EFEFED] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)] ring-1 ring-black/[0.08] transition-transform duration-200 group-hover:scale-[0.96] dark:from-[#2C2C30] dark:to-[#1F1F23] dark:shadow-[0_8px_16px_-4px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.12)] dark:ring-white/10">
						<span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] dark:bg-[#FB923C]" />
						<BluetoothMark
							className={`text-[#121212] dark:text-white ${
								compact ? "h-3.5 w-3.5" : "h-4 w-4"
							}`}
						/>
					</span>
				</span>
			</span>

			<span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium leading-none tracking-[-0.01em] text-[#121212] shadow-sm ring-1 ring-black/[0.06] tabular-nums dark:bg-[#1C1C1F] dark:text-white/90 dark:ring-white/10">
				<span
					aria-hidden="true"
					className="h-2 w-2 shrink-0 rounded-full bg-[#3DDC84]"
				/>
				<span className="truncate">ESP32 · GPIO 25 · CoreBLE</span>
			</span>
		</span>
	);
}

/**
 * Cohesive architectural studio visual for More Projects cards so rough or
 * unpolished captures never break the calm Dousan gallery surface.
 */
function ProjectPlaceholderVisual({ project }: { project: CatalogProject }) {
	const verified = VERIFIED_PROJECT_ARTWORK[project.slug];

	if (verified) {
		if (verified.mode === "studio-dark") {
			return (
				<span className="relative block h-full w-full overflow-hidden rounded-2xl bg-[#18181B] ring-1 ring-black/10 dark:bg-[#141416] dark:ring-white/10">
					<Image
						src={verified.src}
						alt={verified.alt}
						fill
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
						className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
					/>
				</span>
			);
		}

		return (
			<span
				className={`relative block h-full w-full overflow-hidden rounded-2xl ${
					verified.mode === "warm-contain"
						? "bg-[#FAF8F4] dark:bg-[#191817]"
						: "bg-[#F3F3F3] dark:bg-[#141414]"
				}`}
			>
				<Image
					src={verified.src}
					alt={verified.alt}
					fill
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
					className="object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
				/>
			</span>
		);
	}

	if (project.slug === "virtual-button") {
		return <VirtualButtonStudioPlate compact />;
	}

	if (project.slug === "albert-dog-robot") {
		return (
			<span className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#141518] bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:14px_14px] p-4 text-white ring-1 ring-white/10 dark:bg-[#101114]">
				<span className="flex items-center justify-between gap-2">
					<span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-2.5 py-1 text-[11px] font-medium leading-none text-white/90 ring-1 ring-white/10">
						<BluetoothMark className="h-3 w-3 shrink-0 text-[#60A5FA]" />
						<Esp32Mark className="h-3 w-3 shrink-0 text-[#FB923C]" />
						<span>ESP32-C3 · BLE</span>
					</span>
					<span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-white/55 tabular-nums">
						<span
							aria-hidden="true"
							className="h-1.5 w-1.5 rounded-full bg-[#3DDC84]"
						/>
						<span>4 PWM</span>
					</span>
				</span>

				<span className="grid grid-cols-4 gap-2 pt-3">
					{ALBERT_SERVO_CHANNELS.map((channel) => (
						<span
							key={channel.id}
							className="flex flex-col items-center rounded-xl bg-white/[0.05] px-2 py-2.5 ring-1 ring-white/[0.08]"
						>
							<span className="text-[10px] font-semibold tracking-[0.04em] text-white/55">
								{channel.id}
							</span>
							<span className="mt-2 flex h-10 w-1.5 flex-col justify-end overflow-hidden rounded-full bg-white/10">
								<span
									className="block w-full origin-bottom rounded-full bg-[#60A5FA] transition-transform duration-300 group-hover:scale-y-105"
									style={{
										height: channel.level,
									}}
								/>
							</span>
							<span className="mt-2 text-[10px] font-medium text-white/85 tabular-nums">
								{channel.angle}
							</span>
						</span>
					))}
				</span>
			</span>
		);
	}

	if (project.slug === "sea-turtle-photo-id") {
		return (
			<span className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#F3F3F2] bg-[linear-gradient(to_right,rgba(18,18,18,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(18,18,18,0.055)_1px,transparent_1px)] [background-size:20px_20px] p-4 text-center ring-1 ring-black/[0.05] dark:bg-[#121315] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] dark:ring-white/10">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-black/[0.08] dark:border-white/[0.09]"
				/>
				<span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#121212] shadow-sm ring-1 ring-black/[0.07] transition-transform duration-300 group-hover:scale-105 dark:bg-[#1B1C20] dark:text-white dark:ring-white/10">
					<VisionMark className="h-5 w-5" />
				</span>
				<span className="relative text-[11px] font-medium tracking-[-0.01em] text-[#666666] dark:text-[#9E9E9E]">
					Photo-ID Research · Preview coming
				</span>
			</span>
		);
	}

	if (project.slug === "word-catch") {
		return (
			<span className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#0F1116] bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] p-4 text-center ring-1 ring-white/10">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-0"
					style={{
						background:
							"radial-gradient(circle at 50% 45%, rgba(0, 113, 227, 0.2), transparent 64%)",
					}}
				/>
				<span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.08] text-white ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
					<VisionMark className="h-5 w-5" />
				</span>
				<span className="relative text-[11px] font-medium text-white/85">
					Apple Vision · 60 FPS
				</span>
				<span className="relative rounded-full bg-white/[0.07] px-2.5 py-0.5 text-[10px] font-medium text-white/55 ring-1 ring-white/10">
					Preview coming
				</span>
			</span>
		);
	}

	return (
		<span className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#F4F4F2] bg-[radial-gradient(#D1D1CB_1px,transparent_1px)] [background-size:16px_16px] p-4 text-center ring-1 ring-black/[0.04] dark:bg-[#131315] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] dark:ring-white/[0.08]">
			<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/[0.06] transition-transform duration-300 group-hover:scale-105 dark:bg-[#1C1C1F] dark:ring-white/10">
				<DisciplinePlaceholderIcon project={project} />
			</span>
			<span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium leading-none text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#1C1C1F] dark:text-white/90 dark:ring-white/10">
				<span className="truncate">
					{project.platform || primaryDiscipline(project)}
				</span>
			</span>
			<span className="text-[11px] font-medium text-[#737373] dark:text-[#8E8E93]">
				Visual preview coming
			</span>
		</span>
	);
}

function KineticIosAppsWord({
	isDark,
	reducedMotion,
}: {
	isDark: boolean;
	reducedMotion: boolean;
}) {
	const [hovered, setHovered] = useState(false);
	const [revealActive, setRevealActive] = useState(!reducedMotion);

	useEffect(() => {
		if (reducedMotion) {
			setRevealActive(false);
			return;
		}
		const timer = window.setTimeout(() => {
			setRevealActive(false);
		}, 1650);
		return () => window.clearTimeout(timer);
	}, [reducedMotion]);

	if (reducedMotion) {
		return <span>iOS apps</span>;
	}

	const isShimmering = hovered || revealActive;
	const baseInk = isDark ? "#FFFFFF" : "#121212";

	return (
		<span
			aria-label="iOS apps"
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			className="inline-block cursor-default"
		>
			{IOS_APPS_GLYPHS.map(({ id, char, position }) => {
				if (char === " ") {
					return (
						<span key={id} aria-hidden="true">
							{" "}
						</span>
					);
				}

				const pastelA = PASTEL_SHIMMER[position % PASTEL_SHIMMER.length];
				const pastelB = PASTEL_SHIMMER[(position + 2) % PASTEL_SHIMMER.length];

				return (
					<motion.span
						key={id}
						aria-hidden="true"
						className="inline-block"
						animate={
							hovered
								? {
										color: [pastelA, pastelB, pastelA],
										y: -2,
								  }
								: revealActive
								? {
										color: [baseInk, pastelA, pastelB, baseInk],
										y: [0, -2, 0],
								  }
								: {
										color: baseInk,
										y: 0,
								  }
						}
						transition={
							hovered
								? {
										color: {
											duration: 1.4,
											repeat: Number.POSITIVE_INFINITY,
											ease: "easeInOut",
											delay: position * 0.05,
										},
										y: {
											type: "spring",
											stiffness: 320,
											damping: 18,
											delay: position * 0.025,
										},
								  }
								: revealActive
								? {
										duration: 0.9,
										delay: 0.16 + position * 0.045,
										ease: "easeInOut",
								  }
								: {
										duration: 0.25,
								  }
						}
						style={{
							textShadow: isShimmering
								? isDark
									? "0 0 16px rgba(200, 182, 255, 0.35)"
									: "0 1px 0 rgba(18, 18, 18, 0.28), 0 0 12px rgba(184, 192, 255, 0.45)"
								: "none",
						}}
					>
						{char}
					</motion.span>
				);
			})}
		</span>
	);
}

function KineticVisionWord({ reducedMotion }: { reducedMotion: boolean }) {
	const [hovered, setHovered] = useState(false);

	if (reducedMotion) {
		return <span>vision</span>;
	}

	return (
		<span
			aria-label="vision"
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			className="inline-block cursor-default"
		>
			{VISION_GLYPHS.map(({ id, char, position }) => (
				<motion.span
					key={id}
					aria-hidden="true"
					className="inline-block"
					animate={hovered ? { y: -4, scale: 1.16 } : { y: 0, scale: 1 }}
					transition={{
						type: "spring",
						stiffness: 300,
						damping: 12,
						delay: hovered ? position * 0.035 : position * 0.015,
					}}
				>
					{char}
				</motion.span>
			))}
		</span>
	);
}

type BentoPhysicsItemProps = {
	id: BentoCardId;
	domId?: string;
	clickable?: boolean;
	hoverScale?: boolean;
	isHovered: boolean;
	isDesktop: boolean;
	reducedMotion: boolean;
	entranceDone: boolean;
	offset: { x: number; y: number };
	onEnter: (id: BentoCardId) => void;
	onLeave: (id: BentoCardId) => void;
	className?: string;
	innerClassName?: string;
	children: ReactNode;
};

/**
 * Separates the static hit-test / layout measurement slot from the inner
 * GPU-animated `motion.div` so neighbor repulsion and hover scale never cause
 * pointer enter/leave oscillation or ref detach churn.
 */
function BentoPhysicsItem({
	id,
	domId,
	clickable = false,
	hoverScale = true,
	isHovered,
	isDesktop,
	reducedMotion,
	entranceDone,
	offset,
	onEnter,
	onLeave,
	className,
	innerClassName,
	children,
}: BentoPhysicsItemProps) {
	const radial = BENTO_RADIAL[id];
	const index = BENTO_CARD_INDEX[id];
	const scale =
		entranceDone && isDesktop && !reducedMotion && hoverScale && isHovered
			? 1.02
			: 1;

	return (
		<div
			id={domId}
			data-bento-id={id}
			onPointerEnter={(event) => {
				if (event.pointerType === "touch") return;
				onEnter(id);
			}}
			onPointerLeave={() => {
				onLeave(id);
			}}
			className={`flex flex-col ${
				isHovered ? "relative z-20" : "relative z-10"
			}${className ? ` ${className}` : ""}`}
		>
			<motion.div
				initial={
					reducedMotion
						? false
						: { opacity: 0, x: radial.x, y: radial.y, scale: 1 }
				}
				animate={{ opacity: 1, x: offset.x, y: offset.y, scale }}
				transition={
					reducedMotion
						? { duration: 0 }
						: entranceDone
						? { type: "spring", stiffness: 300, damping: 25 }
						: {
								type: "spring",
								stiffness: 60,
								damping: 15,
								delay: 0.1 + index * 0.035,
						  }
				}
				whileTap={clickable && !reducedMotion ? { scale: 0.98 } : undefined}
				className={`h-full w-full flex-1 will-change-transform${
					innerClassName ? ` ${innerClassName}` : ""
				}`}
			>
				{children}
			</motion.div>
		</div>
	);
}

export function SimplePortfolio({
	projects,
	hasCustom3dModel = false,
}: SimplePortfolioProps) {
	const reducedMotion = Boolean(useReducedMotion());

	const [layoutVariant, setLayoutVariant] = useState<LayoutVariant>("stage");
	const [isDark, setIsDark] = useState(false);
	const [isDesktop, setIsDesktop] = useState(false);
	const [entranceDone, setEntranceDone] = useState(false);
	const [hoveredCard, setHoveredCard] = useState<BentoCardId | null>(null);
	const [activeSlug, setActiveSlug] = useState<string | null>(null);
	const [initialAdaViewId, setInitialAdaViewId] =
		useState<AdaViewId>("mac-overview");
	const [copiedEmail, setCopiedEmail] = useState(false);
	const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");
	const [showAllMore, setShowAllMore] = useState(false);
	const [baliTime, setBaliTime] = useState<BaliTimeSnapshot | null>(null);

	const bentoSectionRef = useRef<HTMLElement | null>(null);
	const bentoRef = useRef<HTMLDivElement | null>(null);
	const cardCentersRef = useRef<Partial<Record<BentoCardId, CardCenter>>>({});
	const timelineRef = useRef<HTMLDivElement | null>(null);
	const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const { scrollYProgress: timelineProgress } = useScroll({
		target: timelineRef,
		offset: ["start 75%", "end 65%"],
	});
	const railScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

	const measureCards = useCallback(() => {
		const container = bentoRef.current;
		if (!container) return;

		const next: Partial<Record<BentoCardId, CardCenter>> = {};
		const slots = Array.from(
			container.querySelectorAll<HTMLElement>("[data-bento-id]"),
		);
		for (const el of slots) {
			const id = el.dataset.bentoId as BentoCardId | undefined;
			if (!id) continue;

			let left = 0;
			let top = 0;
			let node: HTMLElement | null = el;
			while (node && node !== container) {
				left += node.offsetLeft;
				top += node.offsetTop;
				node = node.offsetParent as HTMLElement | null;
			}

			next[id] = {
				cx: left + el.offsetWidth / 2,
				cy: top + el.offsetHeight / 2,
			};
		}
		cardCentersRef.current = next;
	}, []);

	// Sync layout variant (`?v=stage` / `?v=bento`) on mount and browser history navigation.
	useEffect(() => {
		const syncVariantFromUrl = () => {
			const params = new URLSearchParams(window.location.search);
			const requested = params.get("v")?.trim().toLowerCase();
			if (requested === "stage") {
				setLayoutVariant("stage");
			} else if (requested === "bento") {
				setLayoutVariant("bento");
			}
		};
		syncVariantFromUrl();
		window.addEventListener("popstate", syncVariantFromUrl);
		return () => {
			window.removeEventListener("popstate", syncVariantFromUrl);
		};
	}, []);

	// Track desktop breakpoint (>= 1024px) for neighbor-repulsion physics.
	useEffect(() => {
		const media = window.matchMedia("(min-width: 1024px)");
		const syncDesktop = () => {
			const matches = media.matches;
			setIsDesktop(matches);
			if (!matches) {
				setHoveredCard(null);
			}
		};
		syncDesktop();
		media.addEventListener("change", syncDesktop);
		return () => {
			media.removeEventListener("change", syncDesktop);
		};
	}, []);

	// Radial converge mount entrance (900ms), then unlock instant repulsion.
	useEffect(() => {
		if (reducedMotion) {
			setEntranceDone(true);
			return;
		}
		const timer = window.setTimeout(() => {
			setEntranceDone(true);
			measureCards();
		}, 900);
		return () => {
			window.clearTimeout(timer);
		};
	}, [measureCards, reducedMotion]);

	// Keep card centers fresh via ResizeObserver, resize, font load, and layoutVariant swaps.
	useEffect(() => {
		void layoutVariant;
		cardCentersRef.current = {};
		measureCards();
		const rafId = window.requestAnimationFrame(measureCards);
		const settleTimer = window.setTimeout(measureCards, 120);

		let observer: ResizeObserver | null = null;
		if (typeof ResizeObserver !== "undefined" && bentoRef.current) {
			observer = new ResizeObserver(() => {
				measureCards();
			});
			observer.observe(bentoRef.current);
		}

		window.addEventListener("resize", measureCards);
		let fontsActive = true;
		if (document.fonts?.ready) {
			document.fonts.ready.then(() => {
				if (fontsActive) measureCards();
			});
		}

		return () => {
			fontsActive = false;
			window.cancelAnimationFrame(rafId);
			window.clearTimeout(settleTimer);
			observer?.disconnect();
			window.removeEventListener("resize", measureCards);
		};
	}, [measureCards, layoutVariant]);

	// Hydrate persisted Light/Night mode preference on mount (default: Light).
	useEffect(() => {
		try {
			const stored = window.localStorage.getItem("gung-theme");
			if (stored === "dark") {
				setIsDark(true);
			} else if (stored === "light") {
				setIsDark(false);
			}
		} catch {
			// Ignore storage errors in privacy-restricted contexts
		}
	}, []);

	// Sync html `.dark` class and Dousan body canvas ground with `isDark`.
	useEffect(() => {
		const bg = isDark ? "#000000" : "#F0F0F0";
		document.documentElement.classList.toggle("dark", isDark);
		document.body.style.backgroundColor = bg;

		const rafId = window.requestAnimationFrame(() => {
			document.body.style.backgroundColor = bg;
		});

		return () => {
			window.cancelAnimationFrame(rafId);
		};
	}, [isDark]);

	// Clean up `.dark` class on unmount (so Creative mode is never polluted).
	useEffect(() => {
		return () => {
			document.documentElement.classList.remove("dark");
		};
	}, []);

	// Hydration-safe live Bali WITA (Asia/Makassar) clock.
	useEffect(() => {
		const formatter = new Intl.DateTimeFormat("en-GB", {
			timeZone: "Asia/Makassar",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		});

		const update = () => {
			const next = readBaliTime(formatter);
			setBaliTime((prev) =>
				prev && prev.time === next.time && prev.period === next.period
					? prev
					: next,
			);
		};

		update();
		const intervalId = window.setInterval(update, 1000);
		return () => {
			window.clearInterval(intervalId);
		};
	}, []);

	// Clear email copied timeout on unmount.
	useEffect(() => {
		return () => {
			if (copyTimerRef.current) {
				clearTimeout(copyTimerRef.current);
			}
		};
	}, []);

	// Reset hover repulsion whenever ProjectSheet opens.
	useEffect(() => {
		if (activeSlug !== null) {
			setHoveredCard(null);
		}
	}, [activeSlug]);

	const handleSwitchLayoutVariant = useCallback(
		(next: LayoutVariant) => {
			if (next === layoutVariant) return;
			setHoveredCard(null);
			setLayoutVariant(next);

			try {
				const url = new URL(window.location.href);
				url.searchParams.set("v", next);
				window.history.replaceState(
					window.history.state,
					"",
					`${url.pathname}${url.search}${url.hash}`,
				);
			} catch {
				// Ignore history errors in restricted frames
			}

			window.scrollTo({
				top: 0,
				behavior: reducedMotion ? "auto" : "smooth",
			});
		},
		[layoutVariant, reducedMotion],
	);

	const scrollToBento = useCallback(() => {
		bentoSectionRef.current?.scrollIntoView({
			behavior: reducedMotion ? "auto" : "smooth",
			block: "start",
		});
	}, [reducedMotion]);

	const toggleDark = useCallback(() => {
		setIsDark((prev) => {
			const next = !prev;
			try {
				window.localStorage.setItem("gung-theme", next ? "dark" : "light");
			} catch {
				// Ignore storage errors
			}
			return next;
		});
	}, []);

	const isStageLayout = layoutVariant === "stage";
	const HeroHeadingTag = isStageLayout ? "h2" : "h1";

	const projectsBySlug = useMemo(
		() => new Map(projects.map((project) => [project.slug, project])),
		[projects],
	);

	const filteredProjects = useMemo(() => {
		const list = projects.filter((project) =>
			matchesWorkFilter(project, activeFilter),
		);
		if (activeFilter === "All") {
			return [...list].sort(
				(a, b) =>
					getAllProjectsRank(a, isStageLayout) -
					getAllProjectsRank(b, isStageLayout),
			);
		}
		return list;
	}, [projects, activeFilter, isStageLayout]);

	const visibleProjects = useMemo(() => {
		if (activeFilter !== "All" || showAllMore) return filteredProjects;
		return filteredProjects.slice(0, INITIAL_MORE_LIMIT);
	}, [activeFilter, filteredProjects, showAllMore]);

	const openProjectBySlug = useCallback(
		(slug: string, adaViewId: AdaViewId = "mac-overview") => {
			if (!projectsBySlug.has(slug)) return;
			setInitialAdaViewId(adaViewId);
			setActiveSlug(slug);
		},
		[projectsBySlug],
	);

	const handleNavigateProject = useCallback((slug: string) => {
		setInitialAdaViewId("mac-overview");
		setActiveSlug(slug);
	}, []);

	const handleCloseSheet = useCallback(() => {
		setActiveSlug(null);
	}, []);

	const handleCopyEmail = useCallback(async () => {
		try {
			await navigator.clipboard.writeText("guefef17@gmail.com");
		} catch {
			const input = document.createElement("textarea");
			input.value = "guefef17@gmail.com";
			input.style.position = "fixed";
			input.style.opacity = "0";
			document.body.appendChild(input);
			input.select();
			document.execCommand("copy");
			document.body.removeChild(input);
		}
		setCopiedEmail(true);
		if (copyTimerRef.current) {
			clearTimeout(copyTimerRef.current);
		}
		copyTimerRef.current = setTimeout(() => {
			setCopiedEmail(false);
		}, 2000);
	}, []);

	const getRepulsionOffset = (id: BentoCardId): { x: number; y: number } => {
		if (
			!isDesktop ||
			reducedMotion ||
			!entranceDone ||
			!hoveredCard ||
			hoveredCard === id
		) {
			return { x: 0, y: 0 };
		}

		const source = cardCentersRef.current[hoveredCard];
		const target = cardCentersRef.current[id];
		if (!source || !target) return { x: 0, y: 0 };

		const dx = target.cx - source.cx;
		const dy = target.cy - source.cy;
		const dist = Math.hypot(dx, dy);
		if (dist < 1) return { x: 0, y: 0 };

		const mag = Math.min(5000 / dist, 30);
		return {
			x: (dx / dist) * mag,
			y: (dy / dist) * mag,
		};
	};

	const handleCardEnter = useCallback(
		(id: BentoCardId) => {
			if (!isDesktop) return;
			if (!cardCentersRef.current[id]) {
				measureCards();
			}
			setHoveredCard(id);
		},
		[isDesktop, measureCards],
	);

	const handleCardLeave = useCallback((id: BentoCardId) => {
		setHoveredCard((current) => (current === id ? null : current));
	}, []);

	const handleBentoGridLeave = useCallback(() => {
		setHoveredCard(null);
	}, []);

	const sectionRevealProps = {
		initial: reducedMotion ? (false as const) : { opacity: 0, y: 24 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.15 },
		transition: reducedMotion
			? { duration: 0 }
			: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
	};

	const moreCardMotionProps = {
		whileHover: reducedMotion ? undefined : { y: -4 },
		whileTap: reducedMotion ? undefined : { scale: 0.98 },
		transition: {
			type: "spring" as const,
			stiffness: 320,
			damping: 24,
		},
	};

	return (
		<>
			<main
				id="main-content"
				tabIndex={-1}
				className="min-h-svh overflow-x-clip bg-[#F0F0F0] font-jakarta text-[#121212] antialiased transition-colors duration-300 focus:outline-none dark:bg-[#000000] dark:text-white"
			>
				<motion.div
					aria-hidden={activeSlug !== null}
					animate={
						activeSlug
							? { scale: reducedMotion ? 1 : 0.98, opacity: 0.4 }
							: { scale: 1, opacity: 1 }
					}
					transition={
						reducedMotion
							? { duration: 0 }
							: { type: "spring", stiffness: 300, damping: 30 }
					}
					className={activeSlug ? "pointer-events-none" : undefined}
				>
					{/* Whisper-minimal Mobile Top Row (< 1024px only; zero desktop navbar) */}
					<header className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 pt-5 pb-2 sm:px-8 lg:hidden">
						<a
							href="#mobile-home"
							className="inline-flex min-h-10 items-center gap-2 text-[#121212] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:text-white"
						>
							<GfMark className="h-5 w-8 shrink-0 sm:h-6 sm:w-10" />
							<span className="text-[14px] font-semibold tracking-[-0.02em] sm:hidden">
								Gung
							</span>
							<span className="hidden text-[15px] font-semibold tracking-[-0.02em] sm:inline">
								Gung Febrian
							</span>
						</a>

						<div className="flex items-center gap-2">
							<GlassPill
								as="div"
								className="h-9 bg-white/65 dark:bg-[#141414]/80"
								contentClassName="flex h-full items-center gap-0.5 p-0.5"
							>
								<div
									role="group"
									aria-label="Compare layout versions"
									className="flex h-full items-center gap-0.5"
								>
									{LAYOUT_VARIANT_OPTIONS.map((option) => {
										const isActive = layoutVariant === option.id;
										return (
											<button
												key={option.id}
												type="button"
												aria-pressed={isActive}
												onClick={() => handleSwitchLayoutVariant(option.id)}
												className={`relative flex h-8 cursor-pointer items-center justify-center rounded-full px-2.5 text-[11px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
													isActive
														? "text-white dark:text-[#121212]"
														: "text-[#121212]/70 hover:text-[#121212] dark:text-white/70 dark:hover:text-white"
												}`}
											>
												{isActive && (
													<motion.span
														layoutId="mobileLayoutVariantPill"
														aria-hidden="true"
														className="absolute inset-0 rounded-full bg-[#121212] dark:bg-white"
														transition={
															reducedMotion
																? { duration: 0 }
																: {
																		type: "spring",
																		stiffness: 420,
																		damping: 32,
																  }
														}
													/>
												)}
												<span className="relative z-10">{option.label}</span>
											</button>
										);
									})}
								</div>
							</GlassPill>

							<GlassPill
								as="button"
								type="button"
								onClick={toggleDark}
								ariaLabel={
									isDark ? "Switch to light mode" : "Switch to night mode"
								}
								ariaPressed={isDark}
								className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
								contentClassName="flex items-center justify-center"
							>
								<AnimatePresence mode="wait" initial={false}>
									{isDark ? (
										<motion.span
											key="mobile-theme-sun"
											initial={
												reducedMotion
													? false
													: { rotate: -90, opacity: 0, scale: 0.7 }
											}
											animate={{ rotate: 0, opacity: 1, scale: 1 }}
											exit={
												reducedMotion
													? undefined
													: { rotate: 90, opacity: 0, scale: 0.7 }
											}
											transition={{ duration: 0.2 }}
											className="flex items-center justify-center"
										>
											<Sun
												className="h-4 w-4"
												strokeWidth={1.75}
												aria-hidden="true"
											/>
										</motion.span>
									) : (
										<motion.span
											key="mobile-theme-moon"
											initial={
												reducedMotion
													? false
													: { rotate: 90, opacity: 0, scale: 0.7 }
											}
											animate={{ rotate: 0, opacity: 1, scale: 1 }}
											exit={
												reducedMotion
													? undefined
													: { rotate: -90, opacity: 0, scale: 0.7 }
											}
											transition={{ duration: 0.2 }}
											className="flex items-center justify-center"
										>
											<Moon
												className="h-4 w-4"
												strokeWidth={1.75}
												aria-hidden="true"
											/>
										</motion.span>
									)}
								</AnimatePresence>
							</GlassPill>
						</div>
					</header>

					{/* Version B Full-Screen Stage Opening (100svh) */}
					{isStageLayout && (
						<div id="mobile-home" className="scroll-mt-6">
							<SenbuzyHeroStage
								isDark={isDark}
								hasCustomModel={hasCustom3dModel}
								onToggleDark={toggleDark}
								onScrollToWork={scrollToBento}
							/>
						</div>
					)}

					{/* Borderless 3-Column Dousan Bento Grid */}
					<section
						ref={bentoSectionRef}
						aria-label="Featured work and introduction"
						className={`mx-auto max-w-[1440px] scroll-mt-4 px-4 sm:px-8 lg:px-12 ${
							isStageLayout ? "pt-4 lg:pt-6" : "pt-4 lg:pt-8"
						}`}
					>
						<div
							ref={bentoRef}
							onPointerLeave={handleBentoGridLeave}
							className="relative grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-8"
						>
							{/* COLUMN 1 (Left — AdaPenyu iOS + WordCatch Vision Plate + Dodoro Titanium iPhone) */}
							<div className="flex min-w-0 flex-col gap-6 lg:gap-8">
								{/* 1. AdaPenyu iOS */}
								<BentoPhysicsItem
									id="ada-ios"
									clickable
									isHovered={hoveredCard === "ada-ios"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("ada-ios")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
								>
									<button
										type="button"
										onClick={() => openProjectBySlug("ada-penyu", "ios-match")}
										className={BENTO_BUTTON_BASE}
									>
										<span className="pointer-events-none absolute right-8 top-8 z-20">
											<GlassPill
												as="span"
												contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
											>
												<span
													aria-hidden="true"
													className="h-2 w-2 shrink-0 rounded-full bg-[#3DDC84]"
												/>
												<span>Nikoi trial</span>
											</GlassPill>
										</span>

										<span className="relative flex min-h-[340px] w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#F3F3F3] px-4 pb-4 pt-12 dark:bg-[#141414] lg:min-h-[372px]">
											<span className="relative block h-[296px] w-full max-w-[200px] transition-transform duration-300 group-hover:-translate-y-1 lg:h-[324px] lg:max-w-[216px]">
												<Image
													src="/images/projects/ada-penyu/ios-match.webp"
													alt="AdaPenyu iOS sea turtle facial-scale verification on iPhone"
													fill
													priority
													sizes="(max-width: 1024px) 60vw, 240px"
													className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.18)]"
												/>
											</span>
										</span>

										<span className="mt-4 block min-w-0">
											<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
												AdaPenyu
											</span>
											<span className="mt-1 block truncate text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
												Turtle face ID for iOS.
											</span>
										</span>
									</button>
								</BentoPhysicsItem>

								{/* 2. WordCatch — Sleek Space-Black iPad Landscape Vision Placeholder */}
								<BentoPhysicsItem
									id="wordcatch"
									clickable
									isHovered={hoveredCard === "wordcatch"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("wordcatch")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
								>
									<button
										type="button"
										onClick={() => openProjectBySlug("word-catch")}
										className={BENTO_BUTTON_BASE}
									>
										<span className="pointer-events-none absolute right-8 top-8 z-20">
											<GlassPill
												as="span"
												contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
											>
												<VisionMark className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
												<span>60 FPS</span>
											</GlassPill>
										</span>

										<span className="flex min-h-[224px] w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#F3F3F3] px-4 pb-4 pt-12 dark:bg-[#141414]">
											<span className="relative block aspect-[16/10] w-full max-w-[316px] rounded-[22px] bg-[#1C1C1E] p-[7px] shadow-[0_18px_34px_-12px_rgba(0,0,0,0.34)] ring-1 ring-black/20 transition-transform duration-300 group-hover:scale-[1.015] dark:bg-[#222225] dark:ring-white/15">
												<span
													aria-hidden="true"
													className="absolute left-1/2 top-[3px] z-10 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-[#3A3A3C]"
												/>
												<span className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[15px] bg-[#0E1014] bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:20px_20px] px-4 text-center">
													<span
														aria-hidden="true"
														className="pointer-events-none absolute inset-0"
														style={{
															background:
																"radial-gradient(circle at 50% 44%, rgba(0, 113, 227, 0.22), transparent 64%)",
														}}
													/>
													<span
														aria-hidden="true"
														className="pointer-events-none absolute inset-3 rounded-lg border border-dashed border-white/[0.08]"
													/>
													<span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] text-white ring-1 ring-white/15 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
														<VisionMark className="h-5 w-5 text-white" />
														<span
															aria-hidden="true"
															className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#60A5FA]"
														/>
													</span>
													<span className="relative block text-[11px] font-medium leading-none tracking-[-0.01em] text-white/85">
														Apple Vision · 60 FPS
													</span>
													<span className="relative inline-flex items-center rounded-full bg-white/[0.07] px-2.5 py-1 text-[10px] font-medium leading-none text-white/55 ring-1 ring-white/10">
														Preview coming
													</span>
												</span>
											</span>
										</span>

										<span className="mt-4 block min-w-0">
											<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
												WordCatch
											</span>
											<span className="mt-1 block truncate text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
												Hand-tracking iOS game.
											</span>
										</span>
									</button>
								</BentoPhysicsItem>

								{/* 3. Dodoro — Titanium iPhone 16 Pro with Circular Pomodoro Dial Ring */}
								<BentoPhysicsItem
									id="dodoro"
									clickable
									isHovered={hoveredCard === "dodoro"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("dodoro")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
									className="flex-1"
								>
									<button
										type="button"
										onClick={() => openProjectBySlug("dodoro")}
										className={BENTO_BUTTON_BASE}
									>
										<span className="pointer-events-none absolute right-8 top-8 z-20">
											<GlassPill
												as="span"
												contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
											>
												<SwiftUIMark className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
												<span>SwiftUI</span>
											</GlassPill>
										</span>

										<span className="flex min-h-[268px] w-full flex-1 items-end justify-center overflow-hidden rounded-2xl bg-[#F3F3F3] px-4 pt-12 dark:bg-[#141414]">
											<span className="block w-full max-w-[260px] rounded-t-[34px] bg-gradient-to-b from-[#3A3A3D] via-[#222224] to-[#1A1A1C] p-[7px] pb-0 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.32)] ring-1 ring-black/20 transition-transform duration-300 group-hover:-translate-y-1 dark:from-[#424246] dark:via-[#262629] dark:to-[#18181A] dark:ring-white/15">
												<span className="flex w-full flex-col items-center rounded-t-[27px] bg-[#FAF8F4] px-4 pb-5 pt-3 text-[#121212] transition-colors duration-300 dark:bg-[#191817] dark:text-[#FAF8F4]">
													<span
														aria-hidden="true"
														className="block h-[14px] w-[62px] shrink-0 rounded-full bg-[#121212] dark:bg-black"
													/>

													<span className="mt-2.5 flex w-full items-center justify-between text-[10px] font-medium text-[#78716C] dark:text-[#A8A29E]">
														<span>Focus</span>
														<span className="tabular-nums">25 min</span>
													</span>

													<span className="relative mt-2.5 flex h-[92px] w-[92px] items-center justify-center">
														<svg
															viewBox="0 0 100 100"
															aria-hidden="true"
															className="absolute inset-0 h-full w-full -rotate-90"
														>
															<title>Focus timer progress ring</title>
															<circle
																cx={50}
																cy={50}
																r={44}
																fill="none"
																strokeWidth={3.5}
																className="stroke-black/[0.08] dark:stroke-white/[0.11]"
															/>
															<circle
																cx={50}
																cy={50}
																r={44}
																fill="none"
																strokeWidth={3.75}
																strokeLinecap="round"
																strokeDasharray="276.46"
																strokeDashoffset="76"
																className="stroke-[#EA580C] dark:stroke-[#FB923C]"
															/>
														</svg>
														<span className="relative block h-[60px] w-[60px] overflow-hidden rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.1)] ring-1 ring-black/[0.06] dark:ring-white/15">
															<Image
																src="/images/projects/dodoro-icon.png"
																alt="Dodoro spin-wheel focus timer icon"
																fill
																sizes="60px"
																className="object-cover"
															/>
														</span>
													</span>

													<span className="mt-3 block text-[28px] font-semibold leading-none tracking-[-0.035em] text-[#121212] tabular-nums dark:text-[#FAF8F4]">
														25:00
													</span>

													<span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#121212] px-4 py-2 text-[11px] font-semibold leading-none text-white shadow-sm dark:bg-[#FAF8F4] dark:text-[#121212]">
														<span
															aria-hidden="true"
															className="h-1.5 w-1.5 rounded-full bg-[#FB923C] dark:bg-[#EA580C]"
														/>
														<span>Start Focus</span>
													</span>
												</span>
											</span>
										</span>

										<span className="mt-4 block min-w-0">
											<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
												Dodoro
											</span>
											<span className="mt-1 block truncate text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
												Spin-wheel focus timer.
											</span>
										</span>
									</button>
								</BentoPhysicsItem>
							</div>

							{/* COLUMN 2 (Center — Version A: 3D Bust + Hero + Press + Spam; Version B: Hero + Press + VirtualButton + Spam) */}
							<div className="order-first flex min-w-0 flex-col gap-6 lg:order-none lg:gap-8">
								{/* 1. 3D Gung Bust (Version A only; omitted in Version B to avoid duplicating Stage bust) */}
								{!isStageLayout && (
									<BentoPhysicsItem
										id="bust-3d"
										domId="mobile-home"
										clickable={false}
										hoverScale={false}
										isHovered={hoveredCard === "bust-3d"}
										isDesktop={isDesktop}
										reducedMotion={reducedMotion}
										entranceDone={entranceDone}
										offset={getRepulsionOffset("bust-3d")}
										onEnter={handleCardEnter}
										onLeave={handleCardLeave}
										className="h-[304px] w-full scroll-mt-6 sm:h-[320px]"
									>
										<Gung3DBust
											variant="card"
											isDark={isDark}
											hasCustomModel={hasCustom3dModel}
											onOpenAdaPenyu={() =>
												openProjectBySlug("ada-penyu", "mac-overview")
											}
										/>
									</BentoPhysicsItem>
								)}

								{/* 2. Borderless Kinetic Hero directly on canvas */}
								<BentoPhysicsItem
									id="hero"
									clickable={false}
									hoverScale={false}
									isHovered={hoveredCard === "hero"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("hero")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
								>
									<div
										className={`px-1 ${
											isStageLayout ? "py-3 lg:py-4" : "py-4 lg:py-5"
										}`}
									>
										<GfMark className="mb-4 hidden h-6 w-10 text-[#121212] dark:text-white lg:block" />

										<HeroHeadingTag className="text-[36px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#121212] dark:text-white sm:text-[42px] lg:text-[42px] xl:text-[44px]">
											{!isStageLayout && (
												<>
													Hi, I’m Gung.
													<br />
												</>
											)}
											I build{" "}
											<KineticIosAppsWord
												isDark={isDark}
												reducedMotion={reducedMotion}
											/>
											<br />
											and <KineticVisionWord reducedMotion={reducedMotion} />{" "}
											systems.
										</HeroHeadingTag>

										<div className="mt-4 flex flex-wrap items-center gap-2 text-[14px] font-medium text-[#666666] dark:text-[#9E9E9E]">
											<span>Alumnus</span>
											<span className="inline-flex -rotate-2 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold leading-none text-[#121212] shadow-sm ring-1 ring-black/[0.06] dark:bg-[#1E1E1E] dark:text-white dark:ring-white/10">
												<AppleMark className="h-3.5 w-3.5 shrink-0" />
												<span>Apple Academy</span>
											</span>
											<span className="inline-flex rotate-2 items-center gap-1.5 rounded-full bg-[#AABFFF] px-3 py-1 text-[13px] font-semibold leading-none text-[#121212] shadow-sm">
												<ItsEmblem className="h-3.5 w-3.5 shrink-0" />
												<span>ITS</span>
											</span>
										</div>

										<div className="mt-5 flex flex-wrap items-center gap-2">
											<GlassPill
												as="button"
												type="button"
												onClick={handleCopyEmail}
												ariaLabel={
													copiedEmail
														? "Email copied to clipboard"
														: "Copy email address guefef17@gmail.com"
												}
												className="h-11 sm:h-12"
												contentClassName="px-3 text-[12px] font-medium sm:px-4 sm:text-[13px]"
											>
												<AnimatePresence mode="popLayout" initial={false}>
													{copiedEmail ? (
														<motion.span
															key="hero-copied"
															initial={
																reducedMotion ? false : { opacity: 0, y: 8 }
															}
															animate={{ opacity: 1, y: 0 }}
															exit={
																reducedMotion
																	? undefined
																	: { opacity: 0, y: -8 }
															}
															transition={{ duration: 0.18 }}
															className="inline-flex items-center gap-1.5 whitespace-nowrap"
														>
															<Check
																className="h-3.5 w-3.5 shrink-0"
																strokeWidth={2}
																aria-hidden="true"
															/>
															<span>Copied!</span>
														</motion.span>
													) : (
														<motion.span
															key="hero-copy"
															initial={
																reducedMotion ? false : { opacity: 0, y: 8 }
															}
															animate={{ opacity: 1, y: 0 }}
															exit={
																reducedMotion
																	? undefined
																	: { opacity: 0, y: -8 }
															}
															transition={{ duration: 0.18 }}
															className="inline-flex items-center gap-1.5 whitespace-nowrap"
														>
															<Mail
																className="h-3.5 w-3.5 shrink-0"
																strokeWidth={1.75}
																aria-hidden="true"
															/>
															<span>Copy email</span>
														</motion.span>
													)}
												</AnimatePresence>
											</GlassPill>

											<GlassPill
												as="a"
												href="https://github.com/gungfebrian"
												target="_blank"
												rel="noopener noreferrer"
												ariaLabel="GitHub profile"
												className="h-11 sm:h-12"
												contentClassName="gap-1.5 px-3 text-[12px] font-medium whitespace-nowrap sm:px-4 sm:text-[13px]"
											>
												<GitHubMark className="h-3.5 w-3.5 shrink-0" />
												<span>GitHub</span>
												<span aria-hidden="true" className="opacity-60">
													↗
												</span>
											</GlassPill>

											<GlassPill
												as="a"
												href="https://www.adapenyu.com"
												target="_blank"
												rel="noopener noreferrer"
												ariaLabel="AdaPenyu website"
												className="h-11 sm:h-12"
												contentClassName="gap-1 px-3 text-[12px] font-medium whitespace-nowrap sm:px-4 sm:text-[13px]"
											>
												<span>adapenyu.com</span>
												<span aria-hidden="true" className="opacity-60">
													↗
												</span>
											</GlassPill>
										</div>
									</div>
								</BentoPhysicsItem>

								{/* 3. Inverted Press Card */}
								<BentoPhysicsItem
									id="press"
									clickable={false}
									isHovered={hoveredCard === "press"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("press")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
								>
									<div className="rounded-3xl bg-[#121212] p-6 text-white ring-1 ring-black/10 transition-colors duration-300 dark:bg-white dark:text-[#121212] dark:ring-white/10 lg:rounded-[32px]">
										<div className="flex items-center justify-between gap-2">
											<span className="text-[15px] font-semibold tracking-[-0.02em]">
												AdaPenyu · Press
											</span>
											<span className="text-[13px] font-medium tabular-nums opacity-60">
												2026
											</span>
										</div>

										<div className="mt-4 flex flex-wrap items-center gap-2">
											{ADA_PENYU_SPOTLIGHT.press.map((item, idx) =>
												idx === 0 ? (
													<GlassPill
														key={item.href}
														as="a"
														href={item.href}
														target="_blank"
														rel="noopener noreferrer"
														tint="green"
														ariaLabel={`${item.outlet}: ${item.title}`}
														contentClassName="gap-1 px-3 py-2 text-[12px] font-semibold leading-none whitespace-nowrap"
													>
														<span>{item.outlet}</span>
														<span aria-hidden="true">↗</span>
													</GlassPill>
												) : (
													<a
														key={item.href}
														href={item.href}
														target="_blank"
														rel="noopener noreferrer"
														aria-label={`${item.outlet}: ${item.title}`}
														className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white/10 px-3 py-2 text-[12px] font-medium leading-none text-white/90 ring-1 ring-white/15 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-black/[0.06] dark:text-[#121212] dark:ring-black/10 dark:hover:bg-black/10"
													>
														<span>{item.outlet}</span>
														<span aria-hidden="true">↗</span>
													</a>
												),
											)}
										</div>
									</div>
								</BentoPhysicsItem>

								{/* 3b. VirtualButton — Version B Col 2 Dieter-Rams BLE Trigger Plate */}
								{isStageLayout && (
									<BentoPhysicsItem
										id="virtual"
										clickable
										isHovered={hoveredCard === "virtual"}
										isDesktop={isDesktop}
										reducedMotion={reducedMotion}
										entranceDone={entranceDone}
										offset={getRepulsionOffset("virtual")}
										onEnter={handleCardEnter}
										onLeave={handleCardLeave}
									>
										<button
											type="button"
											onClick={() => openProjectBySlug("virtual-button")}
											className={BENTO_BUTTON_BASE}
										>
											<span className="pointer-events-none absolute right-8 top-8 z-20">
												<GlassPill
													as="span"
													contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
												>
													<BluetoothMark className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
													<span>CoreBLE</span>
												</GlassPill>
											</span>

											<VirtualButtonStudioPlate />

											<span className="mt-4 block min-w-0">
												<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
													VirtualButton
												</span>
												<span className="mt-1 block truncate text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
													iOS BLE controller for ESP32.
												</span>
											</span>
										</button>
									</BentoPhysicsItem>
								)}

								{/* 4. On-Device Spam Check (flex-1 so Col 2 aligns with Col 1 & Col 3) */}
								<BentoPhysicsItem
									id="spam"
									clickable
									isHovered={hoveredCard === "spam"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("spam")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
									className="flex-1"
								>
									<button
										type="button"
										onClick={() => openProjectBySlug("on-device-spam-check")}
										className={BENTO_BUTTON_BASE}
									>
										<span className="pointer-events-none absolute right-8 top-8 z-20">
											<GlassPill
												as="span"
												contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
											>
												<CoreMLMark className="h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
												<span>Core ML</span>
											</GlassPill>
										</span>

										<span className="flex min-h-[268px] w-full flex-1 items-end justify-center overflow-hidden rounded-2xl bg-[#F3F3F3] px-3 pt-12 dark:bg-[#141414] sm:px-4">
											<span className="block w-full max-w-[272px] rounded-t-[34px] bg-gradient-to-b from-[#3A3A3D] via-[#222224] to-[#1A1A1C] p-[7px] pb-0 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.32)] ring-1 ring-black/20 transition-transform duration-300 group-hover:-translate-y-1 dark:from-[#424246] dark:via-[#262629] dark:to-[#18181A] dark:ring-white/15">
												<span className="flex w-full flex-col rounded-t-[27px] bg-[#F3F3F3] px-3 pb-4 pt-3 dark:bg-[#1C1C1E] sm:px-4">
													<span
														aria-hidden="true"
														className="mx-auto block h-[14px] w-[62px] shrink-0 rounded-full bg-[#121212] dark:bg-black"
													/>

													<span className="mt-4 flex items-center justify-between gap-2">
														<span className="flex min-w-0 items-center gap-2">
															<span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-black/[0.06]">
																<Image
																	src="/images/projects/spam-check-hero.png"
																	alt="SMS Guard app icon"
																	fill
																	sizes="32px"
																	className="object-contain p-1"
																/>
															</span>
															<span className="min-w-0">
																<span className="block whitespace-nowrap text-[12px] font-semibold leading-[1.2] text-[#121212] dark:text-white">
																	SMS Guard
																</span>
																<span className="block whitespace-nowrap text-[10px] leading-[1.25] text-[#666666] dark:text-[#9E9E9E] sm:text-[11px]">
																	Core ML · 0 KB sent
																</span>
															</span>
														</span>

														<span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-semibold leading-none text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#141414] dark:text-white dark:ring-white/10 sm:text-[11px]">
															<span
																aria-hidden="true"
																className="h-2 w-2 rounded-full bg-[#3DDC84]"
															/>
															<span>Local</span>
														</span>
													</span>

													<span className="mt-3 flex flex-col gap-2">
														<span className="flex flex-col rounded-xl bg-white p-3 ring-1 ring-black/[0.05] dark:bg-[#141414] dark:ring-white/10">
															<span className="block text-[11px] leading-[1.35] text-[#666666] dark:text-[#9E9E9E]">
																“Claim urgent reward link now”
															</span>
															<span className="mt-2 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-2 dark:border-white/10">
																<span className="text-[11px] font-semibold text-[#121212] dark:text-white">
																	Spam Filtered
																</span>
																<span className="rounded-full bg-[#F3F3F3] px-2 py-1 text-[11px] font-semibold leading-none text-[#121212] tabular-nums dark:bg-[#222222] dark:text-white">
																	97.7%
																</span>
															</span>
														</span>

														<span className="flex flex-col rounded-xl bg-white p-3 ring-1 ring-black/[0.05] dark:bg-[#141414] dark:ring-white/10">
															<span className="block text-[11px] leading-[1.35] text-[#666666] dark:text-[#9E9E9E]">
																“BCA OTP 492104 — do not share”
															</span>
															<span className="mt-2 flex items-center justify-between gap-2 border-t border-black/[0.06] pt-2 dark:border-white/10">
																<span className="text-[11px] font-semibold text-[#121212] dark:text-white">
																	Inbox Allowed
																</span>
																<span className="rounded-full bg-[#3DDC84]/20 px-2 py-1 text-[11px] font-semibold leading-none text-[#15803D] dark:text-[#4ADE80]">
																	Safe
																</span>
															</span>
														</span>
													</span>
												</span>
											</span>
										</span>

										<span className="mt-4 block min-w-0">
											<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
												Spam Check
											</span>
											<span className="mt-1 block truncate text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
												97.7% offline Core ML filter.
											</span>
										</span>
									</button>
								</BentoPhysicsItem>
							</div>

							{/* COLUMN 3 (Right — Night Mode + AdaPenyu Mac + Botcil/Buddy + Compact Bali Live) */}
							<div className="flex min-w-0 flex-col gap-6 lg:gap-8">
								{/* 1. Night Mode Switch */}
								<BentoPhysicsItem
									id="darkmode"
									clickable={false}
									isHovered={hoveredCard === "darkmode"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("darkmode")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
									innerClassName="rounded-3xl ring-1 ring-black/[0.05] dark:ring-white/10 lg:rounded-[32px]"
								>
									<DarkModeCard isDark={isDark} onToggle={toggleDark} />
								</BentoPhysicsItem>

								{/* 2. AdaPenyu for Mac */}
								<BentoPhysicsItem
									id="ada-mac"
									clickable
									isHovered={hoveredCard === "ada-mac"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("ada-mac")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
								>
									<button
										type="button"
										onClick={() =>
											openProjectBySlug("ada-penyu", "mac-overview")
										}
										className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl bg-[#121212] p-6 text-left text-white ring-1 ring-black/15 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#161616] dark:ring-white/10 lg:rounded-[32px]"
									>
										<span
											aria-hidden="true"
											className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#3DDC84]/15 blur-3xl"
										/>

										<span className="pointer-events-none absolute right-6 top-6 z-20">
											<GlassPill
												as="span"
												tint="dark"
												contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
											>
												<span
													aria-hidden="true"
													className="h-2 w-2 shrink-0 rounded-full bg-[#3DDC84]"
												/>
												<span>233 tests</span>
											</GlassPill>
										</span>

										<span className="relative flex min-h-[256px] w-full flex-1 items-center justify-center pt-10 lg:min-h-[280px]">
											<span className="relative block aspect-[16/10] w-full transition-transform duration-300 group-hover:-translate-y-1">
												<Image
													src="/images/projects/ada-penyu/mac-overview.webp"
													alt="AdaPenyu for Mac analytics workspace on MacBook Pro"
													fill
													priority
													sizes="(max-width: 1024px) 92vw, 400px"
													className="object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.6)]"
												/>
											</span>
										</span>

										<span className="relative z-10 mt-4 block min-w-0">
											<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
												AdaPenyu for Mac
											</span>
											<span className="mt-1 block truncate text-[14px] leading-[1.4] text-white/65">
												SwiftUI, MapKit H3 &amp; I3S.
											</span>
										</span>
									</button>
								</BentoPhysicsItem>

								{/* 3. Botcil / Buddy (PROMOTED to Main Bento — flex-1 aligns all 3 columns) */}
								<BentoPhysicsItem
									id="botcil"
									clickable
									isHovered={hoveredCard === "botcil"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("botcil")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
									className="flex-1"
								>
									<button
										type="button"
										onClick={() => openProjectBySlug("botcil-buddy")}
										className={BENTO_BUTTON_BASE}
									>
										<span className="pointer-events-none absolute right-8 top-8 z-20">
											<GlassPill
												as="span"
												tint="dark"
												contentClassName="gap-2 px-3 py-2 text-[12px] font-medium leading-none"
											>
												<Esp32Mark className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
												<span>ESP32 · macOS</span>
											</GlassPill>
										</span>

										<span className="relative flex min-h-[268px] w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#18181B] ring-1 ring-black/10 dark:bg-[#141416] dark:ring-white/10">
											<Image
												src="/images/projects/ROVER2.png"
												alt="Botcil / Buddy AI desk companion robot on dark studio mat"
												fill
												sizes="(max-width: 1024px) 92vw, 400px"
												className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
											/>
										</span>

										<span className="mt-4 block min-w-0">
											<span className="block truncate text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
												Botcil / Buddy
											</span>
											<span className="mt-1 block truncate text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
												AI desk companion robot.
											</span>
										</span>
									</button>
								</BentoPhysicsItem>

								{/* 4. Compact 1-Row Bali Live Status Card */}
								<BentoPhysicsItem
									id="bali-live"
									clickable={false}
									isHovered={hoveredCard === "bali-live"}
									isDesktop={isDesktop}
									reducedMotion={reducedMotion}
									entranceDone={entranceDone}
									offset={getRepulsionOffset("bali-live")}
									onEnter={handleCardEnter}
									onLeave={handleCardLeave}
								>
									<div className="flex min-h-[92px] items-center justify-between gap-4 rounded-3xl bg-white px-6 py-5 ring-1 ring-black/[0.05] transition-colors duration-300 dark:bg-[#161616] dark:ring-white/10 lg:rounded-[32px]">
										<div className="flex min-w-0 items-center gap-3">
											<span className="relative flex h-2 w-2 shrink-0">
												<span
													aria-hidden="true"
													className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3DDC84] opacity-75 motion-reduce:animate-none"
												/>
												<span
													aria-hidden="true"
													className="relative inline-flex h-2 w-2 rounded-full bg-[#3DDC84]"
												/>
											</span>
											<div className="min-w-0">
												<p className="truncate text-[15px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
													Bali, Indonesia
												</p>
												<p className="mt-1 truncate text-[12px] leading-[1.2] text-[#666666] dark:text-[#9E9E9E]">
													WITA · UTC+8
												</p>
											</div>
										</div>

										<p
											className="shrink-0 whitespace-nowrap text-[20px] font-semibold leading-none tracking-[-0.03em] text-[#121212] tabular-nums dark:text-white"
											suppressHydrationWarning
										>
											{baliTime ? baliTime.time : "--:--"}
											<span className="ml-1 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
												{baliTime ? baliTime.period : "WITA"}
											</span>
										</p>
									</div>
								</BentoPhysicsItem>
							</div>
						</div>
					</section>

					{/* Lower Band 1 — Compact More Projects Shelf */}
					<motion.section
						id="mobile-projects"
						aria-labelledby="more-projects-heading"
						className="mx-auto mt-14 max-w-[1440px] scroll-mt-6 px-4 sm:px-8 lg:mt-16 lg:px-12"
						{...sectionRevealProps}
					>
						<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
							<h2
								id="more-projects-heading"
								className="text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#121212] dark:text-white sm:text-[32px]"
							>
								{activeFilter === "All" ? "More projects" : activeFilter}
							</h2>

							<div
								role="group"
								aria-label="Filter projects by discipline"
								className="flex flex-wrap items-center gap-2"
							>
								{WORK_FILTERS.map((option) => {
									const isActive = activeFilter === option;
									return (
										<button
											key={option}
											type="button"
											aria-pressed={isActive}
											onClick={() => setActiveFilter(option)}
											className={`inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
												isActive
													? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
													: "bg-white text-[#666666] ring-1 ring-black/[0.05] hover:text-[#121212] dark:bg-[#161616] dark:text-[#9E9E9E] dark:ring-white/10 dark:hover:text-white"
											}`}
										>
											{option}
										</button>
									);
								})}
							</div>
						</div>

						<div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
							{visibleProjects.map((project) => (
								<motion.button
									key={project.slug}
									type="button"
									onClick={() => openProjectBySlug(project.slug)}
									{...moreCardMotionProps}
									className="group flex min-w-0 cursor-pointer flex-col rounded-3xl bg-white p-4 text-left ring-1 ring-black/[0.05] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#161616] dark:ring-white/10 lg:rounded-[32px]"
								>
									<span className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl">
										<ProjectPlaceholderVisual project={project} />
									</span>

									<span className="mt-3 flex w-full items-center justify-between gap-2 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
										<span className="truncate">
											{project.platform || primaryDiscipline(project)}
										</span>
										<span className="shrink-0 tabular-nums">
											{catalogYear(project)}
										</span>
									</span>

									<span className="mt-2 block truncate text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#121212] dark:text-white">
										{project.title}
									</span>

									{(project.teaser || project.description) && (
										<span className="mt-1 block truncate text-[14px] leading-[1.45] text-[#666666] dark:text-[#9E9E9E]">
											{project.teaser || project.description}
										</span>
									)}
								</motion.button>
							))}
						</div>

						{activeFilter === "All" &&
							filteredProjects.length > INITIAL_MORE_LIMIT && (
								<div className="mt-6 flex justify-center">
									<GlassPill
										as="button"
										type="button"
										onClick={() => setShowAllMore((prev) => !prev)}
										className="h-12"
										contentClassName="px-6 text-[14px] font-medium"
									>
										{showAllMore
											? "Show fewer"
											: `Show all projects (${projects.length})`}
									</GlassPill>
								</div>
							)}
					</motion.section>

					{/* Lower Band 2 — Scroll-Linked Experience Timeline */}
					<motion.section
						id="mobile-experience"
						aria-labelledby="experience-heading"
						className="mx-auto mt-14 max-w-[1440px] scroll-mt-6 border-t border-black/[0.06] px-4 pt-10 dark:border-white/10 sm:px-8 lg:mt-16 lg:px-12 lg:pt-12"
						{...sectionRevealProps}
					>
						<h2
							id="experience-heading"
							className="text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#121212] dark:text-white sm:text-[32px]"
						>
							Experience.
						</h2>

						<div className="mt-6">
							<div className="hidden pb-3 pl-6 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E] sm:pl-8 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,0.7fr)] lg:gap-6">
								<span>Position</span>
								<span>Years</span>
								<span>Focus</span>
								<span>Location</span>
							</div>

							<div ref={timelineRef} className="relative pl-6 sm:pl-8">
								<span
									aria-hidden="true"
									className="absolute bottom-9 left-2 top-9 w-[2px] rounded-full bg-black/10 dark:bg-white/10"
								/>
								<motion.span
									aria-hidden="true"
									style={{ scaleY: reducedMotion ? 1 : railScaleY }}
									className="absolute bottom-9 left-2 top-9 w-[2px] origin-top rounded-full bg-[#121212] dark:bg-white"
								/>

								<ul className="divide-y divide-black/[0.06] border-t border-black/[0.06] dark:divide-white/10 dark:border-white/10">
									{SIMPLE_EXPERIENCE.map((entry, idx) => (
										<motion.li
											key={`${entry.role}-${entry.org}`}
											initial={reducedMotion ? false : { opacity: 0, y: 20 }}
											whileInView={{ opacity: 1, y: 0 }}
											viewport={{ once: true, amount: 0.25 }}
											transition={
												reducedMotion
													? { duration: 0 }
													: {
															duration: 0.5,
															delay: idx * 0.05,
															ease: [0.16, 1, 0.3, 1],
													  }
											}
											className="relative grid grid-cols-1 gap-2 py-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,0.7fr)] lg:items-center lg:gap-6 lg:py-5"
										>
											<span
												aria-hidden="true"
												className="absolute -left-[19px] top-6 h-2 w-2 rounded-full bg-[#121212] ring-4 ring-[#F0F0F0] dark:bg-white dark:ring-[#000000] sm:-left-[27px] lg:top-1/2 lg:-translate-y-1/2"
											/>

											<div className="flex min-w-0 items-center gap-3">
												<span
													aria-hidden="true"
													className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#161616] dark:text-white dark:ring-white/10"
												>
													<ExperienceEmblem org={entry.org} index={idx} />
												</span>
												<div className="min-w-0">
													<p className="truncate text-[15px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#121212] dark:text-white">
														{entry.role}
													</p>
													<p className="truncate text-[13px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E]">
														{entry.org}
													</p>
												</div>
											</div>

											<p className="pl-14 text-[14px] font-medium leading-[1.4] text-[#121212] tabular-nums dark:text-white lg:truncate lg:pl-0">
												{entry.period}
											</p>
											<p className="pl-14 text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E] lg:truncate lg:pl-0">
												{entry.focus}
											</p>
											<p className="pl-14 text-[14px] leading-[1.4] text-[#666666] dark:text-[#9E9E9E] lg:truncate lg:pl-0">
												{entry.location}
											</p>
										</motion.li>
									))}
								</ul>
							</div>
						</div>
					</motion.section>

					{/* Lower Band 3 — Minimal Footer */}
					<motion.footer
						id="mobile-contact"
						className="mx-auto mt-14 max-w-[1440px] scroll-mt-6 border-t border-black/[0.06] px-4 py-10 pb-28 dark:border-white/10 sm:px-8 lg:mt-16 lg:px-12 lg:py-12 lg:pb-24"
						{...sectionRevealProps}
					>
						<div className="flex flex-col items-center text-center">
							<p className="text-[16px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] dark:text-white">
								Gung Febrian
							</p>

							<button
								type="button"
								onClick={handleCopyEmail}
								aria-label={
									copiedEmail
										? "Email copied to clipboard"
										: "Copy email guefef17@gmail.com"
								}
								className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1 text-[20px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#121212] transition-colors hover:text-[#0071E3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071E3] dark:text-white dark:hover:text-[#60A5FA] sm:text-[24px]"
							>
								<span>guefef17@gmail.com</span>
								{copiedEmail && (
									<span className="inline-flex items-center gap-1 rounded-full bg-[#3DDC84]/20 px-2 py-1 text-[11px] font-semibold leading-none text-[#15803D] dark:text-[#4ADE80]">
										<Check className="h-3 w-3" aria-hidden="true" />
										<span>Copied</span>
									</span>
								)}
							</button>

							<div className="mt-5 flex items-center justify-center gap-4">
								<GlassPill
									as="a"
									href="https://github.com/gungfebrian"
									target="_blank"
									rel="noopener noreferrer"
									ariaLabel="GitHub"
									className="h-12 w-12"
									contentClassName="flex items-center justify-center"
								>
									<GitHubMark className="h-4 w-4" />
								</GlassPill>

								<GlassPill
									as="a"
									href="https://linkedin.com/in/gungfebrian"
									target="_blank"
									rel="noopener noreferrer"
									ariaLabel="LinkedIn"
									className="h-12 w-12"
									contentClassName="flex items-center justify-center"
								>
									<LinkedInMark className="h-4 w-4" />
								</GlassPill>

								<GlassPill
									as="a"
									href="mailto:guefef17@gmail.com"
									ariaLabel="Email Gung Febrian"
									className="h-12 w-12"
									contentClassName="flex items-center justify-center"
								>
									<Mail
										className="h-4 w-4"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</GlassPill>
							</div>

							<p className="mt-5 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
								© 2026 Gung Febrian
							</p>
						</div>
					</motion.footer>
				</motion.div>
			</main>

			{/* Desktop Floating Compare Switcher Pill (hidden when ProjectSheet is open) */}
			<div
				className={
					isStageLayout
						? "pointer-events-none fixed right-36 top-7 z-50 hidden lg:block"
						: "pointer-events-none fixed bottom-5 left-1/2 z-50 hidden -translate-x-1/2 lg:block"
				}
			>
				<motion.div
					aria-hidden={activeSlug !== null}
					initial={false}
					animate={
						activeSlug !== null
							? { opacity: 0, y: isStageLayout ? -24 : 24 }
							: { opacity: 1, y: 0 }
					}
					transition={
						reducedMotion
							? { duration: 0 }
							: { type: "spring", stiffness: 360, damping: 32 }
					}
					className={
						activeSlug !== null ? "pointer-events-none" : "pointer-events-auto"
					}
				>
					<GlassPill
						as="div"
						className="h-11 bg-white/70 dark:bg-[#141414]/80"
						contentClassName="flex h-full items-center gap-1 p-1"
					>
						<div
							role="group"
							aria-label="Compare layout versions"
							className="flex h-full items-center gap-1"
						>
							{LAYOUT_VARIANT_OPTIONS.map((option) => {
								const isActive = layoutVariant === option.id;
								return (
									<button
										key={option.id}
										type="button"
										tabIndex={activeSlug !== null ? -1 : 0}
										aria-pressed={isActive}
										onClick={() => handleSwitchLayoutVariant(option.id)}
										className={`relative flex h-9 cursor-pointer items-center justify-center rounded-full px-3.5 text-[12px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
											isActive
												? "text-white dark:text-[#121212]"
												: "text-[#121212]/70 hover:text-[#121212] dark:text-white/70 dark:hover:text-white"
										}`}
									>
										{isActive && (
											<motion.span
												layoutId="desktopLayoutVariantPill"
												aria-hidden="true"
												className="absolute inset-0 rounded-full bg-[#121212] dark:bg-white"
												transition={
													reducedMotion
														? { duration: 0 }
														: { type: "spring", stiffness: 420, damping: 32 }
												}
											/>
										)}
										<span className="relative z-10">{option.label}</span>
									</button>
								);
							})}
						</div>
					</GlassPill>
				</motion.div>
			</div>

			<BottomViewportBlur />
			<MobileGlassDock hidden={activeSlug !== null} />
			<ProjectSheet
				projects={projects}
				activeSlug={activeSlug}
				initialAdaViewId={initialAdaViewId}
				isDark={isDark}
				onToggleDark={toggleDark}
				onNavigate={handleNavigateProject}
				onClose={handleCloseSheet}
			/>
		</>
	);
}
