"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { createPortal } from "react-dom";
import { parseProjectMarkdown } from "@/lib/project-markdown";
import {
	IphoneProFrame,
	IphoneProLandscapeFrame,
	MacBookPro16Frame,
} from "@/components/portfolio/AppleDeviceFrames";
import { AppStoreGlossyMark } from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
import {
	type CatalogProject,
	buildProjectReferences,
	catalogYear,
	parsePressCitations,
	primaryDiscipline,
} from "@/lib/archive";
import { ADA_PENYU_SPOTLIGHT } from "@/lib/portfolio-content";

type AdaViewId = typeof ADA_PENYU_SPOTLIGHT.views[number]["id"];
type BotcilTabId = "dashboard" | "hardware";

export type ProjectSheetProps = {
	projects: readonly CatalogProject[];
	activeSlug: string | null;
	initialAdaViewId?: AdaViewId;
	isDark: boolean;
	onToggleDark: () => void;
	onNavigate: (slug: string) => void;
	onClose: () => void;
};

const DRAWER_EASE = [0.16, 1, 0.3, 1] as const;
const REEL_EASE = [0.22, 1, 0.36, 1] as const;
const REEL_INTERVAL_MS = 2900;

const CONTAINED_SHEET_IMAGES = new Set([
	"/images/projects/dodoro-icon.png",
	"/images/projects/spam-check-hero.png",
	"/images/projects/ada-penyu/mac-overview.webp",
]);

const DARK_BACKDROP_IMAGES = new Set<string>([]);

const VERIFIED_SHEET_SLUGS = new Set([
	"ada-penyu",
	"botcil-buddy",
	"dodoro",
	"on-device-spam-check",
	"word-catch",
	"virtual-button",
]);

type ReelSlide = {
	id: string;
	src: string;
	alt: string;
	caption: string;
	frame:
		| "mac"
		| "iphone"
		| "diagram"
		| "browser"
		| "photo"
		| "cutout"
		| "poster";
};

type AdaVideoConfig =
	| {
			kind: "mac-video";
			src: string;
			poster: string;
			alt: string;
			caption: string;
	  }
	| {
			kind: "iphone-video";
			src: string;
			poster: string;
			alt: string;
			caption: string;
	  }
	| {
			kind: "browser-image";
			src: string;
			alt: string;
			caption: string;
	  };

const ADA_SECTION_MEDIA: Record<AdaViewId, AdaVideoConfig> = {
	"mac-overview": {
		kind: "mac-video",
		src: "/showcase-assets/01-adapenyu/adapenyu-mac-reel.mp4",
		poster: "/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg",
		alt: "AdaPenyu for Mac walkthrough showing Overview analytics, H3 clusters, and facial-scale review",
		caption:
			"macOS app · Overview analytics, H3 map & facial-scale verification",
	},
	"ios-match": {
		kind: "iphone-video",
		src: "/showcase-assets/01-adapenyu/adapenyu-ios-reel.mp4",
		poster: "/showcase-assets/01-adapenyu/adapenyu-ios-poster.jpg",
		alt: "AdaPenyu iOS walkthrough showing Kuta Beach map, underwater Identify capture, 94% match, and glowing facial-scale Compare",
		caption:
			"iOS app · Field map, underwater photo-ID & interactive facial-scale Compare",
	},
	"mac-map": {
		kind: "mac-video",
		src: "/showcase-assets/01-adapenyu/adapenyu-map-reel.mp4",
		poster: "/showcase-assets/01-adapenyu/adapenyu-map-poster.jpg",
		alt: "AdaPenyu Uber H3 hexagonal sighting clusters zooming from Bali to Nusa Penida",
		caption:
			"Sighting map · Uber H3 Resolution-6 clusters across Bali & Nusa Penida",
	},
	website: {
		kind: "browser-image",
		src: "/images/projects/ada-penyu/web-desktop.webp",
		alt: "AdaPenyu public conservation web portal",
		caption: "adapenyu.com · Public conservation showcase & team onboarding",
	},
};

const BOTCIL_TABS: readonly { id: BotcilTabId; label: string }[] = [
	{ id: "dashboard", label: "macOS Dashboard" },
	{ id: "hardware", label: "Desk Hardware" },
] as const;

const BOTCIL_REELS: Record<BotcilTabId, readonly ReelSlide[]> = {
	dashboard: [
		{
			id: "dash-main",
			src: "/showcase-assets/02-botcil/dashboard-main.png",
			alt: "BocilDashboard macOS Home view with interactive Botcil avatar and orbit pills",
			caption: "Home · Interactive Botcil avatar & daily Lock In",
			frame: "mac",
		},
		{
			id: "dash-bocam",
			src: "/showcase-assets/02-botcil/dashboard-bocam.png",
			alt: "BocilDashboard Bocam Apple Vision posture and phone distraction monitor",
			caption: "BoCam · Apple Vision posture & distraction monitor",
			frame: "mac",
		},
		{
			id: "dash-calendar",
			src: "/showcase-assets/02-botcil/dashboard-calendar.png",
			alt: "BocilDashboard macOS Calendar timeline and synced task list",
			caption: "Calendar · Hourly focus schedule & synced tasks",
			frame: "mac",
		},
		{
			id: "dash-settings",
			src: "/showcase-assets/02-botcil/dashboard-settings.png",
			alt: "BocilDashboard Settings showing AI persona characters and robot link",
			caption: "Settings · Persona characters, USB Serial & Wi-Fi link",
			frame: "mac",
		},
	],
	hardware: [
		{
			id: "hw-bench-1",
			src: "/showcase-assets/02-botcil/botcil-photo-1.jpg",
			alt: "Physical 3D-printed Botcil desk robot with cyan OLED eyes beside MacBook",
			caption: "3D-printed ESP32-S3 desk companion · cyan OLED eyes & speaker",
			frame: "photo",
		},
		{
			id: "hw-bench-2",
			src: "/showcase-assets/02-botcil/botcil-photo-2.jpg",
			alt: "Botcil hardware prototypes alongside BocilDashboard and Studio Display",
			caption: "Workbench rig · wheeled companion & crawler prototypes",
			frame: "photo",
		},
		{
			id: "hw-cutout",
			src: "/showcase-assets/02-botcil/botcil-robot-cutout.png",
			alt: "3D-printed matte-black Botcil chassis studio render",
			caption: "Compact matte-black 3D-printed enclosure",
			frame: "cutout",
		},
	],
};

