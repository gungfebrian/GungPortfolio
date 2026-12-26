"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IphoneProFrame, MacBookPro16Frame } from "./AppleDeviceFrames";
import { DeviceScreenSkeleton } from "./PortfolioSkeleton";

type AdaPenyuBentoStageProps = {
	reducedMotion: boolean;
	paused?: boolean;
};

type ActiveDevice = "ios" | "mac";

const CINEMA_EASE = [0.19, 1, 0.22, 1] as const;

// Safety fallback durations if a browser throttles or drops `ended` events
const IOS_FALLBACK_MS = 11600;
const MAC_FALLBACK_MS = 11200;

/**
 * Dual-device cinematic rack-focus stage for AdaPenyu:
 *   - Uses official open-source Apple hardware bezels:
 *     iPhone 17 Pro (Silver) + MacBook Pro 16 (Silver)
 *   - Active device ALWAYS takes foreground `z-20` at full `opacity: 1` while
 *     the inactive companion recedes cleanly BEHIND at `z-10` with an internal
 *     matte studio veil ("mengabu") so it never ghosts or bleeds transparently
 *     through the active screen on mobile or desktop.
 *   - Avoids CSS `filter: blur(...)` on live `<video>` layers to prevent Safari
 *     WebKit compositor washout and keep transitions buttery smooth.
 */
