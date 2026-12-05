"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { IphoneProFrame, MacBookPro16Frame } from "./AppleDeviceFrames";

type AdaPenyuBentoStageProps = {
	reducedMotion: boolean;
};

type ActiveDevice = "ios" | "mac";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

// Safety fallback durations if a browser throttles or drops `ended` events
const IOS_FALLBACK_MS = 11600;
const MAC_FALLBACK_MS = 11200;

/**
 * Agency-grade dual-device cinematic rack-focus stage for AdaPenyu:
 *   - Uses real official open-source Apple hardware bezels:
 *     iPhone 17 Pro (Silver) + MacBook Pro 16 (Silver)
 *   - Act 1 (iOS Hero): MacBook Pro 16 rests softly dimmed on the left
 *     (`opacity: 0.36`, subtle depth blur) while iPhone 17 Pro takes sharp
 *     center-right hero focus playing `adapenyu-ios-reel.mp4` (11.0s).
 *   - Act 2 (Mac Hero): Seamless 0.9s rack-focus glide brings MacBook Pro 16
 *     into full sharp center focus playing `adapenyu-mac-reel.mp4` (10.5s),
 *     while iPhone 17 Pro retreats gently to the right edge (`opacity: 0.28`,
 *     subtle depth blur) with zero overlap across Mac's screen and zero z-pop.
 *
 * Both `<video>` elements stay permanently mounted with `preload="auto"` so
 * decoded frames stay warm and transitions never flash or unmount.
 */
