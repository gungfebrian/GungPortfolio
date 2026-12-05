"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Pixel-exact transparent screen cutouts measured off the official Apple
 * Design Resources hardware bezels stored in `public/showcase-assets/device-frames/`
 * (see `frames-metadata.json`). Every frame uses `layeringMode: "screen-behind-bezel"`
 * so media sits at `z-0` inside the measured superellipse opening while the
 * photorealistic hardware bezel overlays cleanly at `z-20`.
 *
 * Uses strictly phrasing/embedded elements (`<span>`, `<Image>`, `<video>`) so
 * every device frame remains valid HTML inside `<button type="button">` Bento cards.
 */

const IPHONE_SILVER_SCREEN = {
	left: "4.412%",
	top: "1.786%",
	width: "91.176%",
	height: "96.429%",
	borderRadius: "15.161% / 6.963%",
} as const;

const IPHONE_BLACK_SCREEN = {
	left: "3.982%",
	top: "1.714%",
	width: "92.035%",
	height: "96.571%",
	borderRadius: "15.224% / 7.027%",
} as const;

const IPHONE_LANDSCAPE_SCREEN = {
	left: "1.786%",
	top: "4.412%",
	width: "96.429%",
	height: "91.176%",
	borderRadius: "6.963% / 15.161%",
} as const;

const MACBOOK_PRO_SCREEN = {
	left: "9.062%",
	top: "2.249%",
	width: "81.875%",
	height: "86.503%",
	borderRadius: "1.145% 1.145% 0% 0% / 1.773% 1.773% 0% 0%",
} as const;

const IPAD_PRO_LANDSCAPE_SCREEN = {
	left: "3.688%",
	top: "5.175%",
	width: "92.75%",
	height: "89.737%",
	borderRadius: "2.291% / 3.324%",
} as const;

export function IphoneProFrame({
	finish = "silver",
	className = "",
	screenClassName = "bg-[#0B1218]",
	priority = false,
	sizes = "(max-width: 1024px) 44vw, 240px",
	children,
}: {
	finish?: "silver" | "black";
	className?: string;
	screenClassName?: string;
	priority?: boolean;
	sizes?: string;
	children: ReactNode;
}) {
	const isSilver = finish === "silver";
	const screenStyle = isSilver ? IPHONE_SILVER_SCREEN : IPHONE_BLACK_SCREEN;
	const frameSrc = isSilver
		? "/showcase-assets/device-frames/iphone-pro-frame.webp"
		: "/showcase-assets/device-frames/iphone-pro-dark.webp";

	return (
		<span
			className={`relative block ${
				isSilver ? "aspect-[680/1400]" : "aspect-[678/1400]"
			} ${className}`}
		>
			<span
				style={screenStyle}
				className={`absolute z-0 block overflow-hidden ${screenClassName}`}
			>
				{children}
			</span>
			<Image
				src={frameSrc}
				alt=""
				aria-hidden="true"
				fill
				priority={priority}
				loading="eager"
				sizes={sizes}
				className="pointer-events-none relative z-20 object-contain select-none"
			/>
		</span>
	);
}

export function IphoneProLandscapeFrame({
	className = "",
	screenClassName = "bg-[#111214]",
	priority = false,
	sizes = "(max-width: 1024px) 92vw, 380px",
	children,
}: {
	className?: string;
	screenClassName?: string;
	priority?: boolean;
	sizes?: string;
	children: ReactNode;
}) {
	return (
		<span className={`relative block aspect-[1400/680] ${className}`}>
			<span
				style={IPHONE_LANDSCAPE_SCREEN}
				className={`absolute z-0 block overflow-hidden ${screenClassName}`}
			>
				{children}
			</span>
			<Image
				src="/showcase-assets/device-frames/iphone-pro-landscape.webp"
				alt=""
				aria-hidden="true"
				fill
				priority={priority}
				loading="eager"
				sizes={sizes}
				className="pointer-events-none relative z-20 object-contain select-none"
			/>
		</span>
	);
}