export function AdaPenyuBentoStage({
	reducedMotion,
	paused = false,
}: AdaPenyuBentoStageProps) {
	const stageRef = useRef<HTMLSpanElement | null>(null);
	const iosVideoRef = useRef<HTMLVideoElement | null>(null);
	const macVideoRef = useRef<HTMLVideoElement | null>(null);
	const lastActiveDeviceRef = useRef<ActiveDevice | null>(null);

	const [activeDevice, setActiveDevice] = useState<ActiveDevice>("ios");
	const [hasActivatedMac, setHasActivatedMac] = useState(false);
	const [isInView, setIsInView] = useState(true);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [iosPosterLoaded, setIosPosterLoaded] = useState(false);
	const [macPosterLoaded, setMacPosterLoaded] = useState(false);
	const [iosVideoReady, setIosVideoReady] = useState(false);
	const [macVideoReady, setMacVideoReady] = useState(false);

	const canPlay = !reducedMotion && isInView && isPageVisible && !paused;

	const advanceTo = useCallback((next: ActiveDevice) => {
		if (next === "mac") {
			setHasActivatedMac(true);
		}
		setActiveDevice(next);
	}, []);

	useEffect(() => {
		if (activeDevice === "mac") {
			setHasActivatedMac(true);
		}
	}, [activeDevice]);

	useEffect(() => {
		if (iosVideoRef.current && iosVideoRef.current.readyState >= 2) {
			setIosVideoReady(true);
		}
		if (macVideoRef.current && macVideoRef.current.readyState >= 2) {
			setMacVideoReady(true);
		}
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

	// Synchronize active <video> playback with rack-focus handoff, visibility & pause state.
	useEffect(() => {
		const iosVideo = iosVideoRef.current;
		const macVideo = macVideoRef.current;
		const activeVideo = activeDevice === "ios" ? iosVideo : macVideo;
		const inactiveVideo = activeDevice === "ios" ? macVideo : iosVideo;

		if (inactiveVideo && !inactiveVideo.paused) {
			inactiveVideo.pause();
		}

		if (!canPlay) {
			if (iosVideo && !iosVideo.paused) iosVideo.pause();
			if (macVideo && !macVideo.paused) macVideo.pause();
			return;
		}

		if (!activeVideo) return;

		if (lastActiveDeviceRef.current !== activeDevice) {
			lastActiveDeviceRef.current = activeDevice;
			try {
				activeVideo.currentTime = 0;
			} catch {
				// Ignore seek before metadata is loaded
			}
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
				className="relative my-2 flex min-h-[300px] w-full flex-1 items-center justify-center pb-2 pt-10 sm:min-h-[364px] sm:pt-8 lg:min-h-[384px] 2xl:min-h-[448px] min-[1920px]:min-h-[490px]"
			>
				<span className="relative flex w-full max-w-[680px] items-end justify-center px-2 2xl:max-w-[800px] min-[1920px]:max-w-[880px]">
					<span className="relative block w-[82%] max-w-[520px] shrink-0 opacity-95 drop-shadow-[0_24px_46px_rgba(0,0,0,0.68)] 2xl:max-w-[620px] min-[1920px]:max-w-[690px]">
						<MacBookPro16Frame
							priority
							sizes="(max-width: 1024px) 82vw, (max-width: 1535px) 520px, 690px"
						>
							<DeviceScreenSkeleton
								tone="dark"
								variant="mac"
								visible={!macPosterLoaded}
							/>
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg"
								alt="AdaPenyu for Mac dashboard overview"
								fill
								priority
								sizes="(max-width: 1024px) 68vw, (max-width: 1535px) 430px, 600px"
								onLoad={() => setMacPosterLoaded(true)}
								onError={() => setMacPosterLoaded(true)}
								className={cn(
									"z-[1] object-cover object-top transition-opacity duration-300",
									macPosterLoaded ? "opacity-100" : "opacity-0",
								)}
							/>
						</MacBookPro16Frame>
					</span>

					<span className="relative z-20 -ml-12 mb-0.5 block w-[26%] max-w-[158px] shrink-0 drop-shadow-[0_26px_48px_rgba(0,0,0,0.78)] 2xl:max-w-[190px] min-[1920px]:max-w-[210px]">
						<IphoneProFrame finish="silver" priority sizes="210px">
							<DeviceScreenSkeleton
								tone="dark"
								variant="iphone-portrait"
								visible={!iosPosterLoaded}
							/>
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-ios-poster.jpg"
								alt="AdaPenyu iOS facial-scale comparison"
								fill
								priority
								sizes="210px"
								onLoad={() => setIosPosterLoaded(true)}
								onError={() => setIosPosterLoaded(true)}
								className={cn(
									"z-[1] object-cover object-top transition-opacity duration-300",
									iosPosterLoaded ? "opacity-100" : "opacity-0",
								)}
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
			className="relative my-1 flex min-h-[300px] w-full flex-1 items-center justify-center pb-2 pt-10 sm:min-h-[364px] sm:pt-8 lg:min-h-[384px] 2xl:min-h-[448px] min-[1920px]:min-h-[490px]"
		>
			<span className="relative z-10 block h-[284px] w-full max-w-[700px] sm:h-[344px] lg:h-[364px] 2xl:h-[428px] 2xl:max-w-[820px] min-[1920px]:h-[468px] min-[1920px]:max-w-[900px]">
				{/* MacBook Pro 16 (Silver) — 100% solid hardware (never semi-transparent/nembus); internal dark studio veil dims screen cleanly when inactive */}
				<motion.span
					initial={false}
					animate={
						isIos
							? {
									x: "-16%",
									y: 10,
									scale: 0.87,
							  }
							: {
									x: "-4%",
									y: 0,
									scale: 1,
							  }
					}
					transition={{ duration: 1.12, ease: CINEMA_EASE }}
					className={`pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform ${
						isIos ? "z-10" : "z-20"
					}`}
				>
					<span className="relative block w-[88%] max-w-[548px] drop-shadow-[0_28px_52px_rgba(0,0,0,0.72)] transition-transform duration-300 group-hover:-translate-y-0.5 2xl:max-w-[650px] min-[1920px]:max-w-[720px]">
						<MacBookPro16Frame
							priority
							screenClassName="bg-[#0E0F12]"
							sizes="(max-width: 1024px) 88vw, (max-width: 1535px) 548px, 720px"
						>
							<DeviceScreenSkeleton
								tone="dark"
								variant="mac"
								visible={!macVideoReady && !macPosterLoaded}
							/>
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg"
								alt="AdaPenyu for Mac dashboard overview"
								fill
								priority
								sizes="(max-width: 1024px) 72vw, (max-width: 1535px) 460px, 640px"
								onLoad={() => setMacPosterLoaded(true)}
								onError={() => setMacPosterLoaded(true)}
								className={cn(
									"z-[1] object-cover object-top transition-opacity duration-300",
									macPosterLoaded ? "opacity-100" : "opacity-0",
								)}
							/>
							<video
								ref={macVideoRef}
								src="/showcase-assets/01-adapenyu/adapenyu-mac-reel.mp4"
								muted
								playsInline
								preload={hasActivatedMac ? "metadata" : "none"}
								onLoadedData={() => setMacVideoReady(true)}
								onCanPlay={() => setMacVideoReady(true)}
								onEnded={() => advanceTo("ios")}
								className={cn(
									"relative z-[2] h-full w-full object-cover object-top transition-opacity duration-300",
									macVideoReady ? "opacity-100" : "opacity-0",
								)}
							/>
							<motion.span
								aria-hidden="true"
								initial={false}
								animate={{ opacity: isIos ? 0.68 : 0 }}
								transition={{ duration: 0.95, ease: CINEMA_EASE }}
								className="pointer-events-none absolute inset-0 z-10 bg-[#0E0F12]"
							/>
						</MacBookPro16Frame>
						{/* Subtle bezel dim over MacBook body when inactive (keeps device 100% solid, zero bleed-through) */}
						<motion.span
							aria-hidden="true"
							initial={false}
							animate={{ opacity: isIos ? 0.45 : 0 }}
							transition={{ duration: 0.95, ease: CINEMA_EASE }}
							className="pointer-events-none absolute inset-0 z-30 rounded-[18px] bg-[#0E0F12]"
						/>
					</span>
				</motion.span>

				{/* iPhone 17 Pro (Silver) — 100% solid hardware (never semi-transparent/nembus); tucks cleanly behind Mac on right when inactive */}
				<motion.span
					initial={false}
					animate={
						isIos
							? {
									x: "17%",
									y: -2,
									scale: 1,
							  }
							: {
									x: "36%",
									y: 12,
									scale: 0.82,
							  }
					}
					transition={{ duration: 1.12, ease: CINEMA_EASE }}
					className={`pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform ${
						isIos ? "z-20" : "z-10"
					}`}
				>
					<span className="relative block h-[276px] shrink-0 drop-shadow-[0_28px_54px_rgba(0,0,0,0.78)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-[332px] lg:h-[350px] 2xl:h-[412px] min-[1920px]:h-[450px]">
						<IphoneProFrame
							finish="silver"
							priority
							className="h-full"
							screenClassName="bg-[#0E0F12]"
							sizes="(max-width: 1024px) 38vw, 240px"
						>
							<DeviceScreenSkeleton
								tone="dark"
								variant="iphone-portrait"
								visible={!iosVideoReady && !iosPosterLoaded}
							/>
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-ios-poster.jpg"
								alt="AdaPenyu iOS facial-scale comparison"
								fill
								priority
								sizes="(max-width: 1024px) 34vw, 220px"
								onLoad={() => setIosPosterLoaded(true)}
								onError={() => setIosPosterLoaded(true)}
								className={cn(
									"z-[1] object-cover object-top transition-opacity duration-300",
									iosPosterLoaded ? "opacity-100" : "opacity-0",
								)}
							/>
							<video
								ref={iosVideoRef}
								src="/showcase-assets/01-adapenyu/adapenyu-ios-reel.mp4"
								muted
								playsInline
								preload="metadata"
								onLoadedData={() => setIosVideoReady(true)}
								onCanPlay={() => setIosVideoReady(true)}
								onEnded={() => advanceTo("mac")}
								className={cn(
									"relative z-[2] h-full w-full object-cover object-top transition-opacity duration-300",
									iosVideoReady ? "opacity-100" : "opacity-0",
								)}
							/>
							<motion.span
								aria-hidden="true"
								initial={false}
								animate={{ opacity: isIos ? 0 : 0.68 }}
								transition={{ duration: 0.95, ease: CINEMA_EASE }}
								className="pointer-events-none absolute inset-0 z-10 bg-[#0E0F12]"
							/>
						</IphoneProFrame>
						{/* Subtle bezel dim over iPhone silhouette when inactive (keeps device 100% solid, zero bleed-through) */}
						<motion.span
							aria-hidden="true"
							initial={false}
							animate={{ opacity: isIos ? 0 : 0.45 }}
							transition={{ duration: 0.95, ease: CINEMA_EASE }}
							className="pointer-events-none absolute inset-0 z-30 rounded-[36px] bg-[#0E0F12]"
						/>
					</span>
				</motion.span>
			</span>
		</span>
	);
}

export default AdaPenyuBentoStage;
