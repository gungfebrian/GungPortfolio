"use client";

import "@/components/portfolio/dousan-glass.css";
import "./doc-mdx.css";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, Moon, Sun } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
	IphoneProFrame,
	IphoneProLandscapeFrame,
	MacBookPro16Frame,
	ViewportVideo,
} from "@/components/portfolio/AppleDeviceFrames";
import { AppStoreGlossyMark, GfMark } from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
import {
	DeviceScreenSkeleton,
	MediaWellSkeleton,
} from "@/components/portfolio/PortfolioSkeleton";
import { TechStackBadges } from "@/components/portfolio/TechStackBadges";
import { Mdx } from "@/components/ui/Mdx";
import {
	type CatalogProject,
	buildProjectReferences,
	catalogYear,
	parsePressCitations,
	primaryDiscipline,
} from "@/lib/archive";
import { ADA_PENYU_SPOTLIGHT } from "@/lib/portfolio-content";
import { ReportView } from "./view";

type Props = {
	project: CatalogProject & { body: { code: string } };
	accession: string;
	views: number;
	next: { slug: string; title: string } | null;
};

type AdaViewId = typeof ADA_PENYU_SPOTLIGHT.views[number]["id"];
type BotcilTabId = "robot" | "dashboard" | "hardware";

const REEL_EASE = [0.22, 1, 0.36, 1] as const;

type AdaMediaConfig =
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

