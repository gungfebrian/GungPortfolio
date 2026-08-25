"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getGatewayMotionProfile } from "@/lib/portfolio";
import { markWalkedThroughDoor } from "@/lib/museum-transition";
import { MuseumShadowBoxFaces } from "./MuseumShadowBoxFaces";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The way out, and the bookend of the whole homepage.
 *
 * This is a threshold rather than a framed title card: a dark opening is cut
 * into the wall, four faces bridge its real depth, daylight sits beyond it,
 * and a door leaf is left ajar so the visitor can read the space before the
 * label. The light carries the visitor through to the archive route.
 *
 * PLACEHOLDER: the wall is procedural SVG marble. See
 * docs/museum/ASSET_INVENTORY.md.
 */

export function ArchiveGateway() {
	const rootRef = useRef<HTMLElement>(null);
	const doorRef = useRef<HTMLDivElement>(null);
	const leafRef = useRef<HTMLDivElement>(null);
	const flashRef = useRef<HTMLDivElement>(null);
	const router = useRouter();
	const [mounted, setMounted] = useState(false);
	const leaving = useRef(false);

	useEffect(() => {
		setMounted(true);
		router.prefetch("/projects");
	}, [router]);

	const walkThrough = (event: MouseEvent<HTMLAnchorElement>) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

		const profile = getGatewayMotionProfile({
			compact: window.innerWidth < 900,
			reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
		});
		if (profile.mode !== "immersive") return;

		event.preventDefault();
		if (leaving.current) return;
		leaving.current = true;

		const vmin = Math.min(window.innerWidth, window.innerHeight) / 100;
		gsap.timeline({
			onComplete: () => {
				markWalkedThroughDoor();
				router.push("/projects");
			},
		})
			.to(leafRef.current, { rotateY: -92, duration: 0.72, ease: "power2.in" }, 0)
			.to(doorRef.current, {
				z: profile.departure.endZVmin * vmin,
				duration: profile.departure.duration,
				ease: "power2.in",
			}, 0)
			.to('[data-museum="gateway-sign"]', {
				autoAlpha: 0,
				y: "-2vmin",
				duration: 0.45,
				ease: "power2.in",
			}, 0)
			.to(flashRef.current, { autoAlpha: 1, duration: 0.5, ease: "power2.in" }, 0.42);
	};

	useGSAP(() => {
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const compact = window.innerWidth < 900;
		const profile = getGatewayMotionProfile({ compact, reducedMotion });

		if (profile.mode !== "immersive") {
			gsap.set(doorRef.current, { z: 0 });
			gsap.set(leafRef.current, { rotateY: profile.approach.leafFromDeg });
			gsap.set('[data-museum="daylight"]', { autoAlpha: 1, scale: 1 });
			return;
		}

		const media = gsap.matchMedia();
		media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
			const vmin = () => Math.min(window.innerWidth, window.innerHeight) / 100;

			gsap.timeline({
				scrollTrigger: {
					trigger: rootRef.current,
					start: "top 85%",
					end: "bottom bottom",
					scrub: 1,
					invalidateOnRefresh: true,
				},
				defaults: { ease: "none" },
			})
				.fromTo(doorRef.current,
					{ z: () => profile.approach.startZVmin * vmin() },
					{ z: () => profile.approach.endZVmin * vmin(), duration: 1 },
					0,
				)
				.fromTo(leafRef.current,
					{ rotateY: profile.approach.leafFromDeg },
					{ rotateY: profile.approach.leafToDeg, duration: 1 },
					0,
				)
				.fromTo('[data-museum="daylight"]',
					{ autoAlpha: 0.48, scale: 0.9 },
					{ autoAlpha: 1, scale: 1.16, duration: 1 },
					0,
				);

			gsap.from('[data-museum="gateway-sign"]', {
				autoAlpha: 0,
				y: "2vmin",
				duration: 0.9,
				ease: "power3.out",
				scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
			});
		});

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section
			ref={rootRef}
			aria-labelledby="archive-gateway-title"
			data-chapter="door"
			className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-archive-gallery [perspective-origin:50%_50%] [perspective:120vmin] max-[899px]:[perspective:none]"
		>
			<div aria-hidden="true" className="absolute inset-0 -z-10">
				<Image
					src="/images/placeholders/marble-wall-PLACEHOLDER.svg"
					alt=""
					fill
					sizes="100vw"
					className="object-cover"
				/>
				<div className="absolute inset-x-0 bottom-0 h-[34vh] bg-gradient-to-t from-archive-ink/20 to-transparent" />
			</div>

			{mounted && createPortal(
				<div
					ref={flashRef}
					aria-hidden="true"
					className="pointer-events-none invisible fixed inset-0 z-[200] bg-archive-gallery opacity-0"
				/>,
				document.body,
			)}

			<Link
				href="/projects"
				onClick={walkThrough}
				aria-labelledby="archive-gateway-title"
				className="group relative block h-[80vmin] w-[min(84vw,78vmin)] [transform-style:preserve-3d] max-[899px]:h-[79vh] max-[899px]:w-[88vw]"
			>
				<div
					ref={doorRef}
					data-museum="gateway-opening"
					className="absolute left-1/2 top-1/2 h-[clamp(25rem,68vmin,38rem)] w-[clamp(12rem,32vmin,22rem)] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d] will-change-transform max-[899px]:top-[40%] max-[899px]:h-[min(58vh,31rem)] max-[899px]:w-[min(50vw,13rem)]"
				>
					<div
						data-museum="daylight"
						aria-hidden="true"
						className="absolute inset-0 bg-gradient-to-br from-archive-gallery via-archive-paper to-archive-mat-top shadow-[0_0_10vmin_rgba(241,240,236,0.55)] will-change-transform [transform:translateZ(-18vmin)]"
					/>

					<MuseumShadowBoxFaces
						width="100%"
						height="100%"
						depth="18vmin"
						dataMuseum="gateway-reveal"
						faceClassNames={{
							left: "bg-gradient-to-r from-archive-drafting to-archive-mat-left",
							right: "bg-gradient-to-r from-archive-mat-right to-archive-paper",
							top: "bg-gradient-to-b from-archive-drafting to-archive-mat-top",
							bottom: "bg-gradient-to-b from-archive-mat-bottom to-archive-ink/55",
						}}
					/>

					{/* Front architrave: the hard edge makes the opening read as a cut in the wall. */}
					<span aria-hidden="true" className="absolute inset-x-0 top-0 z-[3] h-[1.8vmin] bg-archive-mat-top shadow-[0_0.5vmin_1.2vmin_rgba(17,24,32,0.28)] [transform:translateZ(1vmin)]" />
					<span aria-hidden="true" className="absolute inset-y-0 left-0 z-[3] w-[1.8vmin] bg-archive-mat-left [transform:translateZ(1vmin)]" />
					<span aria-hidden="true" className="absolute inset-y-0 right-0 z-[3] w-[1.8vmin] bg-archive-mat-right [transform:translateZ(1vmin)]" />

					{/* The leaf is the unmistakable door cue: flat, hinged, and slightly ajar. */}
					<div
						ref={leafRef}
						data-museum="gateway-leaf"
						aria-hidden="true"
						className="absolute inset-y-[1.8vmin] left-[1.8vmin] z-[4] w-[78%] origin-left bg-archive-paper shadow-[1.2vmin_0_2.5vmin_rgba(17,24,32,0.35)] [transform:translateZ(1.4vmin)_rotateY(-18deg)] [transform-style:preserve-3d] will-change-transform"
					>
						<span className="absolute inset-[4.5vmin] border border-archive-ink/20" />
						<span className="absolute inset-x-[7vmin] top-[9vmin] bottom-[9vmin] border border-archive-ink/15" />
						<span
							data-museum="gateway-handle"
							className="absolute right-[3.5vmin] top-[58%] h-[1.3vmin] w-[1.3vmin] -translate-y-1/2 rounded-full border-[0.25vmin] border-archive-ink/25 bg-archive-brass shadow-[0_0.3vmin_0.6vmin_rgba(17,24,32,0.3)]"
						/>
					</div>

					{/* The threshold projects toward the visitor instead of ending at a flat line. */}
					<span
						data-museum="gateway-sill"
						aria-hidden="true"
						className="absolute bottom-[-3vmin] left-1/2 z-[5] h-[5vmin] w-[calc(100%+4vmin)] -translate-x-1/2 bg-gradient-to-b from-archive-mat-top to-archive-mat-bottom shadow-[0_1vmin_1.8vmin_rgba(17,24,32,0.22)] [transform:translateZ(3vmin)_rotateX(78deg)] [transform-origin:50%_top]"
					/>
				</div>

				<div
					data-museum="gateway-sign"
					className="pointer-events-none absolute left-[calc(50%+24vmin)] top-1/2 z-10 -translate-y-1/2 max-w-[16rem] transition-transform duration-500 group-hover:-translate-y-[calc(50%+0.6vmin)] max-[899px]:left-1/2 max-[899px]:top-auto max-[899px]:bottom-0 max-[899px]:w-full max-[899px]:-translate-x-1/2 max-[899px]:translate-y-0 max-[899px]:text-center"
				>
					<p className="m-0 font-catalog text-[0.62rem] uppercase tracking-[0.24em] text-archive-brass">
						Archive / Collection
					</p>
					<h2
						id="archive-gateway-title"
						className="m-0 mt-[1.3vmin] font-condensed text-[clamp(2.7rem,6.8vmin,5.8rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em] text-archive-ink"
					>
						See all
						<br />
						Projects
					</h2>
				</div>
			</Link>
		</section>
	);
}