export function AdaPenyuBentoStage({ reducedMotion }: AdaPenyuBentoStageProps) {
	const stageRef = useRef<HTMLSpanElement | null>(null);
	const iosVideoRef = useRef<HTMLVideoElement | null>(null);
	const macVideoRef = useRef<HTMLVideoElement | null>(null);

	const [activeDevice, setActiveDevice] = useState<ActiveDevice>("ios");
	const [isInView, setIsInView] = useState(true);
	const [isPageVisible, setIsPageVisible] = useState(true);

	const canPlay = !reducedMotion && isInView && isPageVisible;

	const advanceTo = useCallback((next: ActiveDevice) => {
		setActiveDevice(next);
	}, []);

	// Pause video playback automatically when scrolled offscreen.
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
		const onVis = () => setIsPageVisible(!document.hidden);
		onVis();
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	}, [reducedMotion]);

	// Synchronize active <video> playback with rack-focus handoff + visibility.
	useEffect(() => {
		const activeVideo =
			activeDevice === "ios" ? iosVideoRef.current : macVideoRef.current;
		const inactiveVideo =
			activeDevice === "ios" ? macVideoRef.current : iosVideoRef.current;

		if (inactiveVideo && !inactiveVideo.paused) {
			inactiveVideo.pause();
		}

		if (!activeVideo) return;

		if (!canPlay) {
			activeVideo.pause();
			return;
		}

		try {
			activeVideo.currentTime = 0;
		} catch {
			// Ignore seek before metadata is loaded
		}

		const playPromise = activeVideo.play();
		if (playPromise && typeof playPromise.catch === "function") {
			playPromise.catch(() => {
				// Autoplay blocked — fallback timer still advances cleanly
			});
		}

		const fallbackTimer = window.setTimeout(
			() => {
				advanceTo(activeDevice === "ios" ? "mac" : "ios");
			},
			activeDevice === "ios" ? IOS_FALLBACK_MS : MAC_FALLBACK_MS,
		);

		return () => {
			window.clearTimeout(fallbackTimer);
		};
	}, [activeDevice, canPlay, advanceTo]);

	// Reduced motion: calm static composition of both official Apple devices.
	if (reducedMotion) {
		return (
			<span
				ref={stageRef}
				className="relative my-2 flex min-h-[272px] w-full flex-1 items-center justify-center pt-10 pb-2 sm:min-h-[314px] sm:pt-8"
			>
				<span className="relative flex w-full max-w-[560px] items-end justify-center px-2">
					<span className="relative block w-[74%] max-w-[420px] shrink-0 opacity-90 drop-shadow-[0_24px_46px_rgba(0,0,0,0.68)]">
						<MacBookPro16Frame priority sizes="(max-width: 1024px) 74vw, 420px">
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg"
								alt="AdaPenyu for Mac dashboard overview"
								fill
								priority
								sizes="(max-width: 1024px) 62vw, 350px"
								className="object-cover object-top"
							/>
						</MacBookPro16Frame>
					</span>

					<span className="relative z-20 -ml-10 mb-0.5 block w-[24%] max-w-[130px] shrink-0 drop-shadow-[0_26px_48px_rgba(0,0,0,0.78)]">
						<IphoneProFrame finish="silver" priority sizes="130px">
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-ios-poster.jpg"
								alt="AdaPenyu iOS facial-scale comparison"
								fill
								priority
								sizes="130px"
								className="object-cover object-top"
							/>
						</IphoneProFrame>
					</span>
				</span>
			</span>
		);
	}

	const isIos = activeDevice === "ios";

	return (
		<span
			ref={stageRef}
			className="relative my-2 flex min-h-[276px] w-full flex-1 items-center justify-center pt-10 pb-2 sm:min-h-[318px] sm:pt-8"
		>
			{/* Soft neutral studio spotlight behind foreground hero hardware */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-4 bottom-2 opacity-85"
				style={{
					background:
						"radial-gradient(ellipse 62% 56% at 50% 54%, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02) 48%, transparent 74%)",
				}}
			/>

			<span className="relative z-10 block h-[252px] w-full max-w-[580px] sm:h-[292px]">
				{/* MacBook Pro 16 (Silver) — Left ambient dimmed depth in iOS Act; sharp center hero in Mac Act */}
				<motion.span
					initial={false}
					animate={
						isIos
							? {
									opacity: 0.36,
									x: "-12%",
									y: 8,
									scale: 0.86,
									filter: "blur(1.4px)",
							  }
							: {
									opacity: 1,
									x: "-4%",
									y: 0,
									scale: 1,
									filter: "blur(0px)",
							  }
					}
					transition={{ duration: 0.88, ease: CINEMA_EASE }}
					className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
				>
					<span className="relative block w-[78%] max-w-[446px] drop-shadow-[0_28px_52px_rgba(0,0,0,0.72)] transition-transform duration-300 group-hover:-translate-y-0.5">
						<MacBookPro16Frame priority sizes="(max-width: 1024px) 78vw, 446px">
							<video
								ref={macVideoRef}
								src="/showcase-assets/01-adapenyu/adapenyu-mac-reel.mp4"
								poster="/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg"
								muted
								playsInline
								preload="auto"
								onEnded={() => advanceTo("ios")}
								className="h-full w-full object-cover object-top"
							/>
						</MacBookPro16Frame>
					</span>
				</motion.span>

				{/* iPhone 17 Pro (Silver) — Sharp center-right hero in iOS Act; dimmed right ambient companion in Mac Act */}
				<motion.span
					initial={false}
					animate={
						isIos
							? {
									opacity: 1,
									x: "16%",
									y: -2,
									scale: 1,
									filter: "blur(0px)",
							  }
							: {
									opacity: 0.28,
									x: "40%",
									y: 12,
									scale: 0.78,
									filter: "blur(1.6px)",
							  }
					}
					transition={{ duration: 0.88, ease: CINEMA_EASE }}
					className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center will-change-transform"
				>
					<span className="relative block h-[242px] shrink-0 drop-shadow-[0_30px_58px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-[280px]">
						<IphoneProFrame
							finish="silver"
							priority
							className="h-full"
							sizes="(max-width: 1024px) 34vw, 150px"
						>
							<video
								ref={iosVideoRef}
								src="/showcase-assets/01-adapenyu/adapenyu-ios-reel.mp4"
								poster="/showcase-assets/01-adapenyu/adapenyu-ios-poster.jpg"
								muted
								playsInline
								preload="auto"
								onEnded={() => advanceTo("mac")}
								className="h-full w-full object-cover object-top"
							/>
						</IphoneProFrame>
					</span>
				</motion.span>
			</span>
		</span>
	);
}

export default AdaPenyuBentoStage;