const DODORO_REEL: readonly ReelSlide[] = [
	{
		id: "dodoro-poster",
		src: "/showcase-assets/03-dodoro/dodoro-poster.jpg",
		alt: "Dodoro Timer 3-step showcase: Spin, Focus, Go",
		caption: "Spin. Focus. Go. · Tactile decision wheel & Belanjo shop",
		frame: "poster",
	},
	{
		id: "dodoro-strip",
		src: "/showcase-assets/03-dodoro/dodoro-screens-strip.jpg",
		alt: "Five-screen Dodoro Timer flow across focus wheel, timer, and break wheel",
		caption: "End-to-end focus, manual picker & break flow",
		frame: "poster",
	},
	{
		id: "dodoro-ios",
		src: "/showcase-assets/03-dodoro/dodoro-ios-spin-wheel.jpg",
		alt: "Dodoro iOS spin wheel screen",
		caption: "iOS Spin Wheel · Core Haptics & SpriteKit",
		frame: "iphone",
	},
];

function projectInitial(title: string): string {
	const match = title.trim().match(/[A-Za-z0-9]/);
	return match ? match[0].toUpperCase() : "P";
}

function useReelIndex(
	length: number,
	resetKey: string,
	reducedMotion: boolean,
): [number, (idx: number) => void] {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		setIndex(0);
	}, [resetKey]);

	useEffect(() => {
		if (reducedMotion || length <= 1) return;
		const timer = window.setInterval(() => {
			setIndex((prev) => (prev + 1) % length);
		}, REEL_INTERVAL_MS);
		return () => window.clearInterval(timer);
	}, [length, reducedMotion, resetKey]);

	return [index % Math.max(1, length), setIndex];
}

function SheetReelViewport({
	slide,
	reducedMotion,
	variant,
}: {
	slide: ReelSlide;
	reducedMotion: boolean;
	variant: "adapenyu" | "botcil" | "neutral";
}) {
	return (
		<AnimatePresence mode="wait" initial={false}>
			<motion.div
				key={slide.id}
				initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
				animate={{ opacity: 1, y: 0, scale: 1 }}
				exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
				transition={
					reducedMotion ? { duration: 0 } : { duration: 0.42, ease: REEL_EASE }
				}
				className="relative flex h-full w-full items-center justify-center p-4 sm:p-6"
			>
				{slide.frame === "iphone" ? (
					<div className="relative h-full max-h-[388px] drop-shadow-[0_24px_46px_rgba(0,0,0,0.42)]">
						<IphoneProFrame
							finish="black"
							className="h-full"
							screenClassName="bg-[#FAF8F4]"
							sizes="220px"
						>
							<Image
								src={slide.src}
								alt={slide.alt}
								fill
								loading="eager"
								sizes="220px"
								className="object-cover object-top"
							/>
						</IphoneProFrame>
					</div>
				) : slide.frame === "mac" ? (
					<div className="relative w-full max-w-[660px]">
						<div
							className={`overflow-hidden rounded-[14px] shadow-[0_22px_46px_rgba(0,0,0,0.42)] ring-1 ${
								variant === "botcil"
									? "bg-white ring-[#9FD8F5] dark:bg-[#151E2B] dark:ring-[#2B3D4F]"
									: "bg-[#11151B] p-[5px] ring-white/20"
							}`}
						>
							{variant === "botcil" && (
								<div className="flex h-5 items-center gap-1.5 border-b border-[#D8ECFA] bg-[#F5FCFF] px-3 dark:border-[#1E2D3D] dark:bg-[#101824]">
									<span className="h-2 w-2 rounded-full bg-[#FF5F57]/85" />
									<span className="h-2 w-2 rounded-full bg-[#FEBC2E]/85" />
									<span className="h-2 w-2 rounded-full bg-[#28C840]/85" />
								</div>
							)}
							<div
								className={`relative aspect-[16/10] w-full overflow-hidden ${
									variant === "botcil" ? "" : "rounded-[9px]"
								}`}
							>
								<Image
									src={slide.src}
									alt={slide.alt}
									fill
									loading="eager"
									sizes="(max-width: 840px) 92vw, 660px"
									className="object-cover object-top"
								/>
							</div>
						</div>
					</div>
				) : slide.frame === "diagram" ? (
					<div className="flex w-full max-w-[660px] flex-col gap-3 rounded-2xl bg-[#eef5fb] p-4 shadow-[0_20px_42px_rgba(0,0,0,0.35)] ring-1 ring-white/20 sm:p-5">
						<div className="flex items-center justify-between gap-2">
							<div className="flex items-center gap-2">
								<div className="relative h-5 w-6">
									<Image
										src="/showcase-assets/01-adapenyu/adapenyu-logo-navy.png"
										alt=""
										fill
										sizes="24px"
										className="object-contain"
									/>
								</div>
								<span className="text-[12px] font-semibold text-[#00263c]">
									AdaPenyu · Facial-Scale Biometrics
								</span>
							</div>
							<span className="rounded-full bg-[#00263c]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#175C8B]">
								Scute Contours
							</span>
						</div>
						<div className="relative aspect-[1024/361] w-full overflow-hidden rounded-xl bg-white ring-1 ring-[#00263c]/10">
							<Image
								src={slide.src}
								alt={slide.alt}
								fill
								loading="eager"
								sizes="(max-width: 840px) 90vw, 620px"
								className="object-contain p-2"
							/>
						</div>
					</div>
				) : slide.frame === "browser" ? (
					<div className="relative h-full w-full overflow-hidden rounded-xl shadow-[0_20px_42px_rgba(0,0,0,0.4)] ring-1 ring-white/15">
						<Image
							src={slide.src}
							alt={slide.alt}
							fill
							loading="eager"
							sizes="(max-width: 840px) 92vw, 760px"
							className="object-cover object-top"
						/>
					</div>
				) : slide.frame === "cutout" ? (
					<div className="relative h-full max-h-[340px] w-full max-w-[260px]">
						<Image
							src={slide.src}
							alt={slide.alt}
							fill
							loading="eager"
							sizes="260px"
							className="object-contain drop-shadow-[0_20px_34px_rgba(0,0,0,0.35)]"
						/>
					</div>
				) : slide.frame === "photo" ? (
					<div className="relative h-full w-full overflow-hidden rounded-2xl shadow-[0_18px_36px_rgba(0,0,0,0.28)] ring-1 ring-black/10 dark:ring-white/10">
						<Image
							src={slide.src}
							alt={slide.alt}
							fill
							loading="eager"
							sizes="(max-width: 840px) 92vw, 760px"
							className="object-cover object-[50%_76%]"
						/>
					</div>
				) : (
					<div className="relative h-full w-full overflow-hidden rounded-xl bg-white/95 shadow-sm ring-1 ring-black/[0.06] dark:bg-[#16181D] dark:ring-white/10">
						<Image
							src={slide.src}
							alt={slide.alt}
							fill
							loading="eager"
							sizes="(max-width: 840px) 92vw, 760px"
							className="object-contain p-2.5 sm:p-3.5"
						/>
					</div>
				)}
			</motion.div>
		</AnimatePresence>
	);
}

