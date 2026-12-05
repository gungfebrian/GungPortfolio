"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type AdaPenyuBentoStageProps = {
	reducedMotion: boolean;
};

type ActiveDevice = "ios" | "mac";

const HANDOFF_EASE = [0.22, 1, 0.36, 1] as const;

// Measured pixel-exact screen glass opening inside mac-frame-shell.webp (1600x973)
const MAC_SCREEN_INSET = {
	left: "10.8966%",
	top: "6.4626%",
	width: "78.2414%",
	height: "80.7256%",
} as const;

// Safety fallback durations in case a browser throttles or drops `ended` events
const IOS_FALLBACK_MS = 11200;
const MAC_FALLBACK_MS = 10800;

/**
 * Zero-blip, one-device-at-a-time product film stage for AdaPenyu:
 *   1) Titanium iPhone 16 Pro — plays the real edited iOS field & interactive
 *      facial-scale Compare reel (`adapenyu-ios-reel.mp4`)
 *   2) MacBook Pro — smoothly hands off to the photorealistic Mac hardware shell
 *      (`mac-frame-shell.webp`) playing the real macOS Overview, Uber H3
 *      Bali-Penida zoom & side-by-side verification reel (`adapenyu-mac-reel.mp4`)
 *
 * Both `<video>` elements stay mounted so decoded frames are always warm and
 * handoffs never flash, flicker, or unmount. Uses strictly phrasing/embedded
 * elements (`<span>`, `<Image>`, `<video>`) inside the card's `<button>`.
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

	// Synchronize active <video> playback with device handoff + visibility.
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
				// Autoplay blocked — fallback timer still advances smoothly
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

	// Reduced motion: calm static composition showing both hardware frames cleanly.
	if (reducedMotion) {
		return (
			<span
				ref={stageRef}
				className="relative my-2 flex min-h-[268px] w-full flex-1 items-center justify-center pt-10 pb-2 sm:min-h-[304px] sm:pt-8"
			>
				<span className="relative flex w-full max-w-[540px] items-end justify-center gap-3 px-2">
					<span className="relative block aspect-[1600/973] w-[74%] max-w-[410px] shrink-0">
						<Image
							src="/showcase-assets/01-adapenyu/mac-frame-shell.webp"
							alt="AdaPenyu for MacBook Pro"
							fill
							priority
							sizes="(max-width: 1024px) 74vw, 410px"
							className="object-contain drop-shadow-[0_22px_42px_rgba(0,0,0,0.62)]"
						/>
						<span
							style={MAC_SCREEN_INSET}
							className="absolute z-10 block overflow-hidden rounded-[2px] bg-[#08131F]"
						>
							<Image
								src="/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg"
								alt="AdaPenyu for Mac dashboard overview"
								fill
								priority
								sizes="(max-width: 1024px) 60vw, 330px"
								className="object-cover object-bottom"
							/>
						</span>
					</span>

					<span className="relative -ml-10 mb-0.5 block w-[23%] max-w-[122px] shrink-0">
						<span className="relative block rounded-[22px] bg-gradient-to-b from-[#555B64] via-[#24272C] to-[#16181C] p-[4px] shadow-[0_22px_44px_rgba(0,0,0,0.72)] ring-1 ring-white/20">
							<span className="relative block aspect-[540/1174] w-full overflow-hidden rounded-[18px] bg-[#0B1218]">
								<Image
									src="/showcase-assets/01-adapenyu/adapenyu-ios-poster.jpg"
									alt="AdaPenyu iOS facial-scale comparison"
									fill
									priority
									sizes="122px"
									className="object-cover object-top"
								/>
							</span>
						</span>
					</span>
				</span>
			</span>
		);
	}

	const isIos = activeDevice === "ios";

	return (
		<span
			ref={stageRef}
			className="relative my-2 flex min-h-[272px] w-full flex-1 items-center justify-center pt-10 pb-2 sm:min-h-[312px] sm:pt-8"
		>
			{/* Subtle neutral studio spotlight behind active hardware */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-4 bottom-2 opacity-85"
				style={{
					background:
						"radial-gradient(ellipse 58% 54% at 50% 54%, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02) 48%, transparent 74%)",
				}}
			/>

			<span className="relative z-10 block h-[248px] w-full max-w-[540px] sm:h-[282px]">
				{/* ACT 1: Titanium iPhone 16 Pro (stays mounted so video never flashes) */}
				<motion.span
					aria-hidden={!isIos}
					initial={false}
					animate={
						isIos
							? { opacity: 1, x: 0, scale: 1 }
							: { opacity: 0, x: -28, scale: 0.95 }
					}
					transition={{
						duration: 0.65,
						delay: isIos ? 0.16 : 0,
						ease: HANDOFF_EASE,
					}}
					className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
				>
					<span className="relative block h-[242px] aspect-[540/1174] rounded-[28px] bg-gradient-to-b from-[#666C75] via-[#26292E] to-[#15171B] p-[5px] shadow-[0_28px_56px_rgba(0,0,0,0.72)] ring-1 ring-white/25 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-[274px] sm:rounded-[32px] sm:p-[5.5px]">
						<span
							aria-hidden="true"
							className="pointer-events-none absolute -right-[2px] top-[24%] h-9 w-[2px] rounded-r-full bg-white/25"
						/>
						<span
							aria-hidden="true"
							className="pointer-events-none absolute -left-[2px] top-[20%] h-6 w-[2px] rounded-l-full bg-white/20"
						/>
						<span
							aria-hidden="true"
							className="pointer-events-none absolute -left-[2px] top-[31%] h-8 w-[2px] rounded-l-full bg-white/20"
						/>

						<span className="relative block h-full w-full overflow-hidden rounded-[23px] bg-[#0B1218] ring-1 ring-black/75 sm:rounded-[26.5px]">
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
						</span>
					</span>
				</motion.span>

				{/* ACT 2: Photorealistic MacBook Pro Hardware Shell (stays mounted so video never flashes) */}
				<motion.span
					aria-hidden={isIos}
					initial={false}
					animate={
						isIos
							? { opacity: 0, x: 28, scale: 0.95 }
							: { opacity: 1, x: 0, scale: 1 }
					}
					transition={{
						duration: 0.65,
						delay: isIos ? 0 : 0.16,
						ease: HANDOFF_EASE,
					}}
					className="pointer-events-none absolute inset-0 flex items-center justify-center px-2 will-change-transform"
				>
					<span className="relative block aspect-[1600/973] w-[92%] max-w-[454px] transition-transform duration-300 group-hover:-translate-y-0.5">
						<Image
							src="/showcase-assets/01-adapenyu/mac-frame-shell.webp"
							alt="MacBook Pro displaying AdaPenyu for macOS"
							fill
							priority
							sizes="(max-width: 1024px) 90vw, 454px"
							className="z-0 object-contain drop-shadow-[0_28px_52px_rgba(0,0,0,0.7)]"
						/>

						<span
							style={MAC_SCREEN_INSET}
							className="absolute z-10 block overflow-hidden rounded-[2px] bg-[#08131F]"
						>
							<video
								ref={macVideoRef}
								src="/showcase-assets/01-adapenyu/adapenyu-mac-reel.mp4"
								poster="/showcase-assets/01-adapenyu/adapenyu-mac-poster.jpg"
								muted
								playsInline
								preload="auto"
								onEnded={() => advanceTo("ios")}
								className="h-full w-full object-cover object-bottom"
							/>
						</span>
					</span>
				</motion.span>
			</span>
		</span>
	);
}

export default AdaPenyuBentoStage;