const ADA_MEDIA: Record<AdaViewId, AdaMediaConfig> = {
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
		alt: "AdaPenyu iOS walkthrough showing Kuta Beach map, underwater Identify capture, 94% match, and facial-scale Compare",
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

type ShowcaseSlide = {
	id: string;
	src: string;
	poster?: string;
	shortLabel?: string;
	alt: string;
	caption: string;
	frame:
		| "mac"
		| "photo"
		| "cutout"
		| "poster"
		| "iphone"
		| "video-portrait"
		| "video-booth";
};

const BOTCIL_TABS: readonly { id: BotcilTabId; label: string }[] = [
	{ id: "robot", label: "Live Robot" },
	{ id: "dashboard", label: "macOS Dashboard" },
	{ id: "hardware", label: "Hardware Photos" },
] as const;

const BOTCIL_SLIDES: Record<BotcilTabId, readonly ShowcaseSlide[]> = {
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

const DODORO_SLIDES: readonly ShowcaseSlide[] = [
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

function isPrimaryReference(label: string, href: string): boolean {
	const normalizedLabel = label.toLowerCase();
	if (normalizedLabel.includes("website") || normalizedLabel.includes("live")) {
		return true;
	}
	return !href.toLowerCase().includes("github.com");
}

function DocShowcaseImage({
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

function AdaPenyuDocShowcase({ reducedMotion }: { reducedMotion: boolean }) {
	const [activeViewId, setActiveViewId] = useState<AdaViewId>("mac-overview");
	const media = ADA_MEDIA[activeViewId] ?? ADA_MEDIA["mac-overview"];
	const activeViewMeta =
		ADA_PENYU_SPOTLIGHT.views.find((v) => v.id === activeViewId) ??
		ADA_PENYU_SPOTLIGHT.views[0];

	return (
		<div>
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
								<DocShowcaseImage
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
									onClick={() => setActiveViewId(view.id)}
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

function BotcilDocShowcase({
	isDark,
	reducedMotion,
}: {
	isDark: boolean;
	reducedMotion: boolean;
}) {
	const [activeTab, setActiveTab] = useState<BotcilTabId>("robot");
	const [slideIndex, setSlideIndex] = useState(0);
	const slides = BOTCIL_SLIDES[activeTab];
	const isVideoTab = activeTab === "robot";
	const currentSlide = slides[slideIndex % slides.length] ?? slides[0];

	return (
		<div>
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

				<AnimatePresence mode="wait" initial={false}>
					<motion.div
						key={currentSlide.id}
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
								: { duration: 0.34, ease: REEL_EASE }
						}
						className="relative flex h-full w-full items-center justify-center p-4 sm:p-8"
					>
						{currentSlide.frame === "video-portrait" ||
						currentSlide.frame === "video-booth" ? (
							<div
								className={`relative h-full max-h-full overflow-hidden rounded-[22px] bg-[#0D141E] shadow-[0_24px_54px_rgba(0,0,0,0.34)] ring-1 ring-black/10 dark:ring-white/15 ${
									currentSlide.frame === "video-booth"
										? "aspect-[3/4]"
										: "aspect-[9/16]"
								}`}
							>
								<ViewportVideo
									key={currentSlide.src}
									src={currentSlide.src}
									poster={currentSlide.poster ?? ""}
									alt={currentSlide.alt}
									reducedMotion={reducedMotion}
									skeletonTone="dark"
									skeletonVariant="iphone-portrait"
									sizes="(max-width: 980px) 60vw, 420px"
									className="h-full w-full object-cover object-center"
								/>
							</div>
						) : currentSlide.frame === "mac" ? (
							<div className="relative w-full max-w-[740px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_52px_rgba(0,0,0,0.28)] dark:bg-[#151E2B] 2xl:max-w-[840px]">
								<div className="flex h-5 items-center gap-1.5 border-b border-[#D8ECFA] bg-[#F5FCFF] px-3 dark:border-[#1E2D3D] dark:bg-[#101824]">
									<span className="h-2 w-2 rounded-full bg-[#FF5F57]/85" />
									<span className="h-2 w-2 rounded-full bg-[#FEBC2E]/85" />
									<span className="h-2 w-2 rounded-full bg-[#28C840]/85" />
								</div>
								<div className="relative aspect-[16/10] w-full overflow-hidden">
									<DocShowcaseImage
										src={currentSlide.src}
										alt={currentSlide.alt}
										sizes="(max-width: 980px) 92vw, 740px"
										className="object-cover object-top"
									/>
								</div>
							</div>
						) : currentSlide.frame === "cutout" ? (
							<div className="relative h-full max-h-[400px] w-full max-w-[290px]">
								<DocShowcaseImage
									src={currentSlide.src}
									alt={currentSlide.alt}
									sizes="290px"
									skeletonClassName="rounded-2xl"
									className="object-contain drop-shadow-[0_20px_34px_rgba(0,0,0,0.35)]"
								/>
							</div>
						) : (
							<div className="relative h-full w-full overflow-hidden rounded-2xl shadow-[0_18px_36px_rgba(0,0,0,0.28)]">
								<DocShowcaseImage
									src={currentSlide.src}
									alt={currentSlide.alt}
									sizes="(max-width: 980px) 92vw, 840px"
									className="object-cover object-[50%_76%]"
								/>
							</div>
						)}
					</motion.div>
				</AnimatePresence>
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
									onClick={() => {
										setActiveTab(tab.id);
										setSlideIndex(0);
									}}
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
								const active = idx === slideIndex % slides.length;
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
								const active = idx === slideIndex % slides.length;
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

function DodoroDocShowcase({ reducedMotion }: { reducedMotion: boolean }) {
	const [activeTab, setActiveTab] = useState<"demo" | "screens">("demo");
	const [slideIndex, setSlideIndex] = useState(0);
	const currentSlide =
		DODORO_SLIDES[slideIndex % DODORO_SLIDES.length] ?? DODORO_SLIDES[0];

	return (
		<div>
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
								alt="Dodoro iOS spin-wheel, Belanjo pointer shop, and break timer demo"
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
						<AnimatePresence mode="wait" initial={false}>
							<motion.div
								key={currentSlide.id}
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
										: { duration: 0.34, ease: REEL_EASE }
								}
								className="relative flex h-full w-full items-center justify-center"
							>
								{currentSlide.frame === "iphone" ? (
									<div className="relative h-full max-h-[500px] drop-shadow-[0_24px_46px_rgba(0,0,0,0.2)] dark:drop-shadow-[0_28px_56px_rgba(0,0,0,0.72)]">
										<IphoneProFrame
											finish="silver"
											className="h-full"
											screenClassName="bg-[#FAF8F4]"
											sizes="250px"
										>
											<DocShowcaseImage
												src={currentSlide.src}
												alt={currentSlide.alt}
												sizes="250px"
												skeletonVariant="iphone-portrait"
												skeletonTone="light"
												className="z-[1] object-cover object-top"
											/>
										</IphoneProFrame>
									</div>
								) : (
									<div className="relative h-full w-full overflow-hidden rounded-[24px] bg-[#F5F5F7] shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:bg-[#141416] dark:shadow-[0_24px_56px_rgba(0,0,0,0.65)]">
										<DocShowcaseImage
											src={currentSlide.src}
											alt={currentSlide.alt}
											sizes="(max-width: 980px) 92vw, 880px"
											className="object-contain"
										/>
									</div>
								)}
							</motion.div>
						</AnimatePresence>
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
						<div
							className="flex items-center gap-1.5"
							aria-label="Slide controls"
						>
							{DODORO_SLIDES.map((slide, idx) => {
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

function ProjectVisualPlate({
	project,
	isDark,
	reducedMotion,
}: {
	project: CatalogProject;
	isDark: boolean;
	reducedMotion: boolean;
}) {
	if (project.slug === ADA_PENYU_SPOTLIGHT.slug) {
		return <AdaPenyuDocShowcase reducedMotion={reducedMotion} />;
	}

	if (project.slug === "botcil-buddy") {
		return <BotcilDocShowcase isDark={isDark} reducedMotion={reducedMotion} />;
	}

	if (project.slug === "dodoro") {
		return <DodoroDocShowcase reducedMotion={reducedMotion} />;
	}

	if (project.slug === "word-catch") {
		return (
			<div>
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
								alt="WordCatch on-device Apple Vision ML hand-tracking gameplay demo"
								reducedMotion={reducedMotion}
								skeletonTone="light"
								skeletonVariant="iphone-landscape"
								sizes="(max-width: 980px) 90vw, (max-width: 1536px) 750px, 850px"
								className="h-full w-full object-cover object-center"
							/>
						</IphoneProLandscapeFrame>
						<div className="pointer-events-none absolute -bottom-3 -left-2 z-30 h-14 w-14 overflow-hidden rounded-2xl shadow-xl ring-2 ring-white dark:ring-[#0A0A0A]">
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
					iOS demo · On-device Apple Vision ML hand-pose tracking &amp;
					open-palm gameplay
				</p>
			</div>
		);
	}

	if (project.slug === "virtual-button") {
		return (
			<div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#FAFAFA] dark:bg-[#141518]">
				<DocShowcaseImage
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
		);
	}

	if (project.slug === "on-device-spam-check") {
		return (
			<div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-[#F5F5F7] dark:bg-[#141518]">
				<DocShowcaseImage
					src="/images/projects/spam-check-hero.png"
					alt="On-Device Spam Check preview"
					sizes="(max-width: 980px) 100vw, 940px"
					className="object-contain p-6"
				/>
			</div>
		);
	}

	return (
		<div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[28px] bg-[#F5F5F3] dark:bg-[#141518]">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.85),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.06),transparent_68%)]"
			/>
			<span
				aria-hidden="true"
				className="relative select-none text-[104px] font-semibold leading-none tracking-[-0.05em] text-[#121212]/80 dark:text-white/85 sm:text-[132px]"
			>
				{projectInitial(project.title)}
			</span>
			<div className="relative mt-5">
				<GlassPill
					as="div"
					className="h-9"
					contentClassName="gap-1.5 px-4 text-[12px] font-medium"
				>
					<span>{project.platform || primaryDiscipline(project)}</span>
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
	);
}

export function ProjectWrapper({ project, accession, views, next }: Props) {
	const reducedMotion = Boolean(useReducedMotion());
	const [isDark, setIsDark] = useState(false);
	const [themeHydrated, setThemeHydrated] = useState(false);

	useEffect(() => {
		try {
			const stored = window.localStorage.getItem("gung-theme");
			if (stored === "dark") setIsDark(true);
			else if (stored === "light") setIsDark(false);
		} catch {
			// Ignore storage restrictions
		} finally {
			setThemeHydrated(true);
		}
	}, []);

	useEffect(() => {
		if (!themeHydrated) return;
		const bg = isDark ? "#0A0A0A" : "#FFFFFF";
		document.documentElement.classList.toggle("dark", isDark);
		document.body.style.backgroundColor = bg;
	}, [isDark, themeHydrated]);

	const toggleDark = useCallback(() => {
		setIsDark((prev) => {
			const nextTheme = !prev;
			try {
				window.localStorage.setItem("gung-theme", nextTheme ? "dark" : "light");
			} catch {
				// Ignore storage restrictions
			}
			return nextTheme;
		});
	}, []);

	const references = buildProjectReferences(project);
	const firstPrimaryIndex = references.findIndex((reference) =>
		isPrimaryReference(reference.label, reference.href),
	);
	const pressCitations = parsePressCitations(project.press);
	const year = catalogYear(project);
	const platform = project.platform || primaryDiscipline(project);
	const formattedViews =
		views > 0
			? Intl.NumberFormat("en-US", { notation: "compact" }).format(views)
			: null;

	return (
		<>
			<main
				id="main-content"
				tabIndex={-1}
				className="min-h-screen bg-white font-jakarta text-[#121212] transition-colors duration-300 focus:outline-none dark:bg-[#0A0A0A] dark:text-white"
			>
				<div className="mx-auto max-w-[980px] px-4 py-6 sm:px-8 lg:py-10 2xl:max-w-[1160px]">
					{/* Top Bar: Home + All Projects + Theme Toggle */}
					<motion.header
						initial={reducedMotion ? false : { opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={
							reducedMotion
								? { duration: 0 }
								: { duration: 0.42, ease: REEL_EASE }
						}
						className="flex flex-wrap items-center justify-between gap-3"
					>
						<nav
							aria-label="Breadcrumb navigation"
							className="flex flex-wrap items-center gap-2.5"
						>
							<GlassPill
								as="a"
								href="/"
								ariaLabel="Back to home"
								className="h-10"
								contentClassName="gap-2 px-3.5 text-[13px] font-medium"
							>
								<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
								<GfMark className="h-4 w-7 shrink-0" />
								<span>Home</span>
							</GlassPill>

							<GlassPill
								as="a"
								href="/projects"
								ariaLabel="All projects"
								className="h-10"
								contentClassName="px-4 text-[13px] font-medium"
							>
								<span>All Projects</span>
							</GlassPill>
						</nav>

						<button
							type="button"
							role="switch"
							aria-checked={isDark}
							aria-label={
								isDark ? "Switch to light mode" : "Switch to night mode"
							}
							onClick={toggleDark}
							className="shrink-0 cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<GlassPill
								as="span"
								className="h-10 w-[76px]"
								contentClassName="relative h-full w-full p-0"
							>
								<motion.span
									aria-hidden="true"
									className="pointer-events-none absolute left-[5px] top-[5px] z-0 h-[30px] w-[30px] rounded-full bg-white shadow-md"
									initial={false}
									animate={{ x: isDark ? 36 : 0 }}
									transition={
										reducedMotion
											? { duration: 0 }
											: { type: "spring", stiffness: 500, damping: 24 }
									}
								/>
								<span
									aria-hidden="true"
									className={`pointer-events-none absolute left-[5px] top-[5px] z-10 flex h-[30px] w-[30px] items-center justify-center transition-colors duration-200 ${
										isDark ? "text-[#9E9E9E]" : "text-[#121212]"
									}`}
								>
									<Sun
										className="h-3.5 w-3.5"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</span>
								<span
									aria-hidden="true"
									className={`pointer-events-none absolute right-[5px] top-[5px] z-10 flex h-[30px] w-[30px] items-center justify-center transition-colors duration-200 ${
										isDark ? "text-[#121212]" : "text-[#666666]"
									}`}
								>
									<Moon
										className="h-3.5 w-3.5"
										strokeWidth={1.75}
										aria-hidden="true"
									/>
								</span>
							</GlassPill>
						</button>
					</motion.header>

					{/* Hero Header */}
					<article className="mt-10 pb-20">
						<motion.header
							initial={reducedMotion ? false : { opacity: 0, y: 22 }}
							animate={{ opacity: 1, y: 0 }}
							transition={
								reducedMotion
									? { duration: 0 }
									: { duration: 0.52, delay: 0.06, ease: REEL_EASE }
							}
						>
							<div className="flex flex-wrap items-start justify-between gap-4">
								<div className="min-w-0 flex-1">
									<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#666666] dark:text-[#9E9E9E]">
										<span>{platform}</span>
										<span aria-hidden="true" className="opacity-35">
											·
										</span>
										<span className="tabular-nums">{year}</span>
										{formattedViews && (
											<>
												<span aria-hidden="true" className="opacity-35">
													·
												</span>
												<span className="inline-flex items-center gap-1 tabular-nums">
													<Eye className="h-3.5 w-3.5" aria-hidden="true" />
													<span>{formattedViews}</span>
												</span>
											</>
										)}
										{accession && (
											<>
												<span aria-hidden="true" className="opacity-35">
													·
												</span>
												<span className="font-mono text-[12px] tracking-[0.04em] opacity-80">
													{accession}
												</span>
											</>
										)}
									</div>

									<h1 className="mt-2.5 text-[36px] font-semibold leading-[1.08] tracking-[-0.038em] text-[#121212] dark:text-white sm:text-[52px]">
										{project.title}
									</h1>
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

							{(project.description || project.teaser) && (
								<p className="mt-4 max-w-[70ch] text-[17px] leading-[1.6] text-[#555555] dark:text-[#A1A1AA] sm:text-[18px]">
									{project.description || project.teaser}
								</p>
							)}

							{project.tags && project.tags.length > 0 && (
								<TechStackBadges
									tags={project.tags}
									label="Tech stack"
									className="mt-6"
								/>
							)}

							{references.length > 0 && (
								<div className="mt-7 flex flex-wrap gap-3">
									{references.map((reference, index) => {
										const isAppStore =
											reference.href.includes("apps.apple.com") ||
											reference.label.toLowerCase().includes("app store");
										const isMailto = reference.href.startsWith("mailto:");
										return (
											<GlassPill
												key={reference.href}
												as="a"
												href={reference.href}
												target={isMailto ? undefined : "_blank"}
												rel={isMailto ? undefined : "noopener noreferrer"}
												tint={index === firstPrimaryIndex ? "green" : "default"}
												className="h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
												contentClassName="gap-2 px-5 text-[14px] font-medium"
											>
												{isAppStore && (
													<AppStoreGlossyMark className="h-[20px] w-[20px] shrink-0 drop-shadow-[0_2px_6px_rgba(12,94,224,0.45)]" />
												)}
												<span>{reference.label}</span>
												<span aria-hidden="true">↗</span>
											</GlassPill>
										);
									})}
								</div>
							)}
						</motion.header>

						{/* Visual Showcase Plate */}
						<motion.section
							aria-label="Visual showcase"
							initial={
								reducedMotion ? false : { opacity: 0, y: 30, scale: 0.98 }
							}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							transition={
								reducedMotion
									? { duration: 0 }
									: { duration: 0.6, delay: 0.14, ease: REEL_EASE }
							}
							className="mt-9"
						>
							<ProjectVisualPlate
								project={project}
								isDark={isDark}
								reducedMotion={reducedMotion}
							/>
						</motion.section>

						{/* Highlights & Press Citations */}
						{(project.highlights && project.highlights.length > 0) ||
						pressCitations.length > 0 ? (
							<motion.div
								initial={reducedMotion ? false : { opacity: 0, y: 24 }}
								animate={{ opacity: 1, y: 0 }}
								transition={
									reducedMotion
										? { duration: 0 }
										: { duration: 0.56, delay: 0.22, ease: REEL_EASE }
								}
								className="mt-10 space-y-10"
							>
								{project.highlights && project.highlights.length > 0 && (
									<section
										aria-label="Project highlights"
										className="border-t border-black/[0.08] pt-8 dark:border-white/10"
									>
										<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
											Highlights
										</p>
										<ul className="mt-4 max-w-[70ch] space-y-3 text-[15px] leading-[1.65] text-[#121212] dark:text-[#E5E5E5]">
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
									</section>
								)}

								{pressCitations.length > 0 && (
									<section
										aria-label="In the press"
										className="border-t border-black/[0.08] pt-8 dark:border-white/10"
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
														className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-[#F5F5F7] px-4 py-3 transition-colors hover:bg-[#EAEAEA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#141416] dark:hover:bg-[#1E1E22]"
													>
														<span className="flex min-w-0 flex-wrap items-center gap-3">
															<span className="inline-flex shrink-0 items-center rounded-full bg-white px-3 py-1 text-[12px] font-semibold leading-[1.33] text-[#121212] dark:bg-[#2A2A30] dark:text-white">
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
									</section>
								)}
							</motion.div>
						) : null}

						{/* Full Documentation Body (MDX) */}
						<motion.section
							aria-label="Project documentation"
							initial={reducedMotion ? false : { opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							transition={
								reducedMotion
									? { duration: 0 }
									: { duration: 0.56, delay: 0.28, ease: REEL_EASE }
							}
							className="doc-mdx-body mt-10 border-t border-black/[0.08] pt-8 text-[#121212] dark:border-white/10 dark:text-[#E5E5E5]"
						>
							<p className="mb-6 text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
								Documentation &amp; Case Study
							</p>
							<Mdx code={project.body.code} />
						</motion.section>

						{/* Footer Navigation — Liquid-Glass Capsules */}
						<nav
							aria-label="Project pagination"
							className="mt-12 flex flex-col gap-4 border-t border-black/[0.08] pt-8 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between"
						>
							<GlassPill
								as="a"
								href="/projects"
								ariaLabel="All Projects"
								className="h-11"
								contentClassName="gap-2 px-5 text-[14px] font-medium"
							>
								<ArrowLeft className="h-4 w-4" aria-hidden="true" />
								<span>All Projects</span>
							</GlassPill>

							{next && (
								<GlassPill
									as="a"
									href={`/projects/${next.slug}`}
									ariaLabel={`Next project: ${next.title}`}
									className="h-11"
									contentClassName="gap-2.5 px-5 text-[14px] font-medium"
								>
									<span>Next: {next.title}</span>
									<ArrowRight className="h-4 w-4" aria-hidden="true" />
								</GlassPill>
							)}
						</nav>
					</article>
				</div>
			</main>
			<ReportView slug={project.slug} />
		</>
	);
}