function AdaPenyuSheetShowcase({
	activeViewId,
	onSelectView,
	reducedMotion,
}: {
	activeViewId: AdaViewId;
	onSelectView: (id: AdaViewId) => void;
	reducedMotion: boolean;
}) {
	const media =
		ADA_SECTION_MEDIA[activeViewId] ?? ADA_SECTION_MEDIA["mac-overview"];
	const activeViewMeta =
		ADA_PENYU_SPOTLIGHT.views.find((v) => v.id === activeViewId) ??
		ADA_PENYU_SPOTLIGHT.views[0];

	return (
		<div className="mt-8 overflow-hidden rounded-3xl bg-[#F3F3F3] p-4 ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10 sm:p-6">
			<div
				role="tabpanel"
				aria-label={activeViewMeta.label}
				className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#111214] ring-1 ring-black/10 dark:bg-[#0B0C0E] dark:ring-white/10"
			>
				<AnimatePresence mode="wait" initial={false}>
					<motion.div
						key={activeViewId}
						initial={
							reducedMotion ? false : { opacity: 0, y: 10, scale: 0.985 }
						}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={
							reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }
						}
						transition={
							reducedMotion
								? { duration: 0 }
								: { duration: 0.42, ease: REEL_EASE }
						}
						className="relative flex h-full w-full items-center justify-center p-4 sm:p-6"
					>
						{media.kind === "mac-video" ? (
							<div className="relative w-full max-w-[650px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.68)]">
								<MacBookPro16Frame
									priority
									sizes="(max-width: 840px) 92vw, 650px"
								>
									{reducedMotion ? (
										<Image
											src={media.poster}
											alt={media.alt}
											fill
											sizes="(max-width: 840px) 78vw, 540px"
											className="object-cover object-top"
										/>
									) : (
										<video
											key={media.src}
											src={media.src}
											poster={media.poster}
											autoPlay
											muted
											loop
											playsInline
											preload="auto"
											aria-label={media.alt}
											className="h-full w-full object-cover object-top"
										/>
									)}
								</MacBookPro16Frame>
							</div>
						) : media.kind === "iphone-video" ? (
							<div className="relative h-full max-h-[396px] drop-shadow-[0_28px_54px_rgba(0,0,0,0.72)]">
								<IphoneProFrame
									finish="silver"
									priority
									className="h-full"
									sizes="220px"
								>
									{reducedMotion ? (
										<Image
											src={media.poster}
											alt={media.alt}
											fill
											sizes="220px"
											className="object-cover object-top"
										/>
									) : (
										<video
											key={media.src}
											src={media.src}
											poster={media.poster}
											autoPlay
											muted
											loop
											playsInline
											preload="auto"
											aria-label={media.alt}
											className="h-full w-full object-cover object-top"
										/>
									)}
								</IphoneProFrame>
							</div>
						) : (
							<div className="relative h-full w-full overflow-hidden rounded-xl shadow-[0_20px_42px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
								<Image
									src={media.src}
									alt={media.alt}
									fill
									loading="eager"
									sizes="(max-width: 840px) 92vw, 760px"
									className="object-cover object-top"
								/>
							</div>
						)}
					</motion.div>
				</AnimatePresence>
			</div>

			<p className="mt-3.5 px-1 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
				{media.caption}
			</p>

			<div
				role="tablist"
				aria-label="AdaPenyu views"
				className="mt-3.5 flex flex-wrap gap-2"
			>
				{ADA_PENYU_SPOTLIGHT.views.map((view) => {
					const isActive = view.id === activeViewId;
					return (
						<button
							key={view.id}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => onSelectView(view.id)}
							className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
								isActive
									? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
									: "bg-white text-[#555555] ring-1 ring-black/[0.06] hover:text-[#121212] dark:bg-[#1E1E1E] dark:text-[#A1A1AA] dark:ring-white/10 dark:hover:text-white"
							}`}
						>
							{view.label}
						</button>
					);
				})}
			</div>
		</div>
	);
}

function BotcilSheetShowcase({
	isDark,
	reducedMotion,
}: {
	isDark: boolean;
	reducedMotion: boolean;
}) {
	const [activeTab, setActiveTab] = useState<BotcilTabId>("dashboard");
	const slides = BOTCIL_REELS[activeTab];
	const [slideIndex, setSlideIndex] = useReelIndex(
		slides.length,
		`botcil-${activeTab}`,
		reducedMotion,
	);
	const currentSlide = slides[slideIndex] ?? slides[0];

	return (
		<div className="mt-8 overflow-hidden rounded-3xl bg-[#EAF9FF] p-4 ring-1 ring-[#9FD8F5] dark:bg-[#0D141E] dark:ring-[#2B3D4F] sm:p-6">
			<div
				role="tabpanel"
				aria-label={
					activeTab === "dashboard" ? "macOS Dashboard" : "Desk Hardware"
				}
				className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EAF9FF] ring-1 ring-[#9FD8F5]/70 dark:bg-[#0D141E] dark:ring-[#2B3D4F]"
				style={{
					backgroundImage: isDark
						? "radial-gradient(rgba(120, 216, 248, 0.14) 1px, transparent 1px)"
						: "radial-gradient(rgba(16, 41, 66, 0.1) 1px, transparent 1px)",
					backgroundSize: "16px 16px",
				}}
			>
				<div className="pointer-events-none absolute left-3.5 top-3.5 z-20 h-8 w-8 overflow-hidden rounded-lg bg-[#EAF9FF] shadow-sm ring-1 ring-[#9FD8F5] dark:bg-[#151E2B] dark:ring-[#2B3D4F]">
					<Image
						src="/showcase-assets/02-botcil/botcil-logo.png"
						alt="Botcil logo"
						fill
						sizes="32px"
						className="object-cover"
					/>
				</div>

				<SheetReelViewport
					slide={currentSlide}
					reducedMotion={reducedMotion}
					variant="botcil"
				/>
			</div>

			<div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
				<p className="text-[12px] font-medium text-[#102942]/80 dark:text-[#A5B7C9]">
					{currentSlide.caption}
				</p>
				<div className="flex items-center gap-1.5" aria-label="Slide controls">
					{slides.map((slide, idx) => {
						const active = idx === slideIndex;
						return (
							<button
								key={slide.id}
								type="button"
								aria-label={`Show ${slide.caption}`}
								aria-pressed={active}
								onClick={() => setSlideIndex(idx)}
								className={`h-2 cursor-pointer rounded-full transition-all ${
									active
										? "w-6 bg-[#102942] dark:bg-[#78D8F8]"
										: "w-2 bg-[#102942]/20 hover:bg-[#102942]/40 dark:bg-white/25 dark:hover:bg-white/45"
								}`}
							/>
						);
					})}
				</div>
			</div>

			<div
				role="tablist"
				aria-label="Botcil showcase views"
				className="mt-4 flex flex-wrap gap-2"
			>
				{BOTCIL_TABS.map((tab) => {
					const isActive = tab.id === activeTab;
					return (
						<button
							key={tab.id}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => setActiveTab(tab.id)}
							className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
								isActive
									? "bg-[#102942] text-white dark:bg-[#78D8F8] dark:text-[#0D141E]"
									: "bg-white/85 text-[#5B7A94] ring-1 ring-[#9FD8F5] hover:text-[#102942] dark:bg-[#151E2B] dark:text-[#A5B7C9] dark:ring-[#2B3D4F] dark:hover:text-white"
							}`}
						>
							{tab.label}
						</button>
					);
				})}
			</div>
		</div>
	);
}

