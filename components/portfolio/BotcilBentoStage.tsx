"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ViewportVideo } from "./AppleDeviceFrames";

type BotcilBentoStageProps = {
	isDark: boolean;
	reducedMotion: boolean;
	paused?: boolean;
};

type DashboardSlideId = "main" | "bocam" | "calendar" | "settings";

const SLIDE_DURATION_MS = 2800;

const DASHBOARD_SLIDES: readonly {
	id: DashboardSlideId;
	src: string;
	alt: string;
}[] = [
	{
		id: "main",
		src: "/showcase-assets/02-botcil/dashboard-main.png",
		alt: "BocilDashboard macOS Home screen with pixel greeting and interactive robot avatar",
	},
	{
		id: "bocam",
		src: "/showcase-assets/02-botcil/dashboard-bocam.png",
		alt: "BocilDashboard macOS Bocam deep-work Apple Vision posture and phone distraction monitor",
	},
	{
		id: "calendar",
		src: "/showcase-assets/02-botcil/dashboard-calendar.png",
		alt: "BocilDashboard macOS Calendar timeline and daily tasks workspace",
	},
	{
		id: "settings",
		src: "/showcase-assets/02-botcil/dashboard-settings.png",
		alt: "BocilDashboard macOS Settings showing AI personas and robot link",
	},
] as const;

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Animated Botcil / Buddy Bento stage built in Botcil's own brand language
 * (`#EAF9FF` / `#0D141E` dot-grid, `#78D8F8` cyan OLED accent):
 * Pairs the live macOS BocilDashboard window cycling views on the left with
 * a real looping hardware video card of Botcil tapping, blinking its cyan OLED
 * eyes, and driving forward on its N20 gear-motor wheels on the right.
 *
 * Strictly uses phrasing elements (`<span>`, `<Image>`, `<ViewportVideo>`) so it
 * remains valid HTML inside the Bento card's `<button type="button">` trigger.
 */
