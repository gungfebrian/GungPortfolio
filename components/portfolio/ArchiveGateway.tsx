"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { markWalkedThroughDoor } from "@/lib/museum-transition";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The way out, and the bookend of the whole homepage.
 *
 * Chapter 01 pushes the camera *through* a framed painting to get you inside.
 * This is the same move in reverse and at the end: a doorway cut into the far
 * wall of the hall, with light past it, that you walk toward as you scroll. The
 * jambs are built the way the shadow box was — four faces bridging the opening
 * plane and the light beyond — so the door has real thickness instead of being
 * a bright rectangle.
 *
 * It used to be a line of text on an empty field, which asked the visitor to
 * leave a museum through a caption.
 *
 * PLACEHOLDER: the wall is procedural SVG marble. See
 * docs/museum/ASSET_INVENTORY.md.
 */

export function ArchiveGateway() {
	const rootRef = useRef<HTMLElement>(null);
	const doorRef = useRef<HTMLDivElement>(null);
	const flashRef = useRef<HTMLDivElement>(null);
	const router = useRouter();
	const [mounted, setMounted] = useState(false);
	const leaving = useRef(false);

	useEffect(() => {
		setMounted(true);
		// The walk-through only feels instant if the route is already in memory
		// by the time the light fills the screen.
		router.prefetch("/projects");
	}, [router]);

	/*
	 * Walking through, rather than cutting to the next page.
	 *
	 * The door has real depth, so the exit is the same camera move as the
	 * entrance: push the opening past the viewer while the daylight beyond it
	 * grows to take the whole screen. The navigation fires under the white, and
	 * /projects opens back out of that same light, so the two routes read as one
	 * continuous threshold.
	 */
	const walkThrough = (event: MouseEvent<HTMLAnchorElement>) => {
		// Modified clicks belong to the browser: new tab, new window, download.
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		// Reduced motion navigates plainly; the <Link> default is exactly right.
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
			.to(doorRef.current, { z: 92 * vmin, duration: 0.9, ease: "power2.in" }, 0)
			.to('[data-museum="gateway-sign"]', {
				autoAlpha: 0,
				scale: 1.45,
				duration: 0.45,
				ease: "power2.in",
			}, 0)
			.to(flashRef.current, { autoAlpha: 1, duration: 0.5, ease: "power2.in" }, 0.42);
	};

	useGSAP(() => {
		/*
		 * `gsap.matchMedia().add({ reducedMotion: "(prefers-reduced-motion:
		 * reduce)" }, ...)` looks like a guard and is a trap: with a single
		 * condition that does NOT match, GSAP never runs the callback at all. So
		 * on every machine WITHOUT reduced motion — i.e. almost all of them —
		 * this entire block silently did nothing, and the parallax it contains
		 * had never once run.
		 *
		 * Query for the state you actually want to animate in.
		 */
		const media = gsap.matchMedia();
		media.add("(prefers-reduced-motion: no-preference)", () => {

			const vmin = () => Math.min(window.innerWidth, window.innerHeight) / 100;

			// Walking up to the door. The approach is deliberately shorter than
			// Chapter 01's — this is an exit, not an entrance, and it should not
			// hold the visitor hostage on the way out.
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
					{ z: () => -26 * vmin() },
					{ z: () => 14 * vmin(), duration: 1 }, 0)
				.fromTo('[data-museum="daylight"]',
					{ autoAlpha: 0.45, scale: 0.9 },
					{ autoAlpha: 1, scale: 1.25, duration: 1 }, 0);

			gsap.from('[data-museum="gateway-sign"]', {
				autoAlpha: 0,
				y: "3vmin",
				duration: 0.9,
				ease: "power3.out",
				scrollTrigger: { trigger: rootRef.current, start: "top 70%", once: true },
			});
		});

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section
			ref={rootRef}
			aria-labelledby="archive-gateway-title"
			data-chapter="door"
			className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-archive-gallery [perspective-origin:50%_50%] [perspective:120vmin]"
		>
			{/*
			  * The far wall of the hall — bone stone. PLACEHOLDER marble.
			  *
			  * This room stays light. It was tried dark and taken back: the door hall
			  * is the last room before you leave, and the light beyond the opening is
			  * the whole point of it.
			  *
			  * What made the earlier version read as a flat beige box was never the
			  * wall — it was that the doorway's reveals were bone as well, so a bone
			  * opening sat in a bone wall with nothing between them. The reveals are
			  * in shadow now, which is what the inside of a deep opening actually
			  * looks like, and that shadow is what lets a light doorway read against a
			  * light wall.
			  */}
			<div aria-hidden="true" className="absolute inset-0 -z-10">
				<Image
					src="/images/placeholders/marble-wall-PLACEHOLDER.svg"
					alt=""
					fill
					sizes="100vw"
					className="object-cover"
				/>
				<div className="absolute inset-x-0 bottom-0 h-[34vh] bg-[linear-gradient(to_top,rgba(17,24,32,0.15),transparent)]" />
			</div>

			{/*
			  * The light that carries you across. It is portalled to <body> on
			  * purpose: this section lives inside ScrollSmoother's transformed
			  * `#smooth-content`, and a transform makes itself the containing
			  * block for fixed children, so a flash rendered here would be pinned
			  * to the hall instead of covering the viewport.
			  */}
			{mounted && createPortal(
				<div
					ref={flashRef}
					aria-hidden="true"
					className="pointer-events-none invisible fixed inset-0 z-[200] bg-[#F7F4EA] opacity-0"
				/>,
				document.body,
			)}

			<Link
				href="/projects"
				onClick={walkThrough}
				aria-labelledby="archive-gateway-title"
				className="group relative grid place-items-center [transform-style:preserve-3d]"
			>
				{/*
				  * The doorway, cut back into the wall. Same construction as the
				  * shadow box in Chapter 01: an opening plane at z:0, the light
				  * on a back plane 18vmin behind it, and four reveals bridging
				  * the two. Rotating flat panels at an angle instead only ever
				  * produces slivers — the walls have to actually span the depth.
				  */}
				<div
					ref={doorRef}
					className="relative h-[52vmin] w-[42vmin] will-change-transform [transform-style:preserve-3d] max-[899px]:h-[44vmin] max-[899px]:w-[62vw]"
				>
					{/* Daylight on the back plane. */}
					<div
						data-museum="daylight"
						aria-hidden="true"
						className="absolute inset-0 bg-[radial-gradient(66%_54%_at_50%_56%,#FFFFFF_0%,#F7F4EA_46%,#DCD4C3_100%)] will-change-transform [transform:translateZ(-18vmin)]"
					/>

					{/* Four reveals bridging the wall face and the light beyond. */}
					<span aria-hidden="true" className="absolute top-1/2 left-1/2 -mt-[26vmin] -ml-[9vmin] h-[52vmin] w-[18vmin] bg-[linear-gradient(90deg,#9B947F_0%,#D6CEBC_100%)] [transform:translate3d(-21vmin,0,-9vmin)_rotateY(90deg)]" />
					<span aria-hidden="true" className="absolute top-1/2 left-1/2 -mt-[26vmin] -ml-[9vmin] h-[52vmin] w-[18vmin] bg-[linear-gradient(90deg,#E9E2D2_0%,#A79F8B_100%)] [transform:translate3d(21vmin,0,-9vmin)_rotateY(90deg)]" />
					<span aria-hidden="true" className="absolute top-1/2 left-1/2 -mt-[9vmin] -ml-[21vmin] h-[18vmin] w-[42vmin] bg-[linear-gradient(180deg,#9E9782_0%,#E2DACA_100%)] [transform:translate3d(0,-26vmin,-9vmin)_rotateX(90deg)]" />
					<span aria-hidden="true" className="absolute top-1/2 left-1/2 -mt-[9vmin] -ml-[21vmin] h-[18vmin] w-[42vmin] bg-[linear-gradient(180deg,#CFC7B4_0%,#8C8574_100%)] [transform:translate3d(0,26vmin,-9vmin)_rotateX(90deg)]" />
				</div>

				{/* The sign over the door. Plain wayfinding — an exit sign names where it goes, it does not editorialise. */}
				<h2
					data-museum="gateway-sign"
					id="archive-gateway-title"
					className="pointer-events-none absolute z-10 m-0 max-w-[9ch] text-center font-condensed text-[clamp(2rem,7.6vmin,6rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-archive-ink transition-transform duration-500 group-hover:-translate-y-[0.6vmin]"
				>
					See all projects
				</h2>
			</Link>
		</section>
	);
}
