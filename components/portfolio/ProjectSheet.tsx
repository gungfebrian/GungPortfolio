"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import {
	type ReactNode,
	type SyntheticEvent,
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
	ViewportVideo,
} from "@/components/portfolio/AppleDeviceFrames";
import { AppStoreGlossyMark } from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
import {
	DeviceScreenSkeleton,
	MediaWellSkeleton,
} from "@/components/portfolio/PortfolioSkeleton";
import { TechStackBadges } from "@/components/portfolio/TechStackBadges";
import {
	type CatalogProject,
	buildProjectReferences,
	catalogYear,
	parsePressCitations,
	primaryDiscipline,
} from "@/lib/archive";
import { ADA_PENYU_SPOTLIGHT } from "@/lib/portfolio-content";

type AdaViewId = typeof ADA_PENYU_SPOTLIGHT.views[number]["id"];
type BotcilTabId = "robot" | "dashboard" | "hardware";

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
	poster?: string;
	shortLabel?: string;
	alt: string;
	caption: string;
	frame:
		| "mac"
		| "iphone"
		| "diagram"
		| "browser"
		| "photo"
		| "cutout"
		| "poster"
		| "video-portrait"
		| "video-booth";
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
		src: "/images/projects/ada-penyu/web-desktop.png",
		alt: "AdaPenyu public conservation web portal",
		caption: "adapenyu.com · Public conservation showcase & team onboarding",
	},
};

const BOTCIL_TABS: readonly { id: BotcilTabId; label: string }[] = [
	{ id: "robot", label: "Live Robot" },
	{ id: "dashboard", label: "macOS Dashboard" },
	{ id: "hardware", label: "Hardware Photos" },
] as const;

const BOTCIL_REELS: Record<BotcilTabId, readonly ReelSlide[]> = {
	robot: [
		{
			id: "robot-voice-drive",
			shortLabel: "Voice & Drive",
			src: "/showcase-assets/02-botcil/botcil-robot-reel.mp4",
			poster: "/showcase-assets/02-botcil/botcil-robot-poster.jpg",
			alt: "Botcil robot capacitive tap to talk, happy cyan OLED eyes, live transcript, and autonomous wheel drive forward",
			caption:
				"Live Demo · Capacitive tap, OLED expressions & autonomous wheel drive",
			frame: "video-portrait",
		},
		{
			id: "robot-booth",
			shortLabel: "Showcase Booth",
			src: "/showcase-assets/02-botcil/botcil-booth-clip.mp4",
			poster: "/showcase-assets/02-botcil/botcil-booth-poster.jpg",
			alt: "July 10 Academy showcase booth with blinking Botcil robot and crouching quadruped companion under BOCIL display",
			caption:
				"July 10 Showcase · Blinking Botcil & crouching quadruped under BOCIL display",
			frame: "video-booth",
		},
		{
			id: "robot-bench",
			shortLabel: "Bench Pivot",
			src: "/showcase-assets/02-botcil/botcil-bench-motion.mp4",
			poster: "/showcase-assets/02-botcil/botcil-bench-poster.jpg",
			alt: "Botcil ESP32-S3 workbench test pivoting on N20 gear-motor wheels with live OLED eyes",
			caption:
				"Bench Bring-Up · N20 gear-motor pivoting & OLED eye tracking on breadboard",
			frame: "video-portrait",
		},
	],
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
			id: "hw-internals",
			src: "/images/projects/botcil/hardware-internals.webp",
			alt: "Exposed Botcil 3D-printed chassis, ESP32-S3 Mini wiring, and breadboard OLED",
			caption: "Exposed 3D-printed chassis · ESP32-S3 Mini, OLED & speaker",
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
	autoAdvance = true,
): [number, (idx: number) => void] {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		setIndex(0);
	}, [resetKey]);

	useEffect(() => {
		if (!autoAdvance || reducedMotion || length <= 1) return;
		const timer = window.setInterval(() => {
			setIndex((prev) => (prev + 1) % length);
		}, REEL_INTERVAL_MS);
		return () => window.clearInterval(timer);
	}, [autoAdvance, length, reducedMotion, resetKey]);

	return [index % Math.max(1, length), setIndex];
}