export function BotcilBentoStage({
	isDark,
	reducedMotion,
	paused = false,
}: BotcilBentoStageProps) {
	const stageRef = useRef<HTMLSpanElement | null>(null);
	const [isInView, setIsInView] = useState(false);
	const [hasEntered, setHasEntered] = useState(false);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [activeSlideIndex, setActiveSlideIndex] = useState(0);
	const [dashboardLoaded, setDashboardLoaded] = useState(false);

	useEffect(() => {
		const node = stageRef.current;
		if (!node || typeof IntersectionObserver === "undefined") {
			setIsInView(true);
			setHasEntered(true);
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (entry) {
					setIsInView(entry.isIntersecting);
					if (entry.isIntersecting) {
						setHasEntered(true);
					}
				}
			},
			{ threshold: 0.15 },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (typeof document === "undefined") return;
		const handleVisibility = () => setIsPageVisible(!document.hidden);
		handleVisibility();
		document.addEventListener("visibilitychange", handleVisibility);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibility);
		};
	}, []);

	const shouldAnimate = isInView && isPageVisible && !reducedMotion && !paused;

	useEffect(() => {
		if (reducedMotion) {
			setActiveSlideIndex(0);
		}
	}, [reducedMotion]);

	useEffect(() => {
		if (!shouldAnimate) return;
		const intervalId = window.setInterval(() => {
			setActiveSlideIndex((prev) => (prev + 1) % DASHBOARD_SLIDES.length);
		}, SLIDE_DURATION_MS);
		return () => window.clearInterval(intervalId);
	}, [shouldAnimate]);

	const currentSlide: DashboardSlideId = reducedMotion
		? "main"
		: DASHBOARD_SLIDES[activeSlideIndex].id;

	return (
		<span
			ref={stageRef}
			className="relative flex min-h-[252px] w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#EAF9FF] ring-1 ring-[#9FD8F5] transition-colors duration-300 dark:bg-[#0D141E] dark:ring-[#2B3D4F] lg:min-h-[268px] 2xl:min-h-[316px] min-[1920px]:min-h-[348px]"
		>
			{/* Botcil signature dot-grid canvas */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0"
				style={{
					backgroundImage: isDark
						? "radial-gradient(rgba(120, 216, 248, 0.16) 1px, transparent 1px)"
						: "radial-gradient(rgba(16, 41, 66, 0.11) 1px, transparent 1px)",
					backgroundSize: "14px 14px",
				}}
			/>

			{/* Subtle cyan OLED ambient floor glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0"
				style={{
					background: isDark
						? "radial-gradient(ellipse 70% 60% at 68% 62%, rgba(120, 216, 248, 0.16), transparent 70%)"
						: "radial-gradient(ellipse 70% 60% at 68% 62%, rgba(120, 216, 248, 0.28), transparent 70%)",
				}}
			/>

			{/* Top-Left Pixel Botcil App Badge */}
			<span className="pointer-events-none absolute left-3.5 top-3.5 z-30 block h-7 w-7 overflow-hidden rounded-lg bg-[#EAF9FF] shadow-sm ring-1 ring-[#9FD8F5] dark:bg-[#151E2B] dark:ring-[#2B3D4F]">
				<Image
					src="/showcase-assets/02-botcil/botcil-logo.png"
					alt="Botcil app icon"
					fill
					sizes="28px"
					className="object-cover"
				/>
			</span>

			{/* Live macOS BocilDashboard + Floating Live Physical Robot Motion Card */}
			<span className="relative z-10 flex h-full w-full items-end justify-start px-3.5 pb-4 pt-14 lg:justify-center lg:px-8 lg:pb-5 lg:pt-12">
				<span className="relative flex w-full max-w-[560px] items-end justify-start 2xl:max-w-[670px] min-[1920px]:max-w-[740px]">
					{/* Crisp macOS Window Frame */}
					<span className="relative block w-[75%] max-w-[400px] overflow-hidden rounded-[12px] bg-white shadow-[0_14px_30px_-8px_rgba(16,41,66,0.22)] ring-1 ring-[#9FD8F5] transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-[#151E2B] dark:shadow-[0_16px_34px_rgba(0,0,0,0.65)] dark:ring-[#2B3D4F] sm:w-[76%] 2xl:max-w-[485px] min-[1920px]:max-w-[540px]">
						{/* Slim macOS Window Header */}
						<span className="flex h-4 items-center gap-1 border-b border-[#D8ECFA] bg-[#F5FCFF] px-2 dark:border-[#1E2D3D] dark:bg-[#101824]">
							<span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]/80" />
							<span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]/80" />
							<span className="h-1.5 w-1.5 rounded-full bg-[#28C840]/80" />
						</span>

						{/* Fixed 2880/1794 Dashboard Screen Viewport */}
						<span className="relative block aspect-[2880/1794] w-full overflow-hidden bg-[#EAF9FF] dark:bg-[#101824]">
							<span
								aria-hidden="true"
								data-loaded={dashboardLoaded ? "true" : undefined}
								className={`skeleton-shimmer pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
									dashboardLoaded ? "opacity-0" : "opacity-100"
								}`}
							/>
							{DASHBOARD_SLIDES.filter(
								(slide) => hasEntered || slide.id === "main",
							).map((slide) => {
								const isActive = currentSlide === slide.id;
								return (
									<motion.span
										key={slide.id}
										aria-hidden={!isActive}
										initial={false}
										animate={{
											opacity: isActive ? 1 : 0,
										}}
										transition={
											reducedMotion
												? { duration: 0 }
												: { duration: 0.45, ease: SMOOTH_EASE }
										}
										className={`pointer-events-none absolute inset-0 block ${
											isActive ? "z-10" : "z-0"
										}`}
									>
										<Image
											src={slide.src}
											alt={slide.alt}
											fill
											sizes="(max-width: 1024px) 76vw, (max-width: 1535px) 400px, 540px"
											onLoad={() => {
												if (slide.id === "main" || isActive) {
													setDashboardLoaded(true);
												}
											}}
											className="object-cover object-top"
										/>
									</motion.span>
								);
							})}
						</span>
					</span>

					{/* Foreground Floating Live Hardware Video Card (9:16 real Botcil moving, blinking, & rolling) */}
					<span className="pointer-events-none absolute -bottom-1 right-0 z-20 block aspect-[9/16] w-[28%] max-w-[118px] overflow-hidden rounded-[16px] bg-[#0D141E] shadow-[0_18px_36px_rgba(16,41,66,0.34)] ring-2 ring-white/95 transition-transform duration-300 group-hover:-translate-y-1 dark:shadow-[0_20px_42px_rgba(0,0,0,0.78)] dark:ring-white/15 sm:max-w-[130px] lg:right-2 lg:max-w-[138px] 2xl:max-w-[164px] min-[1920px]:max-w-[180px]">
						<ViewportVideo
							src="/showcase-assets/02-botcil/botcil-robot-reel.mp4"
							poster="/showcase-assets/02-botcil/botcil-robot-poster.jpg"
							alt="Physical Botcil robot tapping to listen, animating cyan OLED eyes, and rolling forward on its wheels"
							reducedMotion={reducedMotion}
							paused={paused}
							skeletonTone="dark"
							skeletonVariant="iphone-portrait"
							sizes="(max-width: 1024px) 28vw, 180px"
							className="h-full w-full object-cover object-center"
						/>
					</span>
				</span>
			</span>
		</span>
	);
}

export default BotcilBentoStage;