function DodoroSheetShowcase({ reducedMotion }: { reducedMotion: boolean }) {
	const [activeTab, setActiveTab] = useState<"demo" | "screens">("demo");
	const [slideIndex, setSlideIndex] = useReelIndex(
		DODORO_REEL.length,
		`dodoro-${activeTab}`,
		reducedMotion,
	);
	const currentSlide = DODORO_REEL[slideIndex] ?? DODORO_REEL[0];

	return (
		<div className="mt-8 overflow-hidden rounded-[28px] bg-[#F3F3F3] p-4 ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10 sm:p-6">
			<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F7F6F2] ring-1 ring-black/[0.05] dark:bg-[#1B1B1E] dark:ring-white/10">
				{activeTab === "demo" ? (
					<div className="relative flex h-full w-full items-center justify-center p-4 sm:p-6">
						<div className="relative h-full max-h-[396px] drop-shadow-[0_22px_38px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_26px_50px_rgba(0,0,0,0.7)]">
							<IphoneProFrame
								finish="silver"
								priority
								className="h-full"
								screenClassName="bg-[#FAF8F4]"
								sizes="220px"
							>
								{reducedMotion ? (
									<Image
										src="/showcase-assets/03-dodoro/dodoro-ios-poster.jpg"
										alt="Dodoro Timer tactile iOS spin wheel"
										fill
										sizes="220px"
										className="object-cover object-top"
									/>
								) : (
									<video
										src="/showcase-assets/03-dodoro/dodoro-ios-reel.mp4?v=2"
										poster="/showcase-assets/03-dodoro/dodoro-ios-poster.jpg"
										autoPlay
										muted
										loop
										playsInline
										preload="auto"
										aria-label="Dodoro iOS spin-wheel, Belanjo shop, and break timer walkthrough"
										className="h-full w-full object-cover object-top"
									/>
								)}
							</IphoneProFrame>
						</div>
					</div>
				) : (
					<SheetReelViewport
						slide={currentSlide}
						reducedMotion={reducedMotion}
						variant="neutral"
					/>
				)}
			</div>

			<div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
				<p className="text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
					{activeTab === "demo"
						? "iOS demo · Tactile spin wheel, Belanjo pointer shop & break timer"
						: currentSlide.caption}
				</p>
				{activeTab === "screens" && (
					<div className="flex items-center gap-1.5">
						{DODORO_REEL.map((slide, idx) => {
							const active = idx === slideIndex;
							return (
								<button
									key={slide.id}
									type="button"
									aria-label={`Show ${slide.caption}`}
									aria-pressed={active}
									onClick={() => setSlideIndex(idx)}
									className={`h-2 cursor-pointer rounded-full transition-all ${
										active
											? "w-6 bg-[#121212] dark:bg-white"
											: "w-2 bg-black/15 hover:bg-black/30 dark:bg-white/25 dark:hover:bg-white/45"
									}`}
								/>
							);
						})}
					</div>
				)}
			</div>

			<div
				role="tablist"
				aria-label="Dodoro views"
				className="mt-3.5 flex flex-wrap gap-2"
			>
				{(
					[
						{ id: "demo", label: "App Demo" },
						{ id: "screens", label: "Screens" },
					] as const
				).map((tab) => {
					const isActive = activeTab === tab.id;
					return (
						<button
							key={tab.id}
							type="button"
							role="tab"
							aria-selected={isActive}
							onClick={() => setActiveTab(tab.id)}
							className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
								isActive
									? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
									: "bg-white text-[#555555] ring-1 ring-black/[0.06] hover:text-[#121212] dark:bg-[#1E1E1E] dark:text-[#A1A1AA] dark:ring-white/10 dark:hover:text-white"
							}`}
						>
							{tab.label}
						</button>
					);
				})}
			</div>
		</div>
	);
}

function renderInlineMarkdown(text: string): ReactNode[] {
	const tokenPattern =
		/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\)|\*[^*]+\*)/g;
	const tokens = text.split(tokenPattern);

	return tokens.map((token, idx) => {
		if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
			return (
				<strong
					key={`${idx}-b`}
					className="font-semibold text-[#121212] dark:text-white"
				>
					{token.slice(2, -2)}
				</strong>
			);
		}
		if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
			return (
				<code
					key={`${idx}-c`}
					className="rounded-md bg-black/[0.05] px-1.5 py-0.5 font-mono text-[13px] text-[#121212] dark:bg-white/10 dark:text-[#E5E5E5]"
				>
					{token.slice(1, -1)}
				</code>
			);
		}
		const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
		if (linkMatch) {
			return (
				<a
					key={`${idx}-a`}
					href={linkMatch[2]}
					target="_blank"
					rel="noopener noreferrer"
					className="font-medium text-[#0071E3] underline decoration-[#0071E3]/40 underline-offset-4 hover:decoration-[#0071E3] dark:text-[#60A5FA] dark:decoration-[#60A5FA]/40"
				>
					{linkMatch[1]}
				</a>
			);
		}
		if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
			return (
				<em key={`${idx}-i`} className="italic">
					{token.slice(1, -1)}
				</em>
			);
		}
		return <span key={`${idx}-t`}>{token}</span>;
	});
}

function isPrimaryReference(label: string, href: string): boolean {
	const normalizedLabel = label.toLowerCase();
	if (normalizedLabel.includes("website") || normalizedLabel.includes("live")) {
		return true;
	}
	return !href.toLowerCase().includes("github.com");
}

export function ProjectSheet({
	projects,
	activeSlug,
	initialAdaViewId,
	isDark,
	onToggleDark,
	onNavigate,
	onClose,
}: ProjectSheetProps) {
	const reducedMotion = useReducedMotion();
	const [mounted, setMounted] = useState(false);
	const [activeAdaViewId, setActiveAdaViewId] = useState<AdaViewId>(
		initialAdaViewId ?? "mac-overview",
	);
	const drawerRef = useRef<HTMLDivElement | null>(null);
	const scrollContainerRef = useRef<HTMLDivElement | null>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);

	const activeIndex = activeSlug
		? projects.findIndex((item) => item.slug === activeSlug)
		: -1;
	const project = activeIndex >= 0 ? projects[activeIndex] : null;
	const isOpen = project !== null;
	const caseStudyBlocks = useMemo(
		() =>
			project ? parseProjectMarkdown(project.markdownBody, project.title) : [],
		[project],
	);
	const totalProjects = projects.length;

	const prevProject =
		activeIndex >= 0 && totalProjects > 0
			? projects[(activeIndex - 1 + totalProjects) % totalProjects]
			: null;
	const nextProject =
		activeIndex >= 0 && totalProjects > 0
			? projects[(activeIndex + 1) % totalProjects]
			: null;

	const handlePrev = useCallback(() => {
		if (!prevProject || totalProjects <= 1) return;
		onNavigate(prevProject.slug);
	}, [onNavigate, prevProject, totalProjects]);

	const handleNext = useCallback(() => {
		if (!nextProject || totalProjects <= 1) return;
		onNavigate(nextProject.slug);
	}, [nextProject, onNavigate, totalProjects]);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!activeSlug) return;
		setActiveAdaViewId(initialAdaViewId ?? "mac-overview");
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollTop = 0;
		}
	}, [activeSlug, initialAdaViewId]);

	useEffect(() => {
		if (!isOpen) return;

		previousFocusRef.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const focusFrame = window.requestAnimationFrame(() => {
			drawerRef.current?.focus();
		});

		return () => {
			window.cancelAnimationFrame(focusFrame);
			document.body.style.overflow = previousOverflow;
			previousFocusRef.current?.focus();
		};
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;

			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}

			const target = event.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === "INPUT" ||
					target.tagName === "TEXTAREA" ||
					target.tagName === "SELECT" ||
					target.isContentEditable)
			) {
				return;
			}

			if (event.key === "ArrowLeft") {
				event.preventDefault();
				handlePrev();
			} else if (event.key === "ArrowRight") {
				event.preventDefault();
				handleNext();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [handleNext, handlePrev, isOpen, onClose]);

	if (!mounted) {
		return null;
	}

	const isAdaPenyu = project?.slug === ADA_PENYU_SPOTLIGHT.slug;
	const isBotcil = project?.slug === "botcil-buddy";
	const isDodoro = project?.slug === "dodoro";
	const isWordCatch = project?.slug === "word-catch";
	const isVirtualButton = project?.slug === "virtual-button";
	const references = project ? buildProjectReferences(project) : [];
	const firstPrimaryIndex = references.findIndex((reference) =>
		isPrimaryReference(reference.label, reference.href),
	);
	const pressCitations = project ? parsePressCitations(project.press) : [];
	const isContainedImage = project?.image
		? CONTAINED_SHEET_IMAGES.has(project.image)
		: false;
	const isDarkBackdrop = project?.image
		? DARK_BACKDROP_IMAGES.has(project.image)
		: false;
	const isPlaceholderSheet = project
		? !VERIFIED_SHEET_SLUGS.has(project.slug)
		: false;
	const indexLabel =
		activeIndex >= 0
			? `${String(activeIndex + 1).padStart(2, "0")} / ${String(
					totalProjects,
			  ).padStart(2, "0")}`
			: "";

	const subBlockInitial = reducedMotion
		? { opacity: 1, y: 0 }
		: { opacity: 0, y: 24 };
	const subBlockTransition = {
		duration: reducedMotion ? 0 : 0.6,
		ease: DRAWER_EASE,
	};

	return createPortal(
		<AnimatePresence>
			{project ? (
				<motion.div
					key="project-sheet-backdrop"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: reducedMotion ? 0 : 0.34, ease: REEL_EASE }}
					className="fixed inset-0 z-[295] bg-black/25 backdrop-blur-[2px]"
					aria-hidden="true"
				/>
			) : null}
			{project ? (
				<motion.div
					key="project-sheet-drawer"
					ref={drawerRef}
					role="dialog"
					aria-modal="true"
					aria-labelledby="sheet-title"
					tabIndex={-1}
					initial={reducedMotion ? false : { y: "100%", borderRadius: 32 }}
					animate={{ y: 0, borderRadius: 0 }}
					exit={reducedMotion ? undefined : { y: "100%", borderRadius: 32 }}
					transition={{
						ease: REEL_EASE,
						duration: reducedMotion ? 0 : 0.56,
					}}
					className="fixed inset-0 z-[300] overflow-hidden bg-white font-jakarta text-[#121212] shadow-[0_-24px_80px_rgba(0,0,0,0.18)] transition-colors duration-300 focus:outline-none dark:bg-[#0A0A0A] dark:text-white dark:shadow-[0_-24px_80px_rgba(0,0,0,0.75)]"
				>
					{/* Floating Top-Left Index Badge + Full Docs Glass Pill */}
					<motion.div
						initial={reducedMotion ? false : { opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={
							reducedMotion
								? { duration: 0 }
								: { duration: 0.42, delay: 0.14, ease: REEL_EASE }
						}
						className="fixed left-4 top-6 z-[320] flex items-center gap-2.5 sm:left-8 sm:top-8"
					>
						<GlassPill
							as="div"
							className="h-11"
							contentClassName="px-4 text-[12px] font-medium tabular-nums"
							ariaLabel={`Project ${activeIndex + 1} of ${totalProjects}`}
						>
							<span>{indexLabel}</span>
						</GlassPill>

						<GlassPill
							as="a"
							href={`/projects/${project.slug}`}
							className="h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
							contentClassName="gap-1.5 px-4 text-[13px] font-medium whitespace-nowrap"
							ariaLabel={`Open full documentation page for ${project.title}`}
						>
							<span>More</span>
							<span aria-hidden="true">↗</span>
						</GlassPill>
					</motion.div>

					{/* Floating Top-Right Dousanmiao Sliding Sun/Moon Switch & Close Button */}
					<motion.div
						initial={reducedMotion ? false : { opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={
							reducedMotion
								? { duration: 0 }
								: { duration: 0.42, delay: 0.14, ease: REEL_EASE }
						}
						className="fixed right-4 top-6 z-[320] flex items-center gap-2.5 sm:right-8 sm:top-8"
					>
						<button
							type="button"
							role="switch"
							aria-checked={isDark}
							aria-label={
								isDark ? "Switch to light mode" : "Switch to dark mode"
							}
							onClick={onToggleDark}
							className="shrink-0 cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<GlassPill
								as="span"
								className="h-11 w-[78px]"
								contentClassName="relative h-full w-full p-0"
							>
								<motion.span
									aria-hidden="true"
									className="pointer-events-none absolute left-[5px] top-[5px] z-0 h-[34px] w-[34px] rounded-full bg-white shadow-md"
									initial={false}
									animate={{ x: isDark ? 34 : 0 }}
									transition={
										reducedMotion
											? { duration: 0 }
											: { type: "spring", stiffness: 500, damping: 24 }
									}
								/>
								<span
									aria-hidden="true"
									className={`pointer-events-none absolute left-[5px] top-[5px] z-10 flex h-[34px] w-[34px] items-center justify-center transition-colors duration-200 ${
										isDark ? "text-[#9E9E9E]" : "text-[#121212]"
									}`}
								>
									<Sun
										className="h-4 w-4"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</span>
								<span
									aria-hidden="true"
									className={`pointer-events-none absolute right-[5px] top-[5px] z-10 flex h-[34px] w-[34px] items-center justify-center transition-colors duration-200 ${
										isDark ? "text-[#121212]" : "text-[#666666]"
									}`}
								>
									<Moon
										className="h-4 w-4"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</span>
							</GlassPill>
						</button>

						<GlassPill
							as="button"
							type="button"
							onClick={onClose}
							ariaLabel="Close case study"
							className="h-11 w-11 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<X
								className="h-[18px] w-[18px]"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
						</GlassPill>
					</motion.div>

					{/* Floating Bottom-Right Prev / Next Navigation */}
					<motion.div
						initial={reducedMotion ? false : { opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={
							reducedMotion
								? { duration: 0 }
								: { duration: 0.42, delay: 0.18, ease: REEL_EASE }
						}
						className="fixed bottom-6 right-4 z-[320] flex items-center gap-3 sm:bottom-8 sm:right-8"
					>
						<GlassPill
							as="button"
							type="button"
							onClick={handlePrev}
							ariaLabel={
								prevProject
									? `Previous project: ${prevProject.title}`
									: "Previous project"
							}
							className="h-12 w-12 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<ArrowLeft
								className="h-[18px] w-[18px]"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
						</GlassPill>

						<GlassPill
							as="button"
							type="button"
							onClick={handleNext}
							ariaLabel={
								nextProject
									? `Next project: ${nextProject.title}`
									: "Next project"
							}
							className="h-12 w-12 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<ArrowRight
								className="h-[18px] w-[18px]"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
						</GlassPill>
					</motion.div>

					{/* Scrollable Case Study Content */}
					<div
						ref={scrollContainerRef}
						className="h-full overflow-y-auto px-4 pb-24 pt-24 sm:px-8"
					>
						<AnimatePresence mode="wait" initial={false}>
							<motion.article
								key={project.slug}
								initial={reducedMotion ? false : { opacity: 0, y: 24 }}
								animate={{ opacity: 1, y: 0 }}
								exit={reducedMotion ? undefined : { opacity: 0, y: -14 }}
								transition={{
									duration: reducedMotion ? 0 : 0.46,
									ease: REEL_EASE,
								}}
								className="mx-auto max-w-[880px]"
							>
								{/* Dousanmiao-style Title + Horizontal Status Header */}
								<motion.div
									initial={reducedMotion ? false : { opacity: 0, y: 18 }}
									animate={{ opacity: 1, y: 0 }}
									transition={
										reducedMotion
											? { duration: 0 }
											: { duration: 0.5, delay: 0.06, ease: REEL_EASE }
									}
								>
									<div className="flex flex-wrap items-start justify-between gap-4">
										<div className="min-w-0 flex-1">
											<div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#666666] dark:text-[#9E9E9E]">
												<span>
													{project.platform || primaryDiscipline(project)}
												</span>
												<span
													aria-hidden="true"
													className="text-black/25 dark:text-white/25"
												>
													·
												</span>
												<span className="tabular-nums">
													{catalogYear(project)}
												</span>
											</div>

											<h2
												id="sheet-title"
												className="mt-2 text-[34px] font-semibold leading-[1.08] tracking-[-0.038em] text-[#121212] dark:text-white sm:text-[48px]"
											>
												{project.title}
											</h2>
										</div>

										{project.status && (
											<GlassPill
												as="div"
												className="mt-2 h-9 shrink-0"
												contentClassName="px-4 text-[12px] font-medium"
											>
												<span>{project.status}</span>
											</GlassPill>
										)}
									</div>

									{/* Summary */}
									{(project.description || project.teaser) && (
										<p className="mt-4 max-w-[66ch] text-[16px] leading-[1.6] text-[#555555] dark:text-[#A1A1AA] sm:text-[17px]">
											{project.description || project.teaser}
										</p>
									)}
								</motion.div>

								{/* Visual Showcase with Staggered Keynote Rise */}
								<motion.div
									initial={
										reducedMotion ? false : { opacity: 0, y: 30, scale: 0.98 }
									}
									animate={{ opacity: 1, y: 0, scale: 1 }}
									transition={
										reducedMotion
											? { duration: 0 }
											: { duration: 0.6, delay: 0.14, ease: REEL_EASE }
									}
								>
									{isAdaPenyu ? (
										<AdaPenyuSheetShowcase
											activeViewId={activeAdaViewId}
											onSelectView={setActiveAdaViewId}
											reducedMotion={Boolean(reducedMotion)}
										/>
									) : isBotcil ? (
										<BotcilSheetShowcase
											isDark={isDark}
											reducedMotion={Boolean(reducedMotion)}
										/>
									) : isDodoro ? (
										<DodoroSheetShowcase
											reducedMotion={Boolean(reducedMotion)}
										/>
									) : isWordCatch ? (
										<div className="relative mt-8 overflow-hidden rounded-[28px] bg-[#F3F3F3] p-4 ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10 sm:p-6">
											<div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F5F5F7] p-5 ring-1 ring-black/[0.05] dark:bg-[#1A1A1E] dark:ring-white/10 sm:p-8">
												<div className="relative w-full max-w-[640px] drop-shadow-[0_22px_40px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_26px_52px_rgba(0,0,0,0.72)]">
													<IphoneProLandscapeFrame
														priority
														screenClassName="bg-[#FAF8F4]"
														sizes="(max-width: 840px) 92vw, 640px"
													>
														{reducedMotion ? (
															<Image
																src="/showcase-assets/04-wordcatch/wordcatch-poster.jpg"
																alt="WordCatch live open-palm hand-tracking iOS gameplay"
																fill
																sizes="(max-width: 840px) 88vw, 610px"
																className="object-cover object-center"
															/>
														) : (
															<video
																src="/showcase-assets/04-wordcatch/wordcatch-reel.mp4?v=2"
																poster="/showcase-assets/04-wordcatch/wordcatch-poster.jpg"
																autoPlay
																muted
																loop
																playsInline
																preload="auto"
																aria-label="WordCatch live two-player open-palm hand-tracking gameplay demo"
																className="h-full w-full object-cover object-center"
															/>
														)}
													</IphoneProLandscapeFrame>
													<div className="pointer-events-none absolute -bottom-3 -left-2 z-30 h-[52px] w-[52px] overflow-hidden rounded-2xl shadow-lg ring-2 ring-[#F5F5F7] dark:ring-[#1A1A1E]">
														<Image
															src="/showcase-assets/04-wordcatch/wordcatch-real-icon.png"
															alt="WordCatch app icon"
															fill
															sizes="52px"
															className="object-cover"
														/>
													</div>
												</div>
											</div>
											<p className="mt-3.5 px-1 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
												iOS demo · On-device Apple Vision ML hand-pose tracking
												&amp; open-palm gameplay
											</p>
										</div>
									) : isVirtualButton ? (
										<div className="relative mt-8 overflow-hidden rounded-[28px] bg-[#F3F3F3] p-4 ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10 sm:p-6">
											<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.05] dark:bg-[#18191D] dark:ring-white/10">
												<Image
													src="/showcase-assets/05-other/virtualbutton-wiring.png"
													alt="VirtualButton ESP32-WROOM GPIO wiring schematic"
													fill
													sizes="(max-width: 840px) 100vw, 792px"
													className="object-contain p-5"
												/>
												<div className="pointer-events-none absolute bottom-4 left-4 h-12 w-12 overflow-hidden rounded-xl shadow-md ring-1 ring-black/10">
													<Image
														src="/showcase-assets/05-other/virtualbutton-icon.png"
														alt="VirtualButton iOS app icon"
														fill
														sizes="48px"
														className="object-cover"
													/>
												</div>
											</div>
										</div>
									) : isPlaceholderSheet ? (
										<div className="relative mt-8 flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#F3F3F1] ring-1 ring-black/[0.06] dark:bg-[#141518] dark:ring-white/10">
											<div
												aria-hidden="true"
												className="pointer-events-none absolute inset-0"
												style={{
													background: isDark
														? "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.06), transparent 68%)"
														: "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.85), transparent 68%)",
												}}
											/>
											<span
												aria-hidden="true"
												className="relative select-none text-[104px] font-semibold leading-none tracking-[-0.05em] text-[#121212]/80 dark:text-white/85 sm:text-[128px]"
											>
												{projectInitial(project.title)}
											</span>
											<div className="relative mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-[12px] font-medium leading-none text-[#555555] ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:text-[#A1A1AA] dark:ring-white/10">
												<span>
													{project.platform || primaryDiscipline(project)}
												</span>
												{project.status && (
													<>
														<span
															aria-hidden="true"
															className="text-black/25 dark:text-white/25"
														>
															·
														</span>
														<span>{project.status}</span>
													</>
												)}
											</div>
										</div>
									) : project.image ? (
										<div
											className={`relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[28px] ring-1 ring-black/[0.06] dark:ring-white/10 ${
												isDarkBackdrop
													? "bg-[#141416]"
													: "bg-[#F3F3F3] dark:bg-[#141414]"
											}`}
										>
											<Image
												src={project.image}
												alt={`${project.title} preview`}
												fill
												sizes="(max-width: 840px) 100vw, 840px"
												className={
													isContainedImage
														? "object-contain p-4"
														: "object-cover"
												}
											/>
										</div>
									) : null}
								</motion.div>

								{/* Direct Links Row */}
								{references.length > 0 && (
									<motion.div
										initial={subBlockInitial}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, amount: 0.15 }}
										transition={subBlockTransition}
										className="mt-8 flex flex-wrap gap-3"
									>
										{references.map((reference, index) => {
											const isAppStore =
												reference.href.includes("apps.apple.com") ||
												reference.label.toLowerCase().includes("app store");
											return (
												<GlassPill
													key={reference.href}
													as="a"
													href={reference.href}
													target="_blank"
													rel="noopener noreferrer"
													tint={
														index === firstPrimaryIndex ? "green" : "default"
													}
													className="h-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
													contentClassName="gap-2 px-5 text-[14px] font-medium"
												>
													{isAppStore && (
														<AppStoreGlossyMark className="h-[22px] w-[22px] shrink-0 drop-shadow-[0_2px_6px_rgba(12,94,224,0.45)]" />
													)}
													<span>{reference.label}</span>
													<span aria-hidden="true">↗</span>
												</GlassPill>
											);
										})}
									</motion.div>
								)}

								{/* Highlights */}
								{project.highlights && project.highlights.length > 0 && (
									<motion.section
										aria-label="Project highlights"
										initial={subBlockInitial}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, amount: 0.15 }}
										transition={subBlockTransition}
										className="mt-8 border-t border-black/10 pt-8 dark:border-white/10"
									>
										<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
											Highlights
										</p>
										<ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[#121212] dark:text-[#E5E5E5]">
											{project.highlights.map((item) => (
												<li key={item} className="flex items-start gap-3">
													<span
														aria-hidden="true"
														className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/30 dark:bg-white/35"
													/>
													<span>{item}</span>
												</li>
											))}
										</ul>
									</motion.section>
								)}

								{/* Press Citations */}
								{pressCitations.length > 0 && (
									<motion.section
										aria-label="In the press"
										initial={subBlockInitial}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, amount: 0.15 }}
										transition={subBlockTransition}
										className="mt-8 border-t border-black/10 pt-8 dark:border-white/10"
									>
										<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
											In the press
										</p>
										<ul className="mt-4 space-y-3">
											{pressCitations.map((item) => (
												<li key={item.href}>
													<a
														href={item.href}
														target="_blank"
														rel="noopener noreferrer"
														className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-[#F3F3F3] px-4 py-3 ring-1 ring-black/[0.06] transition-colors hover:bg-[#EAEAEA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#141414] dark:ring-white/10 dark:hover:bg-[#1C1C1C]"
													>
														<span className="flex min-w-0 flex-wrap items-center gap-3">
															<span className="inline-flex shrink-0 items-center rounded-full bg-white px-3 py-1 text-[12px] font-semibold leading-[1.33] text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#222222] dark:text-white dark:ring-white/10">
																{item.outlet}
															</span>
															<span className="text-[14px] leading-[1.5] text-[#555555] transition-colors group-hover:text-[#121212] dark:text-[#A1A1AA] dark:group-hover:text-white">
																{item.title}
															</span>
														</span>
														<span
															aria-hidden="true"
															className="shrink-0 text-[15px] text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#121212] dark:text-[#9E9E9E] dark:group-hover:text-white"
														>
															↗
														</span>
													</a>
												</li>
											))}
										</ul>
									</motion.section>
								)}

								{/* Technical Case Study */}
								{caseStudyBlocks.length > 0 && (
									<motion.section
										aria-label="Technical case study"
										initial={subBlockInitial}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true, amount: 0.08 }}
										transition={subBlockTransition}
										className="mt-8 border-t border-black/10 pt-8 dark:border-white/10"
									>
										<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
											Technical Case Study
										</p>
										<div className="mt-5 space-y-4">
											{caseStudyBlocks.map((block, blockIdx) => {
												if (block.type === "heading") {
													if (block.level === 2) {
														return (
															<h3
																key={`b-${blockIdx}`}
																className="pt-3 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#121212] first:pt-0 dark:text-white"
															>
																{block.text}
															</h3>
														);
													}
													return (
														<h4
															key={`b-${blockIdx}`}
															className="pt-2 text-[15px] font-semibold leading-[1.4] tracking-[-0.01em] text-[#121212] dark:text-white"
														>
															{block.text}
														</h4>
													);
												}

												if (block.type === "paragraph") {
													return (
														<p
															key={`b-${blockIdx}`}
															className="text-[15px] leading-[1.7] text-[#444444] dark:text-[#C4C4C9]"
														>
															{renderInlineMarkdown(block.text)}
														</p>
													);
												}

												if (block.type === "list") {
													const ListTag = block.ordered ? "ol" : "ul";
													return (
														<ListTag
															key={`b-${blockIdx}`}
															className={
																block.ordered
																	? "list-decimal space-y-2.5 pl-5 text-[15px] leading-[1.65] text-[#444444] dark:text-[#C4C4C9]"
																	: "space-y-2.5 text-[15px] leading-[1.65] text-[#444444] dark:text-[#C4C4C9]"
															}
														>
															{block.items.map((item, itemIdx) => (
																<li
																	key={`li-${itemIdx}`}
																	className={
																		block.ordered
																			? "pl-1"
																			: "flex items-start gap-3"
																	}
																>
																	{!block.ordered && (
																		<span
																			aria-hidden="true"
																			className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/25 dark:bg-white/30"
																		/>
																	)}
																	<span>{renderInlineMarkdown(item)}</span>
																</li>
															))}
														</ListTag>
													);
												}

												return (
													<div
														key={`b-${blockIdx}`}
														className="overflow-x-auto rounded-2xl bg-[#F6F6F7] ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10"
													>
														<table className="w-full min-w-[420px] border-collapse text-left text-[13px]">
															<thead>
																<tr className="border-b border-black/[0.06] bg-black/[0.02] text-[#121212] dark:border-white/10 dark:bg-white/[0.03] dark:text-white">
																	{block.headers.map((header, hIdx) => (
																		<th
																			key={`h-${hIdx}`}
																			className="px-4 py-3 font-semibold"
																		>
																			{renderInlineMarkdown(header)}
																		</th>
																	))}
																</tr>
															</thead>
															<tbody className="divide-y divide-black/[0.05] text-[#444444] dark:divide-white/10 dark:text-[#C4C4C9]">
																{block.rows.map((row, rIdx) => (
																	<tr key={`r-${rIdx}`}>
																		{row.map((cell, cIdx) => (
																			<td
																				key={`c-${cIdx}`}
																				className="px-4 py-3 align-top"
																			>
																				{renderInlineMarkdown(cell)}
																			</td>
																		))}
																	</tr>
																))}
															</tbody>
														</table>
													</div>
												);
											})}
										</div>
									</motion.section>
								)}
							</motion.article>
						</AnimatePresence>
					</div>
				</motion.div>
			) : null}
		</AnimatePresence>,
		document.body,
	);
}