function ShowcaseImage({
	src,
	alt,
	sizes,
	className,
	skeletonClassName,
	skeletonVariant,
	skeletonTone = "light",
}: {
	src: string;
	alt: string;
	sizes: string;
	className?: string;
	skeletonClassName?: string;
	skeletonVariant?: "mac" | "iphone-portrait" | "iphone-landscape";
	skeletonTone?: "dark" | "light";
}) {
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		setLoaded(false);
	}, [src]);

	return (
		<>
			{skeletonVariant ? (
				<DeviceScreenSkeleton
					tone={skeletonTone}
					variant={skeletonVariant}
					visible={!loaded}
				/>
			) : (
				<MediaWellSkeleton loaded={loaded} className={skeletonClassName} />
			)}
			<Image
				src={src}
				alt={alt}
				fill
				sizes={sizes}
				onLoad={() => setLoaded(true)}
				onError={() => setLoaded(true)}
				className={`transition-opacity duration-300 ${
					loaded ? "opacity-100" : "opacity-0"
				} ${className ?? ""}`}
			/>
		</>
	);
}

function CaseStudyFigureImage({
	src,
	alt,
	sizes,
	compact = false,
}: {
	src: string;
	alt: string;
	sizes: string;
	compact?: boolean;
}) {
	const [loaded, setLoaded] = useState(false);
	const [isPortrait, setIsPortrait] = useState(false);

	useEffect(() => {
		setLoaded(false);
		setIsPortrait(false);
	}, [src]);

	const handleLoad = useCallback((event: SyntheticEvent<HTMLImageElement>) => {
		const img = event.currentTarget;
		if (img.naturalWidth > 0 && img.naturalHeight > img.naturalWidth * 1.15) {
			setIsPortrait(true);
		}
		setLoaded(true);
	}, []);

	const isLocal = src.startsWith("/");
	const frameClass = `relative overflow-hidden rounded-2xl bg-[#F5F5F7] ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 ${
		!loaded ? (compact ? "min-h-[200px]" : "min-h-[240px]") : ""
	} ${isPortrait ? "p-3 sm:p-4" : ""}`;
	const imgClass = `mx-auto block transition-opacity duration-300 ${
		loaded ? "opacity-100" : "opacity-0"
	} ${
		isPortrait
			? compact
				? "h-auto max-h-[460px] w-auto max-w-full rounded-xl object-contain"
				: "h-auto max-h-[540px] w-auto max-w-full rounded-xl object-contain"
			: compact
			? "h-auto max-h-[460px] w-full object-contain"
			: "h-auto max-h-[600px] w-full object-contain"
	}`;

	return (
		<div className={frameClass}>
			<MediaWellSkeleton loaded={loaded} className="rounded-2xl" />
			{isLocal ? (
				<Image
					src={src}
					alt={alt}
					width={1600}
					height={1000}
					sizes={sizes}
					onLoad={handleLoad}
					onError={() => setLoaded(true)}
					className={imgClass}
				/>
			) : (
				// eslint-disable-next-line @next/next/no-img-element
				<img
					src={src}
					alt={alt}
					loading="lazy"
					decoding="async"
					onLoad={handleLoad}
					onError={() => setLoaded(true)}
					className={imgClass}
				/>
			)}
		</div>
	);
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
							<ShowcaseImage
								src={slide.src}
								alt={slide.alt}
								sizes="220px"
								skeletonVariant="iphone-portrait"
								skeletonTone="light"
								className="z-[1] object-cover object-top"
							/>
						</IphoneProFrame>
					</div>
				) : slide.frame === "mac" ? (
					<div className="relative w-full max-w-[660px] 2xl:max-w-[780px]">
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
								<ShowcaseImage
									src={slide.src}
									alt={slide.alt}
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
							<ShowcaseImage
								src={slide.src}
								alt={slide.alt}
								sizes="(max-width: 840px) 90vw, 620px"
								className="object-contain p-2"
							/>
						</div>
					</div>
				) : slide.frame === "browser" ? (
					<div className="relative h-full w-full overflow-hidden rounded-xl shadow-[0_20px_42px_rgba(0,0,0,0.4)] ring-1 ring-white/15">
						<ShowcaseImage
							src={slide.src}
							alt={slide.alt}
							sizes="(max-width: 840px) 92vw, 760px"
							className="object-cover object-top"
						/>
					</div>
				) : slide.frame === "video-portrait" ||
				  slide.frame === "video-booth" ? (
					<div
						className={`relative h-full max-h-full overflow-hidden rounded-[22px] bg-[#0D141E] shadow-[0_24px_54px_rgba(0,0,0,0.34)] ring-1 ring-black/10 dark:ring-white/15 ${
							slide.frame === "video-booth" ? "aspect-[3/4]" : "aspect-[9/16]"
						}`}
					>
						<ViewportVideo
							key={slide.src}
							src={slide.src}
							poster={slide.poster ?? ""}
							alt={slide.alt}
							reducedMotion={reducedMotion}
							skeletonTone="dark"
							skeletonVariant="iphone-portrait"
							sizes="(max-width: 980px) 60vw, 420px"
							className="h-full w-full object-cover object-center"
						/>
					</div>
				) : slide.frame === "cutout" ? (
					<div className="relative h-full max-h-[340px] w-full max-w-[260px]">
						<ShowcaseImage
							src={slide.src}
							alt={slide.alt}
							sizes="260px"
							skeletonClassName="rounded-2xl"
							className="object-contain drop-shadow-[0_20px_34px_rgba(0,0,0,0.35)]"
						/>
					</div>
				) : slide.frame === "photo" ? (
					<div className="relative h-full w-full overflow-hidden rounded-2xl shadow-[0_18px_36px_rgba(0,0,0,0.28)] ring-1 ring-black/10 dark:ring-white/10">
						<ShowcaseImage
							src={slide.src}
							alt={slide.alt}
							sizes="(max-width: 840px) 92vw, 760px"
							className="object-cover object-[50%_76%]"
						/>
					</div>
				) : (
					<div className="relative h-full w-full overflow-hidden rounded-xl bg-white/95 shadow-sm ring-1 ring-black/[0.06] dark:bg-[#16181D] dark:ring-white/10">
						<ShowcaseImage
							src={slide.src}
							alt={slide.alt}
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
		<div className="mt-10">
			<div
				role="tabpanel"
				aria-label={activeViewMeta.label}
				className="relative flex min-h-[340px] w-full items-center justify-center py-4 sm:min-h-[500px] sm:py-6 2xl:min-h-[560px]"
			>
				<AnimatePresence mode="wait" initial={false}>
					<motion.div
						key={activeViewId}
						initial={
							reducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }
						}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={
							reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.99 }
						}
						transition={
							reducedMotion
								? { duration: 0 }
								: { duration: 0.44, ease: REEL_EASE }
						}
						className="relative flex w-full items-center justify-center"
					>
						{media.kind === "mac-video" ? (
							<div className="relative w-full max-w-[840px] drop-shadow-[0_28px_56px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_32px_68px_rgba(0,0,0,0.78)] 2xl:max-w-[940px]">
								<MacBookPro16Frame
									priority
									sizes="(max-width: 980px) 94vw, (max-width: 1536px) 840px, 940px"
								>
									<ViewportVideo
										key={media.src}
										src={media.src}
										poster={media.poster}
										alt={media.alt}
										reducedMotion={reducedMotion}
										skeletonTone="dark"
										skeletonVariant="mac"
										sizes="(max-width: 980px) 84vw, (max-width: 1536px) 720px, 820px"
										className="h-full w-full object-cover object-top"
									/>
								</MacBookPro16Frame>
							</div>
						) : media.kind === "iphone-video" ? (
							<div className="relative h-[440px] shrink-0 drop-shadow-[0_28px_54px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_32px_68px_rgba(0,0,0,0.78)] sm:h-[540px] 2xl:h-[580px]">
								<IphoneProFrame
									finish="silver"
									priority
									className="h-full"
									sizes="(max-width: 1536px) 270px, 290px"
								>
									<ViewportVideo
										key={media.src}
										src={media.src}
										poster={media.poster}
										alt={media.alt}
										reducedMotion={reducedMotion}
										skeletonTone="dark"
										skeletonVariant="iphone-portrait"
										sizes="(max-width: 1536px) 270px, 290px"
										className="h-full w-full object-cover object-top"
									/>
								</IphoneProFrame>
							</div>
						) : (
							<div className="relative aspect-[16/10] w-full max-w-[880px] overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-[0_24px_60px_rgba(0,0,0,0.14)] dark:bg-[#141416] dark:shadow-[0_28px_68px_rgba(0,0,0,0.72)] 2xl:max-w-[1000px]">
								<ShowcaseImage
									src={media.src}
									alt={media.alt}
									sizes="(max-width: 980px) 94vw, (max-width: 1536px) 880px, 1000px"
									className="object-cover object-top"
								/>
							</div>
						)}
					</motion.div>
				</AnimatePresence>
			</div>

			<div className="mt-5 flex flex-col items-center gap-3.5 text-center">
				<div role="tablist" aria-label="AdaPenyu views">
					<GlassPill as="div" className="h-11" contentClassName="gap-1 px-1.5">
						{ADA_PENYU_SPOTLIGHT.views.map((view) => {
							const isActive = view.id === activeViewId;
							return (
								<button
									key={view.id}
									type="button"
									role="tab"
									aria-selected={isActive}
									onClick={() => onSelectView(view.id)}
									className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
										isActive
											? "bg-[#121212] text-white shadow-sm dark:bg-white dark:text-[#121212]"
											: "text-[#555555] hover:bg-black/[0.06] hover:text-[#121212] dark:text-[#A1A1AA] dark:hover:bg-white/10 dark:hover:text-white"
									}`}
								>
									{view.label}
								</button>
							);
						})}
					</GlassPill>
				</div>

				<p className="text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
					{media.caption}
				</p>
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
	const [activeTab, setActiveTab] = useState<BotcilTabId>("robot");
	const slides = BOTCIL_REELS[activeTab];
	const isVideoTab = activeTab === "robot";
	const [slideIndex, setSlideIndex] = useReelIndex(
		slides.length,
		`botcil-${activeTab}`,
		reducedMotion,
		!isVideoTab,
	);
	const currentSlide = slides[slideIndex] ?? slides[0];

	return (
		<div className="mt-10">
			<div
				role="tabpanel"
				aria-label={
					activeTab === "robot"
						? "Live Robot"
						: activeTab === "dashboard"
						? "macOS Dashboard"
						: "Hardware Photos"
				}
				className={`relative w-full overflow-hidden rounded-[28px] bg-[#EAF9FF] dark:bg-[#0D141E] ${
					isVideoTab ? "h-[440px] sm:h-[540px] 2xl:h-[590px]" : "aspect-[16/10]"
				}`}
				style={{
					backgroundImage: isDark
						? "radial-gradient(rgba(120, 216, 248, 0.14) 1px, transparent 1px)"
						: "radial-gradient(rgba(16, 41, 66, 0.1) 1px, transparent 1px)",
					backgroundSize: "16px 16px",
				}}
			>
				<div className="pointer-events-none absolute left-4 top-4 z-20 h-9 w-9 overflow-hidden rounded-xl bg-[#EAF9FF] shadow-sm dark:bg-[#151E2B]">
					<Image
						src="/showcase-assets/02-botcil/botcil-logo.png"
						alt="Botcil logo"
						fill
						sizes="36px"
						className="object-cover"
					/>
				</div>

				<SheetReelViewport
					slide={currentSlide}
					reducedMotion={reducedMotion}
					variant="botcil"
				/>
			</div>

			<div className="mt-5 flex flex-col items-center gap-3.5 text-center">
				<div role="tablist" aria-label="Botcil showcase views">
					<GlassPill as="div" className="h-11" contentClassName="gap-1 px-1.5">
						{BOTCIL_TABS.map((tab) => {
							const isActive = tab.id === activeTab;
							return (
								<button
									key={tab.id}
									type="button"
									role="tab"
									aria-selected={isActive}
									onClick={() => setActiveTab(tab.id)}
									className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] sm:px-4 ${
										isActive
											? "bg-[#121212] text-white shadow-sm dark:bg-white dark:text-[#121212]"
											: "text-[#555555] hover:bg-black/[0.06] hover:text-[#121212] dark:text-[#A1A1AA] dark:hover:bg-white/10 dark:hover:text-white"
									}`}
								>
									{tab.label}
								</button>
							);
						})}
					</GlassPill>
				</div>

				{isVideoTab ? (
					<div className="flex flex-col items-center gap-2.5">
						<div
							className="flex flex-wrap items-center justify-center gap-1.5"
							role="group"
							aria-label="Robot demo clips"
						>
							{slides.map((slide, idx) => {
								const active = idx === slideIndex;
								return (
									<button
										key={slide.id}
										type="button"
										aria-pressed={active}
										onClick={() => setSlideIndex(idx)}
										className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
											active
												? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
												: "bg-black/[0.05] text-[#555555] hover:bg-black/10 hover:text-[#121212] dark:bg-white/[0.08] dark:text-[#A1A1AA] dark:hover:bg-white/15 dark:hover:text-white"
										}`}
									>
										{slide.shortLabel ?? slide.caption}
									</button>
								);
							})}
						</div>
						<p className="text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
							{currentSlide.caption}
						</p>
					</div>
				) : (
					<div className="flex flex-wrap items-center justify-center gap-3">
						<p className="text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
							{currentSlide.caption}
						</p>
						<div
							className="flex items-center gap-1.5"
							aria-label="Slide controls"
						>
							{slides.map((slide, idx) => {
								const active = idx === slideIndex;
								return (
									<button
										key={slide.id}
										type="button"
										aria-label={`Show ${slide.caption}`}
										aria-pressed={active}
										onClick={() => setSlideIndex(idx)}
										className={`h-1.5 cursor-pointer rounded-full transition-all ${
											active
												? "w-5 bg-[#121212] dark:bg-white"
												: "w-1.5 bg-black/15 hover:bg-black/35 dark:bg-white/25 dark:hover:bg-white/45"
										}`}
									/>
								);
							})}
						</div>
					</div>
				)}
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
		<div className="mt-10">
			<div className="relative flex min-h-[440px] w-full items-center justify-center py-2 sm:min-h-[540px] 2xl:min-h-[580px]">
				{activeTab === "demo" ? (
					<div className="relative h-[450px] shrink-0 drop-shadow-[0_28px_54px_rgba(0,0,0,0.18)] dark:drop-shadow-[0_32px_68px_rgba(0,0,0,0.75)] sm:h-[540px] 2xl:h-[580px]">
						<IphoneProFrame
							finish="silver"
							priority
							className="h-full"
							screenClassName="bg-[#FAF8F4]"
							sizes="(max-width: 1536px) 270px, 290px"
						>
							<ViewportVideo
								src="/showcase-assets/03-dodoro/dodoro-ios-reel.mp4?v=2"
								poster="/showcase-assets/03-dodoro/dodoro-ios-poster.jpg"
								alt="Dodoro iOS spin-wheel, Belanjo shop, and break timer walkthrough"
								reducedMotion={reducedMotion}
								skeletonTone="light"
								skeletonVariant="iphone-portrait"
								sizes="(max-width: 1536px) 270px, 290px"
								className="h-full w-full object-cover object-top"
							/>
						</IphoneProFrame>
					</div>
				) : (
					<div className="relative aspect-[16/10] w-full max-w-[880px] 2xl:max-w-[1000px]">
						<SheetReelViewport
							slide={currentSlide}
							reducedMotion={reducedMotion}
							variant="neutral"
						/>
					</div>
				)}
			</div>

			<div className="mt-5 flex flex-col items-center gap-3.5 text-center">
				<div role="tablist" aria-label="Dodoro views">
					<GlassPill as="div" className="h-11" contentClassName="gap-1 px-1.5">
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
									className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
										isActive
											? "bg-[#121212] text-white shadow-sm dark:bg-white dark:text-[#121212]"
											: "text-[#555555] hover:bg-black/[0.06] hover:text-[#121212] dark:text-[#A1A1AA] dark:hover:bg-white/10 dark:hover:text-white"
									}`}
								>
									{tab.label}
								</button>
							);
						})}
					</GlassPill>
				</div>

				<div className="flex flex-wrap items-center justify-center gap-3">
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
										className={`h-1.5 cursor-pointer rounded-full transition-all ${
											active
												? "w-5 bg-[#121212] dark:bg-white"
												: "w-1.5 bg-black/15 hover:bg-black/35 dark:bg-white/25 dark:hover:bg-white/45"
										}`}
									/>
								);
							})}
						</div>
					)}
				</div>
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
								className="mx-auto max-w-[980px] 2xl:max-w-[1160px]"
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
										<p className="mt-4 max-w-[70ch] text-[16px] leading-[1.6] text-[#555555] dark:text-[#A1A1AA] sm:text-[17px]">
											{project.description || project.teaser}
										</p>
									)}

									{/* Tech Stack Badges */}
									{project.tags && project.tags.length > 0 && (
										<TechStackBadges
											tags={project.tags}
											label="Tech stack"
											className="mt-6"
										/>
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
										<div className="relative mt-10">
											<div className="relative flex w-full items-center justify-center py-4 sm:py-8">
												<div className="relative w-full max-w-[780px] drop-shadow-[0_28px_56px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_32px_68px_rgba(0,0,0,0.78)] 2xl:max-w-[880px]">
													<IphoneProLandscapeFrame
														priority
														screenClassName="bg-[#FAF8F4]"
														sizes="(max-width: 980px) 94vw, (max-width: 1536px) 780px, 880px"
													>
														<ViewportVideo
															src="/showcase-assets/04-wordcatch/wordcatch-reel.mp4?v=2"
															poster="/showcase-assets/04-wordcatch/wordcatch-poster.jpg"
															alt="WordCatch live two-player open-palm hand-tracking gameplay demo"
															reducedMotion={Boolean(reducedMotion)}
															skeletonTone="light"
															skeletonVariant="iphone-landscape"
															sizes="(max-width: 980px) 90vw, (max-width: 1536px) 750px, 850px"
															className="h-full w-full object-cover object-center"
														/>
													</IphoneProLandscapeFrame>
													<div className="pointer-events-none absolute -bottom-3 -left-2 z-30 h-[56px] w-[56px] overflow-hidden rounded-2xl shadow-xl ring-2 ring-white dark:ring-[#0A0A0A]">
														<Image
															src="/showcase-assets/04-wordcatch/wordcatch-real-icon.png"
															alt="WordCatch app icon"
															fill
															sizes="56px"
															className="object-cover"
														/>
													</div>
												</div>
											</div>
											<p className="mt-4 text-center text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
												iOS demo · On-device Apple Vision ML hand-pose tracking
												&amp; open-palm gameplay
											</p>
										</div>
									) : isVirtualButton ? (
										<div className="relative mt-10">
											<div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#FAFAFA] dark:bg-[#141518]">
												<ShowcaseImage
													src="/showcase-assets/05-other/virtualbutton-wiring.png"
													alt="VirtualButton ESP32-WROOM GPIO wiring schematic"
													sizes="(max-width: 980px) 100vw, 940px"
													className="object-contain p-5"
												/>
												<div className="pointer-events-none absolute bottom-4 left-4 z-20 h-12 w-12 overflow-hidden rounded-xl shadow-md">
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
										<div className="relative mt-10 flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#F5F5F3] dark:bg-[#141518]">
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
											<div className="relative mt-5">
												<GlassPill
													as="div"
													className="h-9"
													contentClassName="gap-1.5 px-4 text-[12px] font-medium"
												>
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
												</GlassPill>
											</div>
										</div>
									) : project.image ? (
										<div
											className={`relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[28px] ${
												isDarkBackdrop
													? "bg-[#141416]"
													: "bg-[#F5F5F7] dark:bg-[#141416]"
											}`}
										>
											<ShowcaseImage
												src={project.image}
												alt={`${project.title} preview`}
												sizes="(max-width: 980px) 100vw, 940px"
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
										<ul className="mt-4 max-w-[70ch] space-y-3 text-[15px] leading-[1.6] text-[#121212] dark:text-[#E5E5E5]">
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
																className="max-w-[70ch] pt-3 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#121212] first:pt-0 dark:text-white"
															>
																{block.text}
															</h3>
														);
													}
													return (
														<h4
															key={`b-${blockIdx}`}
															className="max-w-[70ch] pt-2 text-[15px] font-semibold leading-[1.4] tracking-[-0.01em] text-[#121212] dark:text-white"
														>
															{block.text}
														</h4>
													);
												}

												if (block.type === "paragraph") {
													return (
														<p
															key={`b-${blockIdx}`}
															className="max-w-[70ch] text-[15px] leading-[1.7] text-[#444444] dark:text-[#C4C4C9]"
														>
															{renderInlineMarkdown(block.text)}
														</p>
													);
												}

												if (block.type === "blockquote") {
													return (
														<blockquote
															key={`b-${blockIdx}`}
															className="my-5 max-w-[70ch] rounded-r-2xl border-l-2 border-black/20 bg-[#F5F5F7] px-5 py-4 text-[14.5px] leading-[1.68] text-[#3F3F46] dark:border-white/25 dark:bg-[#141416] dark:text-[#D4D4D8]"
														>
															{block.text.split("\n\n").map((para, pIdx) => (
																<p
																	key={`bq-${pIdx}`}
																	className={pIdx > 0 ? "mt-2.5" : undefined}
																>
																	{renderInlineMarkdown(para)}
																</p>
															))}
														</blockquote>
													);
												}

												if (block.type === "figure") {
													return (
														<figure key={`b-${blockIdx}`} className="my-6">
															<CaseStudyFigureImage
																src={block.image.src}
																alt={block.image.alt}
																sizes="(max-width: 980px) 94vw, (max-width: 1536px) 940px, 1120px"
															/>
															{block.image.caption && (
																<figcaption className="mt-2.5 text-center text-[12px] font-medium leading-[1.5] text-[#666666] dark:text-[#9E9E9E]">
																	{block.image.caption}
																</figcaption>
															)}
														</figure>
													);
												}

												if (block.type === "figure-row") {
													const gridCols =
														block.images.length === 3
															? "grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5"
															: "grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5";
													return (
														<div key={`b-${blockIdx}`} className="my-6">
															<div className={`grid items-start ${gridCols}`}>
																{block.images.map((img, imgIdx) => (
																	<figure
																		key={`${img.src}-${imgIdx}`}
																		className="flex flex-col"
																	>
																		<CaseStudyFigureImage
																			src={img.src}
																			alt={img.alt}
																			compact
																			sizes={
																				block.images.length === 3
																					? "(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 360px"
																					: "(max-width: 640px) 94vw, (max-width: 1536px) 460px, 560px"
																			}
																		/>
																		{img.caption && !block.caption && (
																			<figcaption className="mt-2 text-center text-[12px] font-medium leading-[1.5] text-[#666666] dark:text-[#9E9E9E]">
																				{img.caption}
																			</figcaption>
																		)}
																	</figure>
																))}
															</div>
															{block.caption && (
																<p className="mt-2.5 text-center text-[12px] font-medium leading-[1.5] text-[#666666] dark:text-[#9E9E9E]">
																	{block.caption}
																</p>
															)}
														</div>
													);
												}

												if (block.type === "list") {
													const ListTag = block.ordered ? "ol" : "ul";
													return (
														<ListTag
															key={`b-${blockIdx}`}
															className={
																block.ordered
																	? "max-w-[70ch] list-decimal space-y-2.5 pl-5 text-[15px] leading-[1.65] text-[#444444] dark:text-[#C4C4C9]"
																	: "max-w-[70ch] space-y-2.5 text-[15px] leading-[1.65] text-[#444444] dark:text-[#C4C4C9]"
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
														className="my-5 overflow-x-auto rounded-2xl bg-white ring-1 ring-black/[0.07] dark:bg-[#111113] dark:ring-white/10"
													>
														<table className="w-full min-w-[460px] border-collapse text-left text-[13px] tabular-nums">
															<thead>
																<tr className="border-b border-black/[0.07] bg-[#F5F5F7] text-[#121212] dark:border-white/10 dark:bg-[#1A1A1E] dark:text-white">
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
															<tbody className="divide-y divide-black/[0.06] text-[#444444] dark:divide-white/10 dark:text-[#C4C4C9]">
																{block.rows.map((row, rIdx) => (
																	<tr
																		key={`r-${rIdx}`}
																		className="transition-colors even:bg-black/[0.018] hover:bg-black/[0.032] dark:even:bg-white/[0.024] dark:hover:bg-white/[0.045]"
																	>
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
