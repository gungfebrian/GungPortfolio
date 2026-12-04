"use client";

import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type AdaPenyuBentoStageProps = {
	reducedMotion: boolean;
};

type SceneIndex = 0 | 1 | 2;
type StagePhase = "scan" | "match" | "h3-sync" | "offline-catalogue";

type SceneDefinition = {
	index: SceneIndex;
	shortLabel: string;
	fullLabel: string;
};

const SCENE_DURATION_MS = 4000;
const SCENE_COUNT = 3;
const LOOP_DURATION_MS = SCENE_DURATION_MS * SCENE_COUNT;
const MATCH_LOCK_OFFSET_MS = 1850;

const SCENES: readonly SceneDefinition[] = [
	{
		index: 0,
		shortLabel: "01 Photo-ID",
		fullLabel: "01 Photo-ID",
	},
	{
		index: 1,
		shortLabel: "02 H3 Map",
		fullLabel: "02 H3 Map",
	},
	{
		index: 2,
		shortLabel: "03 Offline",
		fullLabel: "03 Offline Sync",
	},
] as const;

const IPHONE_SCREENS = [
	{
		id: "camera",
		src: "/images/projects/ada-penyu/ios-camera.webp",
		alt: "AdaPenyu iOS field camera capturing sea turtle facial scales",
	},
	{
		id: "match",
		src: "/images/projects/ada-penyu/ios-match.webp",
		alt: "AdaPenyu iOS facial-scale AI match verification showing 94% match for Benjamin",
	},
	{
		id: "map",
		src: "/images/projects/ada-penyu/ios-map.webp",
		alt: "AdaPenyu iOS field sighting map along Kuta Beach",
	},
	{
		id: "catalogue",
		src: "/images/projects/ada-penyu/ios-catalogue.webp",
		alt: "AdaPenyu iOS offline sea turtle catalogue with individual profiles",
	},
] as const;

type IphoneScreenId = typeof IPHONE_SCREENS[number]["id"];

const KEYNOTE_EASE = [0.22, 1, 0.36, 1] as const;

function resolvePhase(elapsedMs: number): {
	scene: SceneIndex;
	phase: StagePhase;
	sceneProgress: number;
} {
	const wrapped =
		((elapsedMs % LOOP_DURATION_MS) + LOOP_DURATION_MS) % LOOP_DURATION_MS;
	const rawScene = Math.min(
		SCENE_COUNT - 1,
		Math.floor(wrapped / SCENE_DURATION_MS),
	) as SceneIndex;
	const withinScene = wrapped - rawScene * SCENE_DURATION_MS;
	const sceneProgress = Math.min(
		1,
		Math.max(0, withinScene / SCENE_DURATION_MS),
	);

	let phase: StagePhase;
	if (rawScene === 0) {
		phase = withinScene < MATCH_LOCK_OFFSET_MS ? "scan" : "match";
	} else if (rawScene === 1) {
		phase = "h3-sync";
	} else {
		phase = "offline-catalogue";
	}

	return {
		scene: rawScene,
		phase,
		sceneProgress,
	};
}

function getActiveIphoneScreen(phase: StagePhase): IphoneScreenId {
	switch (phase) {
		case "scan":
			return "camera";
		case "match":
			return "match";
		case "h3-sync":
			return "map";
		case "offline-catalogue":
			return "catalogue";
	}
}

function getStatusBadge(phase: StagePhase): {
	label: string;
	kind: "scanning" | "verified" | "sync" | "offline";
} {
	switch (phase) {
		case "scan":
			return { label: "Scanning scales…", kind: "scanning" };
		case "match":
			return { label: "94% Match · Benjamin", kind: "verified" };
		case "h3-sync":
			return { label: "H3 Res 6 · Syncing", kind: "sync" };
		case "offline-catalogue":
			return { label: "2,033 Sightings", kind: "offline" };
	}
}

/**
 * Deterministic 3-scene (12s loop) multi-device product stage for the AdaPenyu
 * flagship Bento card. Strictly uses phrasing elements (`<span>`, `<svg>`) so it
 * remains 100% valid HTML inside the card's `<button type="button">` trigger.
 */
