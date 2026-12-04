"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type AdaPenyuBentoStageProps = {
	reducedMotion: boolean;
};

type SpotlightMode = "balanced" | "ios" | "mac";

type IosScreenId = "capture" | "identify" | "match" | "map" | "list";
type MacScreenId = "overview" | "h3" | "trajectory" | "scales";

const PHASE_BALANCED_END_MS = 2200;
const PHASE_IOS_END_MS = 6700;
const LOOP_DURATION_MS = 11200;

const IOS_SCREENS: readonly {
	id: IosScreenId;
	src: string;
	alt: string;
}[] = [
	{
		id: "capture",
		src: "/showcase-assets/01-adapenyu/ios-capture-guide.jpg",
		alt: "AdaPenyu iOS onboarding guide for left and right turtle facial profiles",
	},
	{
		id: "identify",
		src: "/showcase-assets/01-adapenyu/ios-identify-right.jpg",
		alt: "AdaPenyu iOS underwater camera aligning a green sea turtle facial profile",
	},
	{
		id: "match",
		src: "/showcase-assets/01-adapenyu/ios-match-adelotte.jpg",
		alt: "AdaPenyu iOS match confirmation showing 94% head pattern similarity for Adelotte",
	},
	{
		id: "map",
		src: "/showcase-assets/01-adapenyu/ios-map-adelotte.jpg",
		alt: "AdaPenyu iOS Apple Maps view along Kuta Beach showing Adelotte sighting pin",
	},
	{
		id: "list",
		src: "/showcase-assets/01-adapenyu/ios-turtles-list.jpg",
		alt: "AdaPenyu iOS offline catalogue listing 84 individual sea turtles",
	},
] as const;

const MAC_SCREENS: readonly {
	id: MacScreenId;
	src: string;
	alt: string;
	isDiagram?: boolean;
}[] = [
	{
		id: "overview",
		src: "/showcase-assets/01-adapenyu/mac-overview.webp",
		alt: "AdaPenyu for Mac Overview dashboard showing 457 turtles and 2,033 sightings",
	},
	{
		id: "h3",
		src: "/showcase-assets/01-adapenyu/mac-map-bali-penida-h3.jpg",
		alt: "AdaPenyu for Mac MapKit view with Uber H3 hexagonal sighting clusters across Bali and Nusa Penida",
	},
	{
		id: "trajectory",
		src: "/showcase-assets/01-adapenyu/mac-trajectory-adelotte.webp",
		alt: "AdaPenyu for Mac sighting trajectory tracing Adelotte along Kuta coastline",
	},
	{
		id: "scales",
		src: "/showcase-assets/01-adapenyu/web-scale-diagram.jpg",
		alt: "AdaPenyu side-by-side numbered facial-scale contour comparison diagram",
		isDiagram: true,
	},
] as const;

const KEYNOTE_EASE = [0.22, 1, 0.36, 1] as const;

type StageSnapshot = {
	mode: SpotlightMode;
	iosScreen: IosScreenId;
	macScreen: MacScreenId;
};

function resolveStage(elapsedMs: number): StageSnapshot {
	const t =
		((elapsedMs % LOOP_DURATION_MS) + LOOP_DURATION_MS) % LOOP_DURATION_MS;

	if (t < PHASE_BALANCED_END_MS) {
		return {
			mode: "balanced",
			iosScreen: "capture",
			macScreen: "overview",
		};
	}

	if (t < PHASE_IOS_END_MS) {
		const progress =
			(t - PHASE_BALANCED_END_MS) / (PHASE_IOS_END_MS - PHASE_BALANCED_END_MS);
		const iosIndex = Math.min(
			IOS_SCREENS.length - 1,
			Math.floor(progress * IOS_SCREENS.length),
		);
		const iosScreen = IOS_SCREENS[iosIndex].id;
		return {
			mode: "ios",
			iosScreen,
			macScreen: iosScreen === "map" ? "h3" : "overview",
		};
	}

	const progress =
		(t - PHASE_IOS_END_MS) / (LOOP_DURATION_MS - PHASE_IOS_END_MS);
	const macIndex = Math.min(
		MAC_SCREENS.length - 1,
		Math.floor(progress * MAC_SCREENS.length),
	);
	return {
		mode: "mac",
		iosScreen: "match",
		macScreen: MAC_SCREENS[macIndex].id,
	};
}

/**
 * Deterministic 3-phase spotlight stage for the AdaPenyu flagship Bento card:
 * 1) Balanced Hero (Mac + iPhone side-by-side)
 * 2) iPhone Spotlight (Mac glides left & scales down; iPhone grows forward cycling iOS screens)
 * 3) Mac Spotlight (iPhone glides right & scales down; Mac grows center cycling Mac & scale screens)
 *
 * Uses strictly phrasing elements (`<span>`, `<Image>`) so it stays valid HTML
 * inside the card's `<button type="button">` trigger.
 */
