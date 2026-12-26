"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type BotcilBentoStageProps = {
	isDark: boolean;
	reducedMotion: boolean;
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
 * (`#EAF9FF` / `#0D141E` dot-grid, `#78D8F8` cyan OLED eyes):
 * Shows the live macOS BocilDashboard window smoothly cycling views alongside
 * the floating 3D-printed Botcil cutout with live blinking cyan OLED eyes.
 * Physical desk-hardware photography is shown when the Botcil sheet is opened.
 *
 * Strictly uses phrasing elements (`<span>`, `<Image>`) so it remains valid HTML
 * inside the Bento card's `<button type="button">` trigger.
 */
export function BotcilBentoStage({
	isDark,
	reducedMotion,
}: BotcilBentoStageProps) {
	const stageRef = useRef<HTMLSpanElement | null>(null);
	const [isInView, setIsInView] = useState(false);
	const [hasEntered, setHasEntered] = useState(false);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [activeSlideIndex, setActiveSlideIndex] = useState(0);
	const [dashboardLoaded, setDashboardLoaded] = useState(false);
	const [robotLoaded, setRobotLoaded] = useState(false);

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

	const shouldAnimate = isInView && isPageVisible && !reducedMotion;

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

			{/* Live macOS BocilDashboard + Floating 3D-Printed Botcil Cutout */}
			<span className="relative z-10 flex h-full w-full items-end justify-start px-3.5 pb-4 pt-14 lg:justify-center lg:px-8 lg:pb-5 lg:pt-12">
				<span className="relative flex w-full max-w-[560px] items-end justify-start 2xl:max-w-[670px] min-[1920px]:max-w-[740px]">
					{/* Crisp macOS Window Frame */}
					<span className="relative block w-[82%] max-w-[430px] overflow-hidden rounded-[12px] bg-white shadow-[0_14px_30px_-8px_rgba(16,41,66,0.22)] ring-1 ring-[#9FD8F5] transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-[#151E2B] dark:shadow-[0_16px_34px_rgba(0,0,0,0.65)] dark:ring-[#2B3D4F] 2xl:max-w-[520px] min-[1920px]:max-w-[580px]">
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
											sizes="(max-width: 1024px) 82vw, (max-width: 1535px) 430px, 580px"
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

					{/* Foreground Floating 3D-Printed Botcil Cutout with Live Blinking Cyan OLED Eyes */}
					<motion.span
						initial={false}
						animate={shouldAnimate ? { y: [0, -4, 0] } : { y: 0 }}
						transition={
							shouldAnimate
								? {
										duration: 3.4,
										repeat: Number.POSITIVE_INFINITY,
										ease: "easeInOut",
								  }
								: { duration: 0 }
						}
						className={`pointer-events-none absolute -bottom-2 right-0 z-20 block aspect-[896/1185] w-[34%] max-w-[132px] lg:right-2 lg:max-w-[152px] 2xl:max-w-[180px] min-[1920px]:max-w-[198px] ${
							robotLoaded ? "drop-shadow-[0_14px_24px_rgba(0,0,0,0.38)]" : ""
						} ${shouldAnimate ? "will-change-transform" : ""}`}
					>
						<span
							aria-hidden="true"
							data-loaded={robotLoaded ? "true" : undefined}
							className={`pointer-events-none absolute inset-2 z-20 rounded-[22px] bg-[#BCE7FA]/45 ring-1 ring-[#8CCDF0]/45 transition-opacity duration-300 dark:bg-white/[0.05] dark:ring-white/10 ${
								robotLoaded
									? "opacity-0"
									: "animate-pulse opacity-100 motion-reduce:animate-none"
							}`}
						/>
						<Image
							src="/showcase-assets/02-botcil/botcil-robot-cutout.png"
							alt="3D-printed Botcil desk companion robot chassis"
							fill
							sizes="(max-width: 1024px) 34vw, 200px"
							onLoad={() => setRobotLoaded(true)}
							className="object-contain"
						/>

						{/* Live Glowing #78D8F8 Cyan OLED Eyes mapped cleanly onto Botcil's matte-black screen */}
						<span
							aria-hidden="true"
							className={`absolute left-[18%] top-[33%] flex h-[25%] w-[36%] -rotate-[1.5deg] items-center justify-center gap-[18%] transition-opacity duration-300 ${
								robotLoaded ? "opacity-100" : "opacity-0"
							}`}
						>
							<motion.span
								animate={
									shouldAnimate ? { scaleY: [1, 1, 0.14, 1, 1] } : { scaleY: 1 }
								}
								transition={
									shouldAnimate
										? {
												duration: 3.6,
												times: [0, 0.86, 0.9, 0.94, 1],
												repeat: Number.POSITIVE_INFINITY,
												ease: "easeInOut",
										  }
										: { duration: 0 }
								}
								className="block h-[54%] w-[24%] rounded-full bg-[#78D8F8] shadow-[0_0_10px_rgba(120,216,248,0.95)]"
							/>
							<motion.span
								animate={
									shouldAnimate ? { scaleY: [1, 1, 0.14, 1, 1] } : { scaleY: 1 }
								}
								transition={
									shouldAnimate
										? {
												duration: 3.6,
												times: [0, 0.86, 0.9, 0.94, 1],
												repeat: Number.POSITIVE_INFINITY,
												ease: "easeInOut",
										  }
										: { duration: 0 }
								}
								className="block h-[54%] w-[24%] rounded-full bg-[#78D8F8] shadow-[0_0_10px_rgba(120,216,248,0.95)]"
							/>
						</span>
					</motion.span>
				</span>
			</span>
		</span>
	);
}

export default BotcilBentoStage;
