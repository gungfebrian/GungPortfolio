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
			.to(leafRef.current, { rotateY: -82, duration: 0.88, ease: "power2.inOut" }, 0)
			.to(doorRef.current, {
				z: profile.departure.endZVmin * vmin,
				duration: profile.departure.duration,
				ease: "power2.inOut",
			}, 0)
			.to('[data-museum="gateway-sign"]', {
				autoAlpha: 0,
				x: "1.5vmin",
				duration: 0.55,
				ease: "power2.inOut",
			}, 0)
			.to(flashRef.current, { autoAlpha: 1, duration: 0.65, ease: "power2.inOut" }, 0.48);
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
			className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-archive-paper [perspective-origin:50%_50%] [perspective:120vmin] max-[899px]:[perspective:none]"
		>
			<div aria-hidden="true" className="absolute inset-0 -z-10">
				<Image
					src="/images/placeholders/marble-wall-PLACEHOLDER.svg"
					alt=""
					fill
					sizes="100vw"
					className="object-cover opacity-55 mix-blend-multiply"
				/>
				<div className="absolute inset-0 bg-gradient-radial from-archive-gallery/90 via-archive-paper/40 to-archive-mat-left/55" />
				<div className="absolute inset-0 bg-gradient-to-r from-archive-mat-left/25 via-transparent to-archive-mat-right/30" />
				<div className="absolute inset-x-0 bottom-0 h-[30vh] bg-gradient-to-t from-archive-mat-bottom/70 via-archive-mat-right/20 to-transparent" />
			</div>

			{mounted && createPortal(
				<div
					ref={flashRef}
					aria-hidden="true"
					className="pointer-events-none invisible fixed inset-0 z-[200] bg-archive-paper opacity-0"
				/>,
				document.body,
			)}

			<Link
				href="/projects"
				onClick={walkThrough}
				aria-labelledby="archive-gateway-title"
				className="group relative block h-[80vmin] w-[min(88vw,80vmin)] [transform-style:preserve-3d] max-[899px]:h-[84vh] max-[899px]:w-[88vw]"
			>
				<div
					ref={doorRef}
					data-museum="gateway-opening"
					className="absolute left-1/2 top-1/2 h-[clamp(25rem,66vmin,37rem)] w-[clamp(12rem,30vmin,21rem)] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d] will-change-transform max-[899px]:top-[36%] max-[899px]:h-[min(53vh,29rem)] max-[899px]:w-[min(48vw,12.5rem)]"
				>
					<span
						aria-hidden="true"
						className="absolute -bottom-[3vmin] left-[7%] right-[7%] z-[1] h-[4vmin] rounded-[50%] bg-archive-ink/[0.09] blur-[2vmin] [transform:translateZ(-1vmin)]"
					/>
					<div
						data-museum="daylight"
						aria-hidden="true"
						className="absolute inset-0 bg-gradient-to-br from-archive-gallery via-archive-paper to-archive-mat-right shadow-[0_0_12vmin_rgba(241,240,236,0.38)] will-change-transform [transform:translateZ(-18vmin)]"
					/>

					<MuseumShadowBoxFaces
						width="100%"
						height="100%"
						depth="18vmin"
						dataMuseum="gateway-reveal"
						faceClassNames={{
							left: "bg-gradient-to-r from-archive-mat-bottom to-archive-mat-left",
							right: "bg-gradient-to-r from-archive-mat-right to-archive-paper",
							top: "bg-gradient-to-b from-archive-mat-left to-archive-mat-top",
							bottom: "bg-gradient-to-b from-archive-mat-bottom to-archive-mat-left",
						}}
					/>

					{/* Front architrave: the hard edge makes the opening read as a cut in the wall. */}
					<span aria-hidden="true" className="absolute inset-x-0 top-0 z-[3] h-[1.5vmin] bg-archive-mat-top shadow-[0_0.4vmin_1.4vmin_rgba(17,24,32,0.16)] [transform:translateZ(1vmin)]" />
					<span aria-hidden="true" className="absolute inset-y-0 left-0 z-[3] w-[1.5vmin] bg-archive-mat-left [transform:translateZ(1vmin)]" />
					<span aria-hidden="true" className="absolute inset-y-0 right-0 z-[3] w-[1.5vmin] bg-archive-mat-right [transform:translateZ(1vmin)]" />

					{/* The leaf is the unmistakable door cue: flat, hinged, and slightly ajar. */}
					<div
						ref={leafRef}
						data-museum="gateway-leaf"
						aria-hidden="true"
						className="absolute inset-y-[1.5vmin] left-[1.5vmin] z-[4] w-[82%] origin-left bg-gradient-to-r from-archive-gallery via-archive-paper to-archive-mat-top shadow-[1vmin_0_3.2vmin_rgba(17,24,32,0.18)] [transform:translateZ(1.4vmin)_rotateY(-12deg)] [transform-style:preserve-3d] will-change-transform"
					>
						<span className="absolute inset-x-[4.2vmin] top-[5vmin] h-[31%] border border-archive-ink/10 shadow-[inset_0_0_1.2vmin_rgba(17,24,32,0.05)]" />
						<span className="absolute inset-x-[4.2vmin] bottom-[5vmin] h-[43%] border border-archive-ink/10 shadow-[inset_0_0_1.2vmin_rgba(17,24,32,0.05)]" />
						<span
							data-museum="gateway-handle"
							className="absolute right-[3.1vmin] top-[53%] h-[clamp(0.45rem,1.15vmin,0.75rem)] w-[clamp(0.45rem,1.15vmin,0.75rem)] -translate-y-1/2 rounded-full border-[0.2vmin] border-archive-ink/20 bg-archive-brass shadow-[0_0.35vmin_0.8vmin_rgba(17,24,32,0.2)]"
						/>
					</div>

					{/* The threshold projects toward the visitor instead of ending at a flat line. */}
					<span
						data-museum="gateway-sill"
						aria-hidden="true"
						className="absolute bottom-[-1.3vmin] left-[-1.3vmin] right-[-1.3vmin] z-[5] h-[1.9vmin] bg-gradient-to-b from-archive-mat-top to-archive-mat-bottom shadow-[0_0.8vmin_2.2vmin_rgba(17,24,32,0.16)] [transform:translateZ(2.8vmin)]"
					/>
				</div>

				<div
					data-museum="gateway-sign"
					className="pointer-events-none absolute left-[calc(50%+22vmin)] top-1/2 z-10 max-w-[18rem] -translate-y-1/2 border-l border-archive-brass/45 pl-[clamp(1.25rem,2.8vmin,2rem)] transition-transform duration-500 ease-out group-hover:translate-x-[0.4vmin] max-[899px]:left-1/2 max-[899px]:top-auto max-[899px]:bottom-0 max-[899px]:w-[min(82vw,22rem)] max-[899px]:-translate-x-1/2 max-[899px]:translate-y-0 max-[899px]:border-l-0 max-[899px]:border-t max-[899px]:pt-4 max-[899px]:pl-0 max-[899px]:text-center"
				>
					<p className="m-0 font-catalog text-[0.6rem] uppercase tracking-[0.22em] text-archive-brass">
						Archive / Collection
					</p>
					<h2
						id="archive-gateway-title"
						className="m-0 mt-[1.1vmin] font-condensed text-[clamp(2.4rem,5.3vmin,4.6rem)] font-semibold uppercase leading-[0.88] tracking-[-0.025em] text-archive-ink/90"
					>
						See all
						<br />
						Projects
					</h2>
					<p className="m-0 mt-[1.7vmin] max-w-[25ch] font-sans text-[clamp(0.74rem,1.15vmin,0.88rem)] leading-[1.55] text-archive-ink/60 max-[899px]:mx-auto">
						Computer vision, robotics, embedded systems, and interface work.
					</p>
				</div>
			</Link>
		</section>
	);
}