export function AdaPenyuBentoStage({ reducedMotion }: AdaPenyuBentoStageProps) {
	const stageRef = useRef<HTMLSpanElement | null>(null);
	const elapsedRef = useRef(0);
	const lastFrameRef = useRef<number | null>(null);
	const [isInView, setIsInView] = useState(true);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [snapshot, setSnapshot] = useState<StageSnapshot>(() =>
		reducedMotion
			? { mode: "balanced", iosScreen: "match", macScreen: "overview" }
			: resolveStage(0),
	);

	// Pause choreography automatically when the card scrolls offscreen.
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

	// Pause when browser tab is hidden.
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

	// Reset cleanly when reducedMotion changes.
	useEffect(() => {
		if (reducedMotion) {
			lastFrameRef.current = null;
			setSnapshot({
				mode: "balanced",
				iosScreen: "match",
				macScreen: "overview",
			});
			return;
		}
		setSnapshot(resolveStage(elapsedRef.current));
	}, [reducedMotion]);

	// Single rAF timeline clock: only triggers React state when discrete screen/mode changes.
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

			const next = resolveStage(elapsedRef.current);
			setSnapshot((prev) =>
				prev.mode === next.mode &&
				prev.iosScreen === next.iosScreen &&
				prev.macScreen === next.macScreen
					? prev
					: next,
			);

			rafId = window.requestAnimationFrame(tick);
		};

		rafId = window.requestAnimationFrame(tick);
		return () => {
			window.cancelAnimationFrame(rafId);
			lastFrameRef.current = null;
		};
	}, [reducedMotion, isInView, isPageVisible]);

	const activeMode: SpotlightMode = reducedMotion ? "balanced" : snapshot.mode;
	const activeIos = reducedMotion ? "match" : snapshot.iosScreen;
	const activeMac = reducedMotion ? "overview" : snapshot.macScreen;

	const macAnimate =
		activeMode === "ios"
			? { x: "-10%", y: 4, scale: 0.89, opacity: 0.72 }
			: activeMode === "mac"
			? { x: "6%", y: -3, scale: 1.07, opacity: 1 }
			: { x: "0%", y: 0, scale: 1, opacity: 1 };

	const iphoneAnimate =
		activeMode === "ios"
			? { x: "-10%", y: -6, scale: 1.14, opacity: 1 }
			: activeMode === "mac"
			? { x: "12%", y: 6, scale: 0.85, opacity: 0.68 }
			: { x: "0%", y: 0, scale: 1, opacity: 1 };

	const deviceTransition = reducedMotion
		? { duration: 0 }
		: { duration: 0.78, ease: KEYNOTE_EASE };

	const screenTransition = reducedMotion
		? { duration: 0 }
		: { duration: 0.42, ease: KEYNOTE_EASE };

	return (
		<span
			ref={stageRef}
			className="relative my-2 flex min-h-[262px] w-full flex-1 flex-col items-center justify-center pt-10 pb-2 sm:min-h-[296px] sm:pt-8"
		>
			{/* AdaPenyu Ocean-Sky Ambient Backdrop Glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-2 bottom-0 opacity-95"
				style={{
					background:
						"radial-gradient(ellipse 68% 58% at 50% 54%, rgba(74, 144, 205, 0.24), rgba(23, 92, 139, 0.09) 48%, transparent 74%)",
				}}
			/>

			{/* Subtle AdaPenyu Layered Ocean Wave Silhouettes along the stage base */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -inset-x-8 -bottom-10 h-28 overflow-hidden opacity-35"
			>
				<Image
					src="/showcase-assets/01-adapenyu/hero-foreground-wave.svg"
					alt=""
					fill
					loading="eager"
					className="object-cover object-top"
				/>
			</span>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -inset-x-8 -bottom-12 h-24 overflow-hidden opacity-45"
			>
				<Image
					src="/showcase-assets/01-adapenyu/hero-frontmost-wave.svg"
					alt=""
					fill
					loading="eager"
					className="object-cover object-top"
				/>
			</span>

			{/* Dual-Device Fixed Hardware Stage */}
			<span className="relative z-10 flex w-full flex-1 items-center justify-center">
				<span className="relative flex w-full max-w-[548px] items-end justify-center px-2 transition-transform duration-300 group-hover:-translate-y-0.5">
					{/* Rock-Solid Fixed MacBook Pro Hardware Frame */}
					<motion.span
						initial={false}
						animate={macAnimate}
						transition={deviceTransition}
						style={{ zIndex: activeMode === "mac" ? 20 : 10 }}
						className="relative block w-[74%] max-w-[416px] shrink-0 will-change-transform"
					>
						{/* Aluminum Display Lid */}
						<span className="relative block rounded-t-[13px] rounded-b-[4px] bg-gradient-to-b from-[#2C333C] via-[#12161B] to-[#0B0E12] p-[5px] pb-[6px] shadow-[0_24px_46px_rgba(0,12,24,0.72)] ring-1 ring-white/20 sm:rounded-t-[15px] sm:p-[6px] sm:pb-[7px]">
							{/* Subtle FaceTime Camera Dot */}
							<span
								aria-hidden="true"
								className="absolute left-1/2 top-[2px] z-20 h-[2.5px] w-[2.5px] -translate-x-1/2 rounded-full bg-white/30 sm:top-[2.5px]"
							/>

							{/* Fixed 16:10 Inner MacBook Viewport */}
							<span className="relative block aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#081520] ring-1 ring-black/60 sm:rounded-[7px]">
								{MAC_SCREENS.map((screen) => {
									const isActive = activeMac === screen.id;
									return (
										<motion.span
											key={screen.id}
											aria-hidden={!isActive}
											initial={false}
											animate={{
												opacity: isActive ? 1 : 0,
												scale: isActive ? 1 : 1.015,
											}}
											transition={screenTransition}
											className={`pointer-events-none absolute inset-0 block will-change-transform ${
												isActive ? "z-10" : "z-0"
											}`}
										>
											{screen.isDiagram ? (
												<span className="flex h-full w-full flex-col justify-between bg-[#eef5fb] p-2.5 sm:p-3.5">
													<span className="flex items-center justify-between gap-2">
														<span className="inline-flex items-center gap-1.5">
															<span className="relative block h-3.5 w-4 shrink-0 sm:h-4 sm:w-5">
																<Image
																	src="/showcase-assets/01-adapenyu/adapenyu-logo-navy.png"
																	alt=""
																	fill
																	loading="eager"
																	sizes="20px"
																	className="object-contain"
																/>
															</span>
															<span className="text-[9px] font-semibold tracking-[-0.01em] text-[#00263c] sm:text-[10px]">
																AdaPenyu · Facial-Scale Matching
															</span>
														</span>
														<span className="rounded-full bg-[#00263c]/10 px-1.5 py-0.5 text-[8px] font-semibold text-[#175C8B] sm:text-[9px]">
															Scute Polygons
														</span>
													</span>
													<span className="relative mt-1.5 block w-full flex-1 overflow-hidden rounded-[6px] bg-white shadow-sm ring-1 ring-[#00263c]/10">
														<Image
															src={screen.src}
															alt={screen.alt}
															fill
															loading="eager"
															sizes="(max-width: 1024px) 74vw, 416px"
															className="object-contain p-1.5"
														/>
													</span>
												</span>
											) : (
												<Image
													src={screen.src}
													alt={screen.alt}
													fill
													priority={screen.id === "overview"}
													loading="eager"
													sizes="(max-width: 1024px) 74vw, 416px"
													className="object-cover object-top"
												/>
											)}
										</motion.span>
									);
								})}
							</span>
						</span>

						{/* Brushed Aluminum MacBook Base Lip */}
						<span
							aria-hidden="true"
							className="relative -mx-[5%] block h-[7px] rounded-b-[8px] rounded-t-[2px] bg-gradient-to-b from-[#D5DCE3] via-[#9AA4AE] to-[#5B6570] shadow-[0_10px_22px_rgba(0,0,0,0.6)] sm:h-[8px]"
						>
							<span className="absolute left-1/2 top-0 h-[3px] w-[15%] -translate-x-1/2 rounded-b-[4px] bg-[#6B7580]/80" />
						</span>
					</motion.span>

					{/* Rock-Solid Fixed Titanium iPhone 16 Pro Hardware Frame */}
					<motion.span
						initial={false}
						animate={iphoneAnimate}
						transition={deviceTransition}
						style={{ zIndex: activeMode === "mac" ? 8 : 20 }}
						className="relative -ml-9 mb-0.5 block w-[23.5%] max-w-[126px] shrink-0 will-change-transform sm:-ml-11"
					>
						<span className="relative block rounded-[20px] bg-gradient-to-b from-[#606B78] via-[#272D35] to-[#181C22] p-[3.5px] shadow-[0_24px_48px_rgba(0,10,20,0.78)] ring-1 ring-white/25 sm:rounded-[24px] sm:p-[4.5px]">
							{/* Inner Display Viewport (screenshots already contain native iOS status bar & Dynamic Island) */}
							<span className="relative block aspect-[472/1024] w-full overflow-hidden rounded-[16.5px] bg-[#00263c] ring-1 ring-black/70 sm:rounded-[19.5px]">
								{IOS_SCREENS.map((screen) => {
									const isActive = activeIos === screen.id;
									return (
										<motion.span
											key={screen.id}
											aria-hidden={!isActive}
											initial={false}
											animate={{
												opacity: isActive ? 1 : 0,
												scale: isActive ? 1 : 1.02,
											}}
											transition={screenTransition}
											className={`pointer-events-none absolute inset-0 block will-change-transform ${
												isActive ? "z-10" : "z-0"
											}`}
										>
											<Image
												src={screen.src}
												alt={screen.alt}
												fill
												priority={
													screen.id === "capture" || screen.id === "match"
												}
												loading="eager"
												sizes="(max-width: 1024px) 24vw, 130px"
												className="object-cover object-top"
											/>
										</motion.span>
									);
								})}
							</span>
						</span>
					</motion.span>
				</span>
			</span>
		</span>
	);
}

export default AdaPenyuBentoStage;
