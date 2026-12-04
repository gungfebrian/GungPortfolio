"use client";

import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { GlassPill } from "@/components/portfolio/GlassPill";
import { Gung3DBust } from "@/components/portfolio/Gung3DBust";

export type SenbuzyHeroStageProps = {
	isDark: boolean;
	hasCustomModel?: boolean;
	onToggleDark: () => void;
	onScrollToWork: () => void;
};

export function SenbuzyHeroStage({
	isDark,
	hasCustomModel = false,
	onToggleDark,
	onScrollToWork,
}: SenbuzyHeroStageProps): JSX.Element {
	const stageRef = useRef<HTMLElement>(null);
	const reducedMotion = Boolean(useReducedMotion());

	const { scrollYProgress } = useScroll({
		target: stageRef,
		offset: ["start start", "end start"],
	});

	// Senbuzy signature scroll-driven editorial dissolution
	const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
	const copyY = useTransform(scrollYProgress, [0, 0.55], [0, -48]);
	const titleLetterSpacing = useTransform(
		scrollYProgress,
		[0, 0.55],
		["-0.04em", "0.14em"],
	);
	const copyBlur = useTransform(
		scrollYProgress,
		[0, 0.55],
		["blur(0px)", "blur(10px)"],
	);

	// Subtle stage recession for the 3D sculpture as the Bento rises into view
	const bustY = useTransform(scrollYProgress, [0, 1], [0, 32]);
	const bustScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

	const stageBackdropStyle = {
		backgroundColor: isDark ? "#111412" : "#D9DFD4",
		backgroundImage: isDark
			? "radial-gradient(64% 70% at 50% 42%, #1C211B 0%, #111412 56%, #080B08 100%)"
			: "linear-gradient(108deg, #E8D5BE 0%, #D9DFD4 46%, #C7CDC3 100%)",
	};

	const bottomFeatherStyle = {
		background: isDark
			? "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.52) 54%, #000000 100%)"
			: "linear-gradient(to bottom, rgba(240, 240, 240, 0) 0%, rgba(240, 240, 240, 0.52) 54%, #F0F0F0 100%)",
	};

	return (
		<section
			ref={stageRef}
			aria-label="Hero introduction"
			style={stageBackdropStyle}
			className="relative h-[74svh] min-h-[480px] max-h-[680px] w-full overflow-hidden font-jakarta transition-[background-color] duration-500 lg:h-[78svh] lg:min-h-[560px] lg:max-h-[710px]"
		>
			{/* Centerpiece WebGL 2.5D Matte Clay Bust in the Upper-Center */}
			<motion.div
				style={reducedMotion ? undefined : { y: bustY, scale: bustScale }}
				className="absolute inset-x-0 top-2 z-[1] h-[70%] w-full sm:top-3 sm:h-[72%] lg:top-3 lg:h-[74%]"
			>
				<Gung3DBust
					variant="stage"
					isDark={isDark}
					hasCustomModel={hasCustomModel}
				/>
			</motion.div>

			{/* Crisp Bottom Gradient Feather Seamlessly Joining the Bento Ground Below */}
			<div
				aria-hidden="true"
				style={bottomFeatherStyle}
				className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20"
			/>

			{/* Hairline Viewfinder Inset Frame + 4 Corner '+' Registration Marks + Corner Metadata */}
			<div className="pointer-events-none absolute inset-3 z-20 rounded-[24px] border border-black/[0.08] dark:border-white/10 sm:inset-5">
				<span
					aria-hidden="true"
					className="absolute left-3.5 top-3 select-none text-[11px] font-light leading-none text-black/30 dark:text-white/30"
				>
					+
				</span>
				<span
					aria-hidden="true"
					className="absolute right-3.5 top-3 select-none text-[11px] font-light leading-none text-black/30 dark:text-white/30"
				>
					+
				</span>
				<span
					aria-hidden="true"
					className="absolute bottom-3 left-3.5 select-none text-[11px] font-light leading-none text-black/30 dark:text-white/30"
				>
					+
				</span>
				<span
					aria-hidden="true"
					className="absolute bottom-3 right-3.5 select-none text-[11px] font-light leading-none text-black/30 dark:text-white/30"
				>
					+
				</span>

				{/* Top-Left Architectural Identity Label */}
				<div className="absolute left-9 top-2.5 select-none text-[11px] font-medium tracking-[-0.01em] text-[#121212]/65 dark:text-white/65 sm:left-10 sm:text-[12px]">
					Gung Febrian · iOS &amp; Vision
				</div>

				{/* Top-Right Compact Night Mode GlassPill (desktop only; mobile header already owns theme toggle) */}
				<div className="pointer-events-auto absolute right-9 top-2 hidden sm:right-10 lg:block">
					<GlassPill
						as="button"
						type="button"
						onClick={onToggleDark}
						tint={isDark ? "dark" : "default"}
						ariaLabel={isDark ? "Switch to light mode" : "Switch to night mode"}
						ariaPressed={isDark}
						className="h-7 text-[11px] font-medium tracking-tight"
						contentClassName="gap-1.5 px-2.5"
					>
						{isDark ? (
							<Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
						) : (
							<Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
						)}
						<span>{isDark ? "Light" : "Night"}</span>
					</GlassPill>
				</div>

				{/* Bottom-Right Vertical Location Signature */}
				<div
					aria-hidden="true"
					className="absolute bottom-9 right-3 hidden select-none text-[11px] font-medium tracking-[0.04em] text-[#121212]/45 dark:text-white/45 sm:bottom-10 sm:right-3.5 sm:block"
					style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
				>
					Bali, Indonesia
				</div>
			</div>

			{/* Lower-Third Editorial Title with Senbuzy Scroll-Driven Copy Dissolution */}
			<div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex flex-col items-center px-6 text-center sm:bottom-9 sm:px-8 lg:bottom-8">
				<motion.div
					style={
						reducedMotion
							? undefined
							: {
									opacity: copyOpacity,
									y: copyY,
									filter: copyBlur,
							  }
					}
					className="flex flex-col items-center"
				>
					<motion.h1
						style={
							reducedMotion ? undefined : { letterSpacing: titleLetterSpacing }
						}
						className="text-[32px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#121212] dark:text-white sm:text-[48px] lg:text-[56px]"
					>
						Hi, I’m Gung.
					</motion.h1>

					<p className="mt-2 max-w-md text-[14px] font-normal leading-[1.45] tracking-[-0.01em] text-[#121212]/70 dark:text-white/70 sm:text-[16px]">
						iOS apps &amp; on-device vision systems.
					</p>

					<button
						type="button"
						onClick={onScrollToWork}
						className="group pointer-events-auto mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] text-[#121212]/60 transition-colors hover:text-[#121212] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:text-white/60 dark:hover:text-white"
					>
						<span>Scroll to explore</span>
						<span
							aria-hidden="true"
							className="inline-block transition-transform duration-200 group-hover:translate-y-0.5"
						>
							↓
						</span>
					</button>
				</motion.div>
			</div>
		</section>
	);
}

export default SenbuzyHeroStage;
