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

const LOOP_DURATION_MS = SLIDE_DURATION_MS * DASHBOARD_SLIDES.length;
const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function resolveSlide(elapsedMs: number): DashboardSlideId {
	const t =
		((elapsedMs % LOOP_DURATION_MS) + LOOP_DURATION_MS) % LOOP_DURATION_MS;
	const idx = Math.min(
		DASHBOARD_SLIDES.length - 1,
		Math.floor(t / SLIDE_DURATION_MS),
	);
	return DASHBOARD_SLIDES[idx].id;
}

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
	const elapsedRef = useRef(0);
	const lastFrameRef = useRef<number | null>(null);
	const [isInView, setIsInView] = useState(true);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [activeSlide, setActiveSlide] = useState<DashboardSlideId>("main");

	useEffect(() => {
		if (reducedMotion) return;
		const node = stageRef.current;
		if (!node || typeof IntersectionObserver === "undefined") return;

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (entry) {
					setIsInView(entry.isIntersecting);
				}
			},
			{ threshold: 0.15 },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, [reducedMotion]);

	useEffect(() => {
		if (reducedMotion || typeof document === "undefined") return;
		const handleVisibility = () => setIsPageVisible(!document.hidden);
		handleVisibility();
		document.addEventListener("visibilitychange", handleVisibility);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibility);
		};
	}, [reducedMotion]);

	useEffect(() => {
		if (reducedMotion) {
			lastFrameRef.current = null;
			setActiveSlide("main");
			return;
		}
		setActiveSlide(resolveSlide(elapsedRef.current));
	}, [reducedMotion]);

	useEffect(() => {
		if (reducedMotion || !isInView || !isPageVisible) {
			lastFrameRef.current = null;
			return;
		}

		let rafId = 0;

		const tick = (now: number) => {
			if (lastFrameRef.current !== null) {
				const delta = Math.min(now - lastFrameRef.current, 100);
				elapsedRef.current = (elapsedRef.current + delta) % LOOP_DURATION_MS;
			}
			lastFrameRef.current = now;

			const next = resolveSlide(elapsedRef.current);
			setActiveSlide((prev) => (prev === next ? prev : next));

			rafId = window.requestAnimationFrame(tick);
		};

		rafId = window.requestAnimationFrame(tick);
		return () => {
			window.cancelAnimationFrame(rafId);
			lastFrameRef.current = null;
		};
	}, [reducedMotion, isInView, isPageVisible]);

	const currentSlide: DashboardSlideId = reducedMotion ? "main" : activeSlide;

	return (
		<span
			ref={stageRef}
			className="relative flex min-h-[252px] w-full flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#EAF9FF] ring-1 ring-[#9FD8F5] transition-colors duration-300 dark:bg-[#0D141E] dark:ring-[#2B3D4F] lg:min-h-[268px]"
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
					loading="eager"
					sizes="28px"
					className="object-cover"
				/>
			</span>

			{/* Live macOS BocilDashboard + Floating 3D-Printed Botcil Cutout */}
			<span className="relative z-10 flex h-full w-full items-end justify-start px-3.5 pb-4 pt-14 lg:justify-center lg:px-8 lg:pb-5 lg:pt-12">
				<span className="relative flex w-full max-w-[560px] items-end justify-start">
					{/* Crisp macOS Window Frame */}
					<span className="relative block w-[82%] max-w-[430px] overflow-hidden rounded-[12px] bg-white shadow-[0_14px_30px_-8px_rgba(16,41,66,0.22)] ring-1 ring-[#9FD8F5] transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-[#151E2B] dark:shadow-[0_16px_34px_rgba(0,0,0,0.65)] dark:ring-[#2B3D4F]">
						{/* Slim macOS Window Header */}
						<span className="flex h-4 items-center gap-1 border-b border-[#D8ECFA] bg-[#F5FCFF] px-2 dark:border-[#1E2D3D] dark:bg-[#101824]">
							<span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]/80" />
							<span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]/80" />
							<span className="h-1.5 w-1.5 rounded-full bg-[#28C840]/80" />
						</span>

						{/* Fixed 2880/1794 Dashboard Screen Viewport */}
						<span className="relative block aspect-[2880/1794] w-full overflow-hidden bg-[#EAF9FF]">
							{DASHBOARD_SLIDES.map((slide) => {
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
											priority={slide.id === "main"}
											loading="eager"
											sizes="(max-width: 1024px) 78vw, 430px"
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
						animate={reducedMotion ? { y: 0 } : { y: [0, -4, 0] }}
						transition={
							reducedMotion
								? { duration: 0 }
								: {
										duration: 3.4,
										repeat: Number.POSITIVE_INFINITY,
										ease: "easeInOut",
								  }
						}
						className="pointer-events-none absolute -bottom-2 right-0 z-20 block aspect-[896/1185] w-[34%] max-w-[132px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.38)] will-change-transform lg:right-2 lg:max-w-[152px]"
					>
						<Image
							src="/showcase-assets/02-botcil/botcil-robot-cutout.png"
							alt="3D-printed Botcil desk companion robot chassis"
							fill
							priority
							loading="eager"
							sizes="152px"
							className="object-contain"
						/>

						{/* Live Glowing #78D8F8 Cyan OLED Eyes mapped cleanly onto Botcil's matte-black screen */}
						<span
							aria-hidden="true"
							className="absolute left-[18%] top-[33%] flex h-[25%] w-[36%] -rotate-[1.5deg] items-center justify-center gap-[18%]"
						>
							<motion.span
								animate={
									reducedMotion ? { scaleY: 1 } : { scaleY: [1, 1, 0.14, 1, 1] }
								}
								transition={
									reducedMotion
										? { duration: 0 }
										: {
												duration: 3.6,
												times: [0, 0.86, 0.9, 0.94, 1],
												repeat: Number.POSITIVE_INFINITY,
												ease: "easeInOut",
										  }
								}
								className="block h-[54%] w-[24%] rounded-full bg-[#78D8F8] shadow-[0_0_10px_rgba(120,216,248,0.95)]"
							/>
							<motion.span
								animate={
									reducedMotion ? { scaleY: 1 } : { scaleY: [1, 1, 0.14, 1, 1] }
								}
								transition={
									reducedMotion
										? { duration: 0 }
										: {
												duration: 3.6,
												times: [0, 0.86, 0.9, 0.94, 1],
												repeat: Number.POSITIVE_INFINITY,
												ease: "easeInOut",
										  }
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