export function MacBookPro16Frame({
	className = "",
	screenClassName = "bg-[#08131F]",
	priority = false,
	sizes = "(max-width: 1024px) 92vw, 680px",
	children,
}: {
	className?: string;
	screenClassName?: string;
	priority?: boolean;
	sizes?: string;
	children: ReactNode;
}) {
	return (
		<span className={`relative block aspect-[1600/978] ${className}`}>
			<span
				style={MACBOOK_PRO_SCREEN}
				className={`absolute z-0 block overflow-hidden ${screenClassName}`}
			>
				{children}
			</span>
			<Image
				src="/showcase-assets/device-frames/macbook-pro-frame.webp"
				alt=""
				aria-hidden="true"
				fill
				priority={priority}
				loading="eager"
				sizes={sizes}
				className="pointer-events-none relative z-20 object-contain select-none"
			/>
		</span>
	);
}

export function IpadProLandscapeFrame({
	className = "",
	screenClassName = "bg-[#0E1014]",
	priority = false,
	sizes = "(max-width: 1024px) 90vw, 420px",
	children,
}: {
	className?: string;
	screenClassName?: string;
	priority?: boolean;
	sizes?: string;
	children: ReactNode;
}) {
	return (
		<span className={`relative block aspect-[1600/1140] ${className}`}>
			<span
				style={IPAD_PRO_LANDSCAPE_SCREEN}
				className={`absolute z-0 block overflow-hidden ${screenClassName}`}
			>
				{children}
			</span>
			<Image
				src="/showcase-assets/device-frames/ipad-pro-landscape.webp"
				alt=""
				aria-hidden="true"
				fill
				priority={priority}
				loading="eager"
				sizes={sizes}
				className="pointer-events-none relative z-20 object-contain select-none"
			/>
		</span>
	);
}

/**
 * Performance-first looping showcase `<video>` that automatically pauses when
 * scrolled offscreen or when the browser tab is hidden, and renders a crisp
 * static poster `<Image>` when `reducedMotion` is enabled.
 */
export function ViewportVideo({
	src,
	poster,
	alt,
	reducedMotion,
	sizes = "320px",
	className = "h-full w-full object-cover object-top",
}: {
	src: string;
	poster: string;
	alt: string;
	reducedMotion: boolean;
	sizes?: string;
	className?: string;
}) {
	const wrapRef = useRef<HTMLSpanElement | null>(null);
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const [isInView, setIsInView] = useState(true);
	const [isPageVisible, setIsPageVisible] = useState(true);

	useEffect(() => {
		if (reducedMotion) return;
		const node = wrapRef.current;
		if (!node || typeof IntersectionObserver === "undefined") return;
		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (entry) setIsInView(entry.isIntersecting);
			},
			{ threshold: 0.15 },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [reducedMotion]);

	useEffect(() => {
		if (reducedMotion || typeof document === "undefined") return;
		const sync = () => setIsPageVisible(!document.hidden);
		sync();
		document.addEventListener("visibilitychange", sync);
		return () => document.removeEventListener("visibilitychange", sync);
	}, [reducedMotion]);

	useEffect(() => {
		const video = videoRef.current;
		if (!video || reducedMotion) return;
		if (isInView && isPageVisible) {
			const p = video.play();
			if (p && typeof p.catch === "function") {
				p.catch(() => {
					// Ignore autoplay restriction
				});
			}
		} else if (!video.paused) {
			video.pause();
		}
	}, [isInView, isPageVisible, reducedMotion]);

	if (reducedMotion) {
		return (
			<span className="relative block h-full w-full">
				<Image
					src={poster}
					alt={alt}
					fill
					sizes={sizes}
					className={className}
				/>
			</span>
		);
	}

	return (
		<span ref={wrapRef} className="relative block h-full w-full">
			<video
				ref={videoRef}
				src={src}
				poster={poster}
				muted
				loop
				playsInline
				autoPlay
				preload="metadata"
				aria-label={alt}
				className={className}
			/>
		</span>
	);
}