export function AdaPenyuBentoStage({ reducedMotion }: AdaPenyuBentoStageProps) {
	const rawSvgId = useId();
	const beamGradId = `ada-beam-grad-${rawSvgId.replace(/:/g, "")}`;

	const stageRef = useRef<HTMLSpanElement | null>(null);
	const elapsedRef = useRef(0);
	const lastFrameRef = useRef<number | null>(null);
	const [isInView, setIsInView] = useState(true);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [scene, setScene] = useState<SceneIndex>(0);
	const [phase, setPhase] = useState<StagePhase>(
		reducedMotion ? "match" : "scan",
	);

	const activeProgress = useMotionValue(reducedMotion ? 1 : 0);

	// Observe card visibility so the rAF choreography pauses cleanly offscreen.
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

	// Pause when browser tab is hidden to avoid wasted wakeups.
	useEffect(() => {
		if (reducedMotion || typeof document === "undefined") return;

		const handleVisibilityChange = () => {
			setIsPageVisible(!document.hidden);
		};

		handleVisibilityChange();
		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibilityChange);
		};
	}, [reducedMotion]);

	// Reset cleanly to iconic Scene 0 verified frame when reducedMotion toggles on.
	useEffect(() => {
		if (reducedMotion) {
			setScene(0);
			setPhase("match");
			activeProgress.set(1);
			lastFrameRef.current = null;
			return;
		}

		const initial = resolvePhase(elapsedRef.current);
		setScene(initial.scene);
		setPhase(initial.phase);
		activeProgress.set(initial.sceneProgress);
	}, [reducedMotion, activeProgress]);

	// Single deterministic timeline clock: drives MotionValue at 60fps with zero
	// React re-renders except at the 4 discrete phase transitions per 12s loop.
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

			const next = resolvePhase(elapsedRef.current);
			activeProgress.set(next.sceneProgress);

			setScene((prev) => (prev === next.scene ? prev : next.scene));
			setPhase((prev) => (prev === next.phase ? prev : next.phase));

			rafId = window.requestAnimationFrame(tick);
		};

		rafId = window.requestAnimationFrame(tick);
		return () => {
			window.cancelAnimationFrame(rafId);
			lastFrameRef.current = null;
		};
	}, [reducedMotion, isInView, isPageVisible, activeProgress]);

	const activeIphone = reducedMotion ? "match" : getActiveIphoneScreen(phase);
	const showMacH3Map = !reducedMotion && scene === 1;
	const showVisionReticle = !reducedMotion && phase === "scan";
	const showMatchLock = !reducedMotion && phase === "match";
	const showSyncTelemetry = !reducedMotion && scene === 1;
	const showSightingsHighlight = !reducedMotion && scene === 2;
	const statusBadge = getStatusBadge(reducedMotion ? "match" : phase);
	const activeSceneMeta = SCENES[reducedMotion ? 0 : scene];

	const macMotion = reducedMotion
		? { scale: 1, y: 0 }
		: scene === 0
		? { scale: [1, 1.015, 1.006], y: 0 }
		: scene === 1
		? { scale: 1.016, y: -2 }
		: { scale: 1, y: 0 };

	const macTransition = reducedMotion
		? { duration: 0 }
		: scene === 0
		? { duration: 4, ease: "easeInOut" as const }
		: { duration: 0.75, ease: KEYNOTE_EASE };

	const iphoneMotion = reducedMotion
		? { y: 0, scale: 1, rotate: 0 }
		: scene === 0
		? { y: -4, scale: 1.016, rotate: -0.35 }
		: scene === 1
		? { y: -1, scale: 1, rotate: 0 }
		: { y: [-2, -5, -2], scale: 1.008, rotate: 0.3 };

	const iphoneTransition = reducedMotion
		? { duration: 0 }
		: scene === 2
		? {
				y: { duration: 3.8, ease: "easeInOut" as const },
				scale: { type: "spring" as const, stiffness: 170, damping: 24 },
				rotate: { type: "spring" as const, stiffness: 170, damping: 24 },
		  }
		: {
				type: "spring" as const,
				stiffness: 170,
				damping: 24,
				mass: 0.9,
		  };

	return (
		<span
			ref={stageRef}
			className="relative my-3 flex min-h-[252px] w-full flex-1 flex-col items-center justify-between pt-10 sm:min-h-[282px] sm:pt-7"
		>
			{/* Subtle studio emerald floor/backdrop glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-6 bottom-6 opacity-90"
				style={{
					background:
						"radial-gradient(ellipse 68% 58% at 50% 56%, rgba(61, 220, 132, 0.14), rgba(16, 185, 129, 0.04) 48%, transparent 74%)",
				}}
			/>

			{/* Dual-Device Hardware Stage: MacBook Pro + Foreground Titanium iPhone 16 Pro */}
			<span className="relative flex w-full flex-1 items-center justify-center">
				<span className="relative flex w-full max-w-[540px] items-end justify-center transition-transform duration-300 group-hover:-translate-y-0.5">
					{/* MacBook Pro Hardware Frame */}
					<motion.span
						animate={macMotion}
						transition={macTransition}
						className="relative block aspect-[1600/973] w-[77%] max-w-[460px] shrink-0 will-change-transform"
					>
						{/* Base layer: mac-overview stays mounted so the aluminum chassis never flickers */}
						<Image
							src="/images/projects/ada-penyu/mac-overview.webp"
							alt="AdaPenyu for Mac analytics workspace showing 457 observed turtles and 2,033 sightings"
							fill
							priority
							sizes="(max-width: 1024px) 77vw, 460px"
							className="object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.68)]"
						/>

						{/* Scene 1 crossfade layer: Uber H3 Hexagonal Spatial Map */}
						<AnimatePresence initial={false}>
							{showMacH3Map ? (
								<motion.span
									key="mac-h3-map"
									initial={{ opacity: 0, scale: 0.994 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 1.004 }}
									transition={{ duration: 0.65, ease: KEYNOTE_EASE }}
									className="pointer-events-none absolute inset-0 will-change-transform"
								>
									<Image
										src="/images/projects/ada-penyu/mac-h3-map.webp"
										alt="AdaPenyu for Mac MapKit view with Uber H3 hexagonal sighting clusters in Bali"
										fill
										loading="eager"
										sizes="(max-width: 1024px) 77vw, 460px"
										className="object-contain"
									/>

									{/* Subtle pulsing emerald H3 cluster beacons */}
									<span
										aria-hidden="true"
										className="absolute left-[61.5%] top-[46.5%] -translate-x-1/2 -translate-y-1/2"
									>
										<motion.span
											initial={{ scale: 0.8, opacity: 0.8 }}
											animate={{ scale: [0.9, 3.1], opacity: [0.75, 0] }}
											transition={{
												duration: 1.9,
												delay: 0.55,
												repeat: Number.POSITIVE_INFINITY,
												ease: "easeOut",
											}}
											className="block h-3.5 w-3.5 rounded-full border border-[#3DDC84] bg-[#3DDC84]/20"
										/>
										<span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3DDC84] shadow-[0_0_8px_rgba(61,220,132,0.9)]" />
									</span>

									<span
										aria-hidden="true"
										className="absolute left-[50.5%] top-[55.5%] -translate-x-1/2 -translate-y-1/2"
									>
										<motion.span
											initial={{ scale: 0.8, opacity: 0.6 }}
											animate={{ scale: [0.9, 2.5], opacity: [0.55, 0] }}
											transition={{
												duration: 2.1,
												delay: 1.05,
												repeat: Number.POSITIVE_INFINITY,
												ease: "easeOut",
											}}
											className="block h-3 w-3 rounded-full border border-[#3DDC84]/80"
										/>
									</span>
								</motion.span>
							) : null}
						</AnimatePresence>

						{/* Scene 2 highlight accent on Confirmed Sightings (2,033) metric card */}
						<AnimatePresence initial={false}>
							{showSightingsHighlight ? (
								<motion.span
									key="mac-sightings-highlight"
									aria-hidden="true"
									initial={{ opacity: 0, scale: 0.96 }}
									animate={{ opacity: [0, 1, 0.72], scale: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.9, ease: KEYNOTE_EASE }}
									className="pointer-events-none absolute left-[73.6%] top-[15%] h-[15.5%] w-[14%] rounded-[5px] bg-[#3DDC84]/10 ring-1 ring-[#3DDC84]/70 shadow-[0_0_18px_rgba(61,220,132,0.28)]"
								/>
							) : null}
						</AnimatePresence>
					</motion.span>

					{/* Foreground Titanium iPhone 16 Pro */}
					<motion.span
						animate={iphoneMotion}
						transition={iphoneTransition}
						className="relative z-10 -ml-10 mt-6 block aspect-[675/1380] w-[26%] max-w-[140px] shrink-0 will-change-transform sm:-ml-12"
					>
						<span className="pointer-events-none absolute inset-0 drop-shadow-[0_24px_48px_rgba(0,0,0,0.74)]">
							{IPHONE_SCREENS.map((screen) => {
								const isActive = activeIphone === screen.id;
								return (
									<motion.span
										key={screen.id}
										aria-hidden={!isActive}
										initial={false}
										animate={{
											opacity: isActive ? 1 : 0,
											scale: isActive ? 1 : 0.988,
										}}
										transition={
											reducedMotion
												? { duration: 0 }
												: { duration: 0.5, ease: KEYNOTE_EASE }
										}
										className={`pointer-events-none absolute inset-0 will-change-transform ${
											isActive ? "z-10" : "z-0"
										}`}
									>
										<Image
											src={screen.src}
											alt={screen.alt}
											fill
											priority={screen.id === "camera" || screen.id === "match"}
											loading="eager"
											sizes="(max-width: 1024px) 26vw, 140px"
											className="object-contain"
										/>
									</motion.span>
								);
							})}
						</span>

						{/* Scene 0a: Minimal Emerald Vision Facial-Scale Reticle + Scan Sweep */}
						<AnimatePresence initial={false}>
							{showVisionReticle ? (
								<motion.span
									key="vision-reticle"
									aria-hidden="true"
									initial={{ opacity: 0, scale: 1.05 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.96 }}
									transition={{ duration: 0.3, ease: KEYNOTE_EASE }}
									className="pointer-events-none absolute inset-x-[13%] top-[23%] bottom-[32%] z-20 overflow-hidden rounded-[6px]"
								>
									{/* Hairline Vision Corner Brackets */}
									<span className="absolute left-0 top-0 h-2.5 w-2.5 rounded-tl-[3px] border-l-[1.5px] border-t-[1.5px] border-[#3DDC84]" />
									<span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-tr-[3px] border-r-[1.5px] border-t-[1.5px] border-[#3DDC84]" />
									<span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-bl-[3px] border-b-[1.5px] border-l-[1.5px] border-[#3DDC84]" />
									<span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-br-[3px] border-b-[1.5px] border-r-[1.5px] border-[#3DDC84]" />

									{/* Full-height tracker so percentage translateY sweeps the entire reticle */}
									<motion.span
										initial={{ y: "6%", opacity: 0 }}
										animate={{
											y: ["6%", "92%", "42%"],
											opacity: [0, 1, 1, 0.8],
										}}
										transition={{
											duration: 1.75,
											ease: "easeInOut",
										}}
										className="absolute inset-0 block will-change-transform"
									>
										<span className="absolute inset-x-0 top-0 block h-6 -translate-y-full bg-gradient-to-b from-transparent to-[#3DDC84]/25" />
										<span className="absolute inset-x-0 top-0 block h-[1.5px] bg-gradient-to-r from-transparent via-[#6EEBA5] to-transparent shadow-[0_0_8px_rgba(61,220,132,0.85)]" />
									</motion.span>
								</motion.span>
							) : null}
						</AnimatePresence>

						{/* Scene 0b: Crisp verification lock-on highlight around 94% Benjamin card */}
						<AnimatePresence initial={false}>
							{showMatchLock ? (
								<motion.span
									key="match-lock"
									aria-hidden="true"
									initial={{ opacity: 0, scale: 0.97 }}
									animate={{ opacity: [0, 0.95, 0.35], scale: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.95, ease: KEYNOTE_EASE }}
									className="pointer-events-none absolute inset-x-[9.5%] top-[42.5%] bottom-[29%] z-20 rounded-[8px] ring-1 ring-[#3DDC84]/75 shadow-[0_0_16px_rgba(61,220,132,0.3)]"
								/>
							) : null}
						</AnimatePresence>

						{/* Scene 1: Live sighting beacon on iOS Kuta Beach turtle pin */}
						<AnimatePresence initial={false}>
							{showSyncTelemetry ? (
								<motion.span
									key="ios-map-beacon"
									aria-hidden="true"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.35 }}
									className="pointer-events-none absolute left-[31.5%] top-[48.5%] z-20 -translate-x-1/2 -translate-y-1/2"
								>
									<motion.span
										animate={{ scale: [0.9, 2.7], opacity: [0.8, 0] }}
										transition={{
											duration: 1.75,
											repeat: Number.POSITIVE_INFINITY,
											ease: "easeOut",
										}}
										className="block h-3 w-3 rounded-full border border-[#3DDC84] bg-[#3DDC84]/20"
									/>
								</motion.span>
							) : null}
						</AnimatePresence>
					</motion.span>

					{/* Scene 1: Luminous Emerald Spatial Sync Telemetry Arc (iPhone -> MacBook H3 Map) */}
					<AnimatePresence initial={false}>
						{showSyncTelemetry ? (
							<motion.svg
								key="sync-telemetry-arc"
								aria-hidden="true"
								viewBox="0 0 540 310"
								fill="none"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.35 }}
								className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
							>
								<title>Spatial H3 sync telemetry arc</title>
								<defs>
									<linearGradient
										id={beamGradId}
										x1="428"
										y1="168"
										x2="262"
										y2="132"
										gradientUnits="userSpaceOnUse"
									>
										<stop offset="0%" stopColor="#3DDC84" stopOpacity="0.15" />
										<stop offset="50%" stopColor="#6EEBA5" stopOpacity="0.9" />
										<stop offset="100%" stopColor="#3DDC84" stopOpacity="0.2" />
									</linearGradient>
								</defs>

								{/* Delicate translucent arc track */}
								<motion.path
									d="M 428 168 Q 350 74 262 132"
									stroke={`url(#${beamGradId})`}
									strokeWidth="1.25"
									strokeLinecap="round"
									initial={{ pathLength: 0, opacity: 0 }}
									animate={{ pathLength: 1, opacity: 0.65 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.85, ease: KEYNOTE_EASE }}
								/>

								{/* Luminous traveling telemetry pulse */}
								<motion.path
									d="M 428 168 Q 350 74 262 132"
									stroke="#8BF5B9"
									strokeWidth="2.4"
									strokeLinecap="round"
									initial={{ pathLength: 0.01, pathOffset: 0, opacity: 0 }}
									animate={{
										pathLength: [0.02, 0.2, 0.04],
										pathOffset: [0, 0.8, 0.98],
										opacity: [0, 1, 0],
									}}
									transition={{
										duration: 1.35,
										delay: 0.15,
										repeat: 1,
										repeatDelay: 0.55,
										ease: KEYNOTE_EASE,
									}}
								/>

								{/* Source node on iPhone */}
								<motion.circle
									cx="428"
									cy="168"
									r="3"
									fill="#3DDC84"
									initial={{ scale: 0, opacity: 0 }}
									animate={{ scale: [0.7, 1.2, 1], opacity: [0, 1, 0.7] }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.6 }}
								/>

								{/* Destination arrival halo on MacBook H3 cluster */}
								<motion.circle
									cx="262"
									cy="132"
									r="3.2"
									fill="#6EEBA5"
									initial={{ scale: 0, opacity: 0 }}
									animate={{ scale: [0, 1.25, 0.9], opacity: [0, 0.95, 0.6] }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.7, delay: 0.5 }}
								/>
							</motion.svg>
						) : null}
					</AnimatePresence>
				</span>
			</span>

			{/* Sleek Dark-Glass Live HUD Strip: Contextual Telemetry + 3-Segment Scene Timeline */}
			<span className="relative z-20 mt-3 flex min-h-[28px] w-full items-center justify-between gap-2">
				{/* Left: Contextual live status micro-pill */}
				<span className="inline-flex h-7 min-w-0 items-center overflow-hidden rounded-full bg-[#0E1714]/85 px-2.5 text-[11px] font-medium leading-none tracking-[-0.01em] text-white/90 ring-1 ring-white/10 backdrop-blur-md">
					<AnimatePresence mode="popLayout" initial={false}>
						<motion.span
							key={statusBadge.label}
							initial={reducedMotion ? false : { opacity: 0, y: 5 }}
							animate={{ opacity: 1, y: 0 }}
							exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
							transition={{ duration: 0.16, ease: KEYNOTE_EASE }}
							className="inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums"
						>
							{statusBadge.kind === "verified" ? (
								<svg
									aria-hidden="true"
									viewBox="0 0 12 12"
									fill="none"
									className="h-3 w-3 shrink-0 text-[#3DDC84]"
								>
									<title>Verified match</title>
									<path
										d="M2.5 6.2 4.8 8.5 9.5 3.5"
										stroke="currentColor"
										strokeWidth="1.6"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							) : (
								<span
									aria-hidden="true"
									className={`h-1.5 w-1.5 shrink-0 rounded-full ${
										statusBadge.kind === "scanning"
											? "bg-[#6EEBA5]"
											: "bg-[#3DDC84]"
									}`}
								/>
							)}
							<span className="truncate">{statusBadge.label}</span>
						</motion.span>
					</AnimatePresence>
				</span>

				{/* Right: Apple Keynote 3-Scene Timeline Progress Pill */}
				<span
					aria-hidden="true"
					className="inline-flex h-7 shrink-0 items-center gap-2 rounded-full bg-[#0E1714]/85 px-2.5 text-[11px] font-medium leading-none tracking-[-0.01em] text-white/80 ring-1 ring-white/10 backdrop-blur-md"
				>
					<AnimatePresence mode="popLayout" initial={false}>
						<motion.span
							key={activeSceneMeta.index}
							initial={reducedMotion ? false : { opacity: 0, y: 4 }}
							animate={{ opacity: 1, y: 0 }}
							exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
							transition={{ duration: 0.16, ease: KEYNOTE_EASE }}
							className="whitespace-nowrap tabular-nums"
						>
							<span className="sm:hidden">{activeSceneMeta.shortLabel}</span>
							<span className="hidden sm:inline">
								{activeSceneMeta.fullLabel}
							</span>
						</motion.span>
					</AnimatePresence>

					<span className="inline-flex items-center gap-1">
						{SCENES.map((item) => {
							const currentScene = reducedMotion ? 0 : scene;
							const isCompleted = item.index < currentScene;
							const isCurrent = item.index === currentScene;

							return (
								<span
									key={item.index}
									className="relative block h-[2.5px] w-3.5 overflow-hidden rounded-full bg-white/15 sm:w-5"
								>
									{isCurrent ? (
										<motion.span
											style={{ scaleX: reducedMotion ? 1 : activeProgress }}
											className="block h-full w-full origin-left rounded-full bg-[#3DDC84] will-change-transform"
										/>
									) : (
										<span
											className="block h-full w-full origin-left rounded-full bg-[#3DDC84]/80 transition-transform duration-300"
											style={{
												transform: isCompleted ? "scaleX(1)" : "scaleX(0)",
											}}
										/>
									)}
								</span>
							);
						})}
					</span>
				</span>
			</span>
		</span>
	);
}

export default AdaPenyuBentoStage;
