"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

export type OpeningSequenceProps = {
	active: boolean;
	bustReady: boolean;
	reducedMotion: boolean;
	onRevealStart: () => void;
	onComplete: () => void;
};

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;
const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

const MIN_DWELL_MS = 1160;
const MAX_WAIT_MS = 1660;
const LIFT_DURATION_MS = 780;

/**
 * Architectural Keynote opening curtain for Gung Febrian's portfolio.
 *
 * Act 1 (0–1.02s): Masked reveal of the geometric `GF.` monogram + split-line
 *   editorial title + whisper-thin hairline while Three.js streams `gung.glb`
 *   underneath so the 3D bust is already alive on frame 1 of the reveal.
 * Act 2 (1.02–1.76s): Mark softly compresses upward while the full-viewport
 *   curtain sweeps smoothly off the top with subtle bottom corner softening,
 *   triggering `onRevealStart` immediately so the Hero & Bento cascade
 *   overlaps cleanly with zero dead pause.
 *
 * Clicking, tapping, or pressing Escape/Space/Enter dismisses immediately.
 */
export function OpeningSequence({
	active,
	bustReady,
	reducedMotion,
	onRevealStart,
	onComplete,
}: OpeningSequenceProps) {
	const [phase, setPhase] = useState<"curtain" | "lifting" | "done">(
		active && !reducedMotion ? "curtain" : "done",
	);
	const [minDwellReached, setMinDwellReached] = useState(false);

	const startedLiftRef = useRef(false);
	const onRevealStartRef = useRef(onRevealStart);
	const onCompleteRef = useRef(onComplete);

	onRevealStartRef.current = onRevealStart;
	onCompleteRef.current = onComplete;

	const beginLift = useCallback(() => {
		if (startedLiftRef.current) return;
		startedLiftRef.current = true;
		setPhase("lifting");
		onRevealStartRef.current();
	}, []);

	// Sync phase when `active` or `reducedMotion` changes (supports `?intro=1` replay & bypass).
	useEffect(() => {
		if (!active || reducedMotion) {
			startedLiftRef.current = true;
			setPhase("done");
			onRevealStartRef.current();
			onCompleteRef.current();
			return;
		}
		startedLiftRef.current = false;
		setMinDwellReached(false);
		setPhase("curtain");
	}, [active, reducedMotion]);

	// Minimum dwell + hard ceiling timers so the opening never flashes too fast
	// and never stalls even on slow networks.
	useEffect(() => {
		if (!active || reducedMotion) return;

		const minTimer = window.setTimeout(() => {
			setMinDwellReached(true);
		}, MIN_DWELL_MS);

		const maxTimer = window.setTimeout(() => {
			beginLift();
		}, MAX_WAIT_MS);

		return () => {
			window.clearTimeout(minTimer);
			window.clearTimeout(maxTimer);
		};
	}, [active, reducedMotion, beginLift]);

	// Lift the moment both minimum choreography dwell and 3D bust readiness align.
	useEffect(() => {
		if (phase !== "curtain") return;
		if (minDwellReached && bustReady) {
			beginLift();
		}
	}, [phase, minDwellReached, bustReady, beginLift]);

	// Finish & unmount completely after the curtain sweep completes.
	useEffect(() => {
		if (phase !== "lifting") return;
		const finishTimer = window.setTimeout(() => {
			setPhase("done");
			onCompleteRef.current();
		}, LIFT_DURATION_MS);

		return () => {
			window.clearTimeout(finishTimer);
		};
	}, [phase]);

	// Keyboard skip (Escape / Space / Enter) during the brief curtain dwell.
	useEffect(() => {
		if (phase !== "curtain") return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (
				event.key === "Escape" ||
				event.key === " " ||
				event.key === "Enter"
			) {
				beginLift();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [phase, beginLift]);

	// Hold document scroll briefly only while the curtain is stationary; release
	// immediately as lifting begins so interaction is never blocked.
	useEffect(() => {
		if (phase !== "curtain") return;
		const prevOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = "hidden";
		return () => {
			document.documentElement.style.overflow = prevOverflow;
		};
	}, [phase]);

	const isLifting = phase === "lifting";

	return (
		<AnimatePresence>
			{phase !== "done" ? (
				<motion.div
					key="portfolio-opening-curtain"
					data-opening-curtain={phase}
					aria-hidden="true"
					onClick={beginLift}
					initial={{
						y: "0%",
						borderBottomLeftRadius: "0px",
						borderBottomRightRadius: "0px",
					}}
					animate={
						isLifting
							? {
									y: "-112%",
									borderBottomLeftRadius: "44px",
									borderBottomRightRadius: "44px",
							  }
							: {
									y: "0%",
									borderBottomLeftRadius: "0px",
									borderBottomRightRadius: "0px",
							  }
					}
					transition={{
						duration: LIFT_DURATION_MS / 1000,
						ease: CURTAIN_EASE,
					}}
					className={`fixed inset-0 z-[400] flex flex-col items-center justify-center overflow-hidden border-b border-black/[0.06] bg-[#F0F0F0] font-jakarta text-[#121212] select-none shadow-[0_28px_72px_rgba(0,0,0,0.12)] will-change-transform dark:border-white/[0.08] dark:bg-[#000000] dark:text-white dark:shadow-[0_28px_72px_rgba(0,0,0,0.8)] ${
						isLifting ? "pointer-events-none" : "cursor-pointer"
					}`}
				>
					{/* Subtle architectural studio radial halo */}
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.72),transparent_60%)] dark:bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.055),transparent_58%)]"
					/>

					{/* Centerpiece: Geometric GF. Monogram + Split-Mask Name + Architectural Hairline */}
					<motion.div
						animate={
							isLifting
								? { opacity: 0, y: -44, scale: 0.97 }
								: { opacity: 1, y: 0, scale: 1 }
						}
						transition={
							isLifting
								? {
										duration: 0.48,
										delay: 0.16,
										ease: [0.4, 0, 0.2, 1],
								  }
								: {
										duration: 0.24,
										ease: EDITORIAL_EASE,
								  }
						}
						className="relative z-10 flex flex-col items-center px-6 text-center"
					>
						{/* Bespoke GF. Monogram — G rises from baseline, F follows, square period pops */}
						<svg
							viewBox="0 0 40 24"
							fill="currentColor"
							className="h-[52px] w-[88px] overflow-hidden text-[#121212] dark:text-white sm:h-[62px] sm:w-[104px]"
							aria-hidden="true"
						>
							<title>Gung Febrian Monogram</title>
							<motion.path
								d="M11.5 3.5C6.8 3.5 3 7.3 3 12s3.8 8.5 8.5 8.5c4.35 0 7.95-3.25 8.44-7.46L20 11.2h-8.2v2.6h5.12c-.68 2.28-2.82 3.9-5.42 3.9-3.15 0-5.7-2.55-5.7-5.7s2.55-5.7 5.7-5.7c1.92 0 3.63.95 4.67 2.42l2.3-1.62A8.46 8.46 0 0 0 11.5 3.5Z"
								initial={{ opacity: 0, y: 6 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									duration: 0.48,
									delay: 0.04,
									ease: EDITORIAL_EASE,
								}}
							/>
							<motion.path
								d="M23 3.5h14v2.8H25.8v4.9h8.8V14h-8.8v6.5H23V3.5Z"
								initial={{ opacity: 0, y: 6 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									duration: 0.48,
									delay: 0.11,
									ease: EDITORIAL_EASE,
								}}
							/>
							<motion.rect
								x={34.2}
								y={17.7}
								width={2.8}
								height={2.8}
								rx={0.4}
								style={{ transformOrigin: "35.6px 19.1px" }}
								initial={{ opacity: 0, scale: 0 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{
									type: "spring",
									stiffness: 520,
									damping: 22,
									delay: 0.26,
								}}
							/>
						</svg>

						{/* Split-mask editorial name */}
						<div className="mt-5 overflow-hidden">
							<motion.p
								initial={{ y: "115%", opacity: 0 }}
								animate={{ y: "0%", opacity: 1 }}
								transition={{
									duration: 0.5,
									delay: 0.16,
									ease: EDITORIAL_EASE,
								}}
								className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#121212] dark:text-white sm:text-[26px]"
							>
								Gung Febrian
							</motion.p>
						</div>

						{/* Split-mask discipline subtitle */}
						<div className="mt-1.5 overflow-hidden">
							<motion.p
								initial={{ y: "115%", opacity: 0 }}
								animate={{ y: "0%", opacity: 1 }}
								transition={{
									duration: 0.48,
									delay: 0.24,
									ease: EDITORIAL_EASE,
								}}
								className="text-[13px] font-medium tracking-[0.01em] text-[#666666] dark:text-[#8E8E93] sm:text-[14px]"
							>
								iOS · Vision · Robotics
							</motion.p>
						</div>

						{/* Whisper-thin architectural hairline progress sweep */}
						<div className="mt-7 h-[1.5px] w-24 overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.12]">
							<motion.div
								initial={{ scaleX: 0 }}
								animate={{ scaleX: 1 }}
								transition={{
									duration: 0.92,
									delay: 0.08,
									ease: [0.22, 1, 0.36, 1],
								}}
								className="h-full w-full origin-left bg-[#121212] dark:bg-white"
							/>
						</div>
					</motion.div>

					{/* Quiet studio coordinate whisper at bottom */}
					<motion.p
						initial={{ opacity: 0, y: 8 }}
						animate={isLifting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
						transition={{
							duration: isLifting ? 0.3 : 0.44,
							delay: isLifting ? 0.08 : 0.3,
							ease: EDITORIAL_EASE,
						}}
						className="pointer-events-none absolute bottom-8 text-[11px] font-medium tracking-[0.04em] text-[#777777] dark:text-[#71717A]"
					>
						Bali, Indonesia · 2026
					</motion.p>
				</motion.div>
			) : null}
		</AnimatePresence>
	);
}

export default OpeningSequence;
