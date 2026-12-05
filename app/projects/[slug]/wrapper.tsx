"use client";

import "@/components/portfolio/dousan-glass.css";
import "./doc-mdx.css";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
	IphoneProFrame,
	IphoneProLandscapeFrame,
	MacBookPro16Frame,
} from "@/components/portfolio/AppleDeviceFrames";
import { AppStoreGlossyMark, GfMark } from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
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
type BotcilTabId = "dashboard" | "hardware";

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
		src: "/images/projects/ada-penyu/web-desktop.webp",
		alt: "AdaPenyu public conservation web portal",
		caption: "adapenyu.com · Public conservation showcase & team onboarding",
	},
};

type ShowcaseSlide = {
	id: string;
	src: string;
	alt: string;
	caption: string;
	frame: "mac" | "photo" | "cutout" | "poster" | "iphone";
};

const BOTCIL_TABS: readonly { id: BotcilTabId; label: string }[] = [
	{ id: "dashboard", label: "macOS Dashboard" },
	{ id: "hardware", label: "Desk Hardware" },
] as const;

const BOTCIL_SLIDES: Record<BotcilTabId, readonly ShowcaseSlide[]> = {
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

function AdaPenyuDocShowcase({ reducedMotion }: { reducedMotion: boolean }) {
	const [activeViewId, setActiveViewId] = useState<AdaViewId>("mac-overview");
	const media = ADA_MEDIA[activeViewId] ?? ADA_MEDIA["mac-overview"];
	const activeViewMeta =
		ADA_PENYU_SPOTLIGHT.views.find((v) => v.id === activeViewId) ??
		ADA_PENYU_SPOTLIGHT.views[0];

	return (
		<div className="overflow-hidden rounded-[28px] bg-white p-4 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-6">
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
								: { duration: 0.36, ease: REEL_EASE }
						}
						className="relative flex h-full w-full items-center justify-center p-4 sm:p-6"
					>
						{media.kind === "mac-video" ? (
							<div className="relative w-full max-w-[660px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.68)]">
								<MacBookPro16Frame
									priority
									sizes="(max-width: 880px) 92vw, 660px"
								>
									{reducedMotion ? (
										<Image
											src={media.poster}
											alt={media.alt}
											fill
											sizes="(max-width: 880px) 80vw, 560px"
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
							<div className="relative h-full max-h-[420px] drop-shadow-[0_28px_54px_rgba(0,0,0,0.72)]">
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
									sizes="(max-width: 880px) 92vw, 800px"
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
							onClick={() => setActiveViewId(view.id)}
							className={`inline-flex min-h-10 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
								isActive
									? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
									: "bg-[#F3F3F3] text-[#555555] ring-1 ring-black/[0.06] hover:text-[#121212] dark:bg-[#1E1E22] dark:text-[#A1A1AA] dark:ring-white/10 dark:hover:text-white"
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

function BotcilDocShowcase({
	isDark,
	reducedMotion,
}: {
	isDark: boolean;
	reducedMotion: boolean;
}) {
	const [activeTab, setActiveTab] = useState<BotcilTabId>("dashboard");
	const [slideIndex, setSlideIndex] = useState(0);
	const slides = BOTCIL_SLIDES[activeTab];
	const currentSlide = slides[slideIndex % slides.length] ?? slides[0];

	return (
		<div className="overflow-hidden rounded-[28px] bg-[#EAF9FF] p-4 ring-1 ring-[#9FD8F5] dark:bg-[#0D141E] dark:ring-[#2B3D4F] sm:p-6">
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
						className="relative flex h-full w-full items-center justify-center p-4 sm:p-6"
					>
						{currentSlide.frame === "mac" ? (
							<div className="relative w-full max-w-[660px] overflow-hidden rounded-[14px] bg-white shadow-[0_22px_46px_rgba(0,0,0,0.32)] ring-1 ring-[#9FD8F5] dark:bg-[#151E2B] dark:ring-[#2B3D4F]">
								<div className="flex h-5 items-center gap-1.5 border-b border-[#D8ECFA] bg-[#F5FCFF] px-3 dark:border-[#1E2D3D] dark:bg-[#101824]">
									<span className="h-2 w-2 rounded-full bg-[#FF5F57]/85" />
									<span className="h-2 w-2 rounded-full bg-[#FEBC2E]/85" />
									<span className="h-2 w-2 rounded-full bg-[#28C840]/85" />
								</div>
								<div className="relative aspect-[16/10] w-full overflow-hidden">
									<Image
										src={currentSlide.src}
										alt={currentSlide.alt}
										fill
										sizes="(max-width: 880px) 92vw, 660px"
										className="object-cover object-top"
									/>
								</div>
							</div>
						) : currentSlide.frame === "cutout" ? (
							<div className="relative h-full max-h-[360px] w-full max-w-[260px]">
								<Image
									src={currentSlide.src}
									alt={currentSlide.alt}
									fill
									sizes="260px"
									className="object-contain drop-shadow-[0_20px_34px_rgba(0,0,0,0.35)]"
								/>
							</div>
						) : (
							<div className="relative h-full w-full overflow-hidden rounded-2xl shadow-[0_18px_36px_rgba(0,0,0,0.28)] ring-1 ring-black/10 dark:ring-white/10">
								<Image
									src={currentSlide.src}
									alt={currentSlide.alt}
									fill
									sizes="(max-width: 880px) 92vw, 760px"
									className="object-cover object-[50%_76%]"
								/>
							</div>
						)}
					</motion.div>
				</AnimatePresence>
			</div>

			<div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
				<p className="text-[12px] font-medium text-[#102942]/80 dark:text-[#A5B7C9]">
					{currentSlide.caption}
				</p>
				<div className="flex items-center gap-1.5" aria-label="Slide controls">
					{slides.map((slide, idx) => {
						const active = idx === slideIndex % slides.length;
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
							onClick={() => {
								setActiveTab(tab.id);
								setSlideIndex(0);
							}}
							className={`inline-flex min-h-10 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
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

function DodoroDocShowcase({ reducedMotion }: { reducedMotion: boolean }) {
	const [slideIndex, setSlideIndex] = useState(0);
	const currentSlide =
		DODORO_SLIDES[slideIndex % DODORO_SLIDES.length] ?? DODORO_SLIDES[0];

	return (
		<div className="overflow-hidden rounded-[28px] bg-[#FAF8F4] p-4 ring-1 ring-black/[0.06] dark:bg-[#161514] dark:ring-white/10 sm:p-6">
			<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F3EFE8] dark:bg-[#1E1C1A]">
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
						className="relative flex h-full w-full items-center justify-center p-4 sm:p-6"
					>
						{currentSlide.frame === "iphone" ? (
							<div className="relative h-full max-h-[396px] drop-shadow-[0_24px_46px_rgba(0,0,0,0.42)]">
								<IphoneProFrame
									finish="black"
									className="h-full"
									screenClassName="bg-[#FAF8F4]"
									sizes="220px"
								>
									<Image
										src={currentSlide.src}
										alt={currentSlide.alt}
										fill
										sizes="220px"
										className="object-cover object-top"
									/>
								</IphoneProFrame>
							</div>
						) : (
							<div className="relative h-full w-full overflow-hidden rounded-xl bg-white/95 shadow-sm ring-1 ring-black/[0.06] dark:bg-[#16181D] dark:ring-white/10">
								<Image
									src={currentSlide.src}
									alt={currentSlide.alt}
									fill
									sizes="(max-width: 880px) 92vw, 760px"
									className="object-contain p-2.5 sm:p-3.5"
								/>
							</div>
						)}
					</motion.div>
				</AnimatePresence>
			</div>

			<div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
				<p className="text-[12px] font-medium text-[#57534E] dark:text-[#A8A29E]">
					{currentSlide.caption}
				</p>
				<div className="flex items-center gap-1.5" aria-label="Slide controls">
					{DODORO_SLIDES.map((slide, idx) => {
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
										? "w-6 bg-[#EA580C] dark:bg-[#FB923C]"
										: "w-2 bg-black/15 hover:bg-black/30 dark:bg-white/25 dark:hover:bg-white/45"
								}`}
							/>
						);
					})}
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
		return (
			<div className="overflow-hidden rounded-[28px] bg-white p-4 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-6">
				<div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F7F6F2] p-4 ring-1 ring-black/[0.05] dark:bg-[#1B1B1E] dark:ring-white/10 sm:p-6">
					<div className="relative h-full max-h-[420px] drop-shadow-[0_22px_38px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_26px_50px_rgba(0,0,0,0.7)]">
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
									aria-label="Dodoro iOS spin-wheel, Belanjo pointer shop, and break timer demo"
									className="h-full w-full object-cover object-top"
								/>
							)}
						</IphoneProFrame>
					</div>
				</div>
				<p className="mt-3.5 px-1 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
					iOS demo · Tactile spin wheel, Belanjo pointer shop &amp; break timer
				</p>
			</div>
		);
	}

	if (project.slug === "word-catch") {
		return (
			<div className="overflow-hidden rounded-[28px] bg-white p-4 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-6">
				<div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F5F5F7] p-6 ring-1 ring-black/[0.05] dark:bg-[#1A1A1E] dark:ring-white/10 sm:p-10">
					<div className="relative w-full max-w-[660px] drop-shadow-[0_22px_40px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_26px_52px_rgba(0,0,0,0.72)]">
						<IphoneProLandscapeFrame
							priority
							screenClassName="bg-[#FAF8F4]"
							sizes="(max-width: 880px) 92vw, 660px"
						>
							{reducedMotion ? (
								<Image
									src="/showcase-assets/04-wordcatch/wordcatch-poster.jpg"
									alt="WordCatch live two-player hand-tracking gameplay"
									fill
									sizes="(max-width: 880px) 88vw, 630px"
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
									aria-label="WordCatch on-device Apple Vision ML hand-tracking gameplay demo"
									className="h-full w-full object-cover object-center"
								/>
							)}
						</IphoneProLandscapeFrame>
						<div className="pointer-events-none absolute -bottom-3 -left-2 z-30 h-14 w-14 overflow-hidden rounded-2xl shadow-lg ring-2 ring-[#F5F5F7] dark:ring-[#1A1A1E]">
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
				<p className="mt-3.5 px-1 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
					iOS demo · On-device Apple Vision ML hand-pose tracking &amp;
					open-palm gameplay
				</p>
			</div>
		);
	}

	if (project.slug === "virtual-button") {
		return (
			<div className="overflow-hidden rounded-[28px] bg-white p-4 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-6">
				<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#FAFAFA] ring-1 ring-black/[0.05] dark:bg-[#18191D] dark:ring-white/10">
					<Image
						src="/showcase-assets/05-other/virtualbutton-wiring.png"
						alt="VirtualButton ESP32-WROOM GPIO wiring schematic"
						fill
						sizes="(max-width: 880px) 100vw, 820px"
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
		);
	}

	if (project.slug === "on-device-spam-check") {
		return (
			<div className="overflow-hidden rounded-[28px] bg-white p-4 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-6">
				<div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F5F5F7] ring-1 ring-black/[0.05] dark:bg-[#18191D] dark:ring-white/10">
					<Image
						src="/images/projects/spam-check-hero.png"
						alt="On-Device Spam Check preview"
						fill
						sizes="(max-width: 880px) 100vw, 820px"
						className="object-contain p-6"
					/>
				</div>
			</div>
		);
	}

	return (
		<div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0"
				style={{
					background: isDark
						? "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.06), transparent 68%)"
						: "radial-gradient(circle at 50% 42%, rgba(0,0,0,0.03), transparent 68%)",
				}}
			/>
			<span
				aria-hidden="true"
				className="relative select-none text-[104px] font-semibold leading-none tracking-[-0.05em] text-[#121212]/80 dark:text-white/85 sm:text-[132px]"
			>
				{projectInitial(project.title)}
			</span>
			<div className="relative mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full bg-[#F3F3F3] px-4 py-1.5 text-[12px] font-medium leading-none text-[#555555] ring-1 ring-black/[0.06] dark:bg-white/[0.06] dark:text-[#A1A1AA] dark:ring-white/10">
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
			</div>
		</div>
	);
}

export function ProjectWrapper({ project, accession, views, next }: Props) {
	const reducedMotion = Boolean(useReducedMotion());
	const [isDark, setIsDark] = useState(false);

	useEffect(() => {
		try {
			const stored = window.localStorage.getItem("gung-theme");
			if (stored === "dark") setIsDark(true);
			else if (stored === "light") setIsDark(false);
		} catch {
			// Ignore storage restrictions
		}
	}, []);

	useEffect(() => {
		const bg = isDark ? "#000000" : "#F0F0F0";
		document.documentElement.classList.toggle("dark", isDark);
		document.body.style.backgroundColor = bg;
	}, [isDark]);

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
				className="min-h-screen bg-[#F0F0F0] font-jakarta text-[#121212] transition-colors duration-300 focus:outline-none dark:bg-[#000000] dark:text-white"
			>
				<div className="mx-auto max-w-[920px] px-4 py-6 sm:px-8 lg:py-10">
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
							<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#666666] dark:text-[#9E9E9E]">
								<span>{platform}</span>
								<span aria-hidden="true" className="opacity-35">
									·
								</span>
								<span className="tabular-nums">{year}</span>
								{project.status && (
									<>
										<span aria-hidden="true" className="opacity-35">
											·
										</span>
										<span>{project.status}</span>
									</>
								)}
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

							<h1 className="mt-3 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#121212] dark:text-white sm:text-[52px]">
								{project.title}
							</h1>

							{(project.description || project.teaser) && (
								<p className="mt-4 max-w-[66ch] text-[17px] leading-[1.6] text-[#555555] dark:text-[#A1A1AA] sm:text-[18px]">
									{project.description || project.teaser}
								</p>
							)}

							{project.tags && project.tags.length > 0 && (
								<div className="mt-5 flex flex-wrap gap-2">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#555555] ring-1 ring-black/[0.06] dark:bg-[#141416] dark:text-[#A1A1AA] dark:ring-white/10"
										>
											{tag}
										</span>
									))}
								</div>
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
								className="mt-8 space-y-6"
							>
								{project.highlights && project.highlights.length > 0 && (
									<section
										aria-label="Project highlights"
										className="rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-8"
									>
										<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
											Highlights
										</p>
										<ul className="mt-4 space-y-3 text-[15px] leading-[1.65] text-[#121212] dark:text-[#E5E5E5]">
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
										className="rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-8"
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
														className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-[#F5F5F7] px-4 py-3 ring-1 ring-black/[0.05] transition-colors hover:bg-[#EAEAEA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#1C1C20] dark:ring-white/10 dark:hover:bg-[#242429]"
													>
														<span className="flex min-w-0 flex-wrap items-center gap-3">
															<span className="inline-flex shrink-0 items-center rounded-full bg-white px-3 py-1 text-[12px] font-semibold leading-[1.33] text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#2A2A30] dark:text-white dark:ring-white/10">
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
							className="doc-mdx-body mt-8 rounded-[28px] bg-white p-6 text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#141416] dark:text-[#E5E5E5] dark:ring-white/10 sm:p-10"
						>
							<p className="mb-6 text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
								Documentation &amp; Case Study
							</p>
							<Mdx code={project.body.code} />
						</motion.section>

						{/* Footer Navigation */}
						<nav
							aria-label="Project pagination"
							className="mt-10 flex flex-col gap-4 border-t border-black/[0.08] pt-8 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between"
						>
							<Link
								href="/projects"
								className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#121212] ring-1 ring-black/[0.06] transition-colors hover:text-[#0071E3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#141416] dark:text-white dark:ring-white/10 dark:hover:text-[#60A5FA]"
							>
								<ArrowLeft className="h-4 w-4" aria-hidden="true" />
								<span>All Projects</span>
							</Link>

							{next && (
								<Link
									href={`/projects/${next.slug}`}
									className="group inline-flex min-h-11 items-center justify-between gap-3 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#121212] ring-1 ring-black/[0.06] transition-colors hover:text-[#0071E3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#141416] dark:text-white dark:ring-white/10 dark:hover:text-[#60A5FA]"
								>
									<span>Next: {next.title}</span>
									<ArrowRight
										className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
										aria-hidden="true"
									/>
								</Link>
							)}
						</nav>
					</article>
				</div>
			</main>
			<ReportView slug={project.slug} />
		</>
	);
}
