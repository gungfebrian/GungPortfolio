"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { getIntroMotionProfile } from "@/lib/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Chapter 01 is a gallery wall you walk into.
 *
 * The frame is a real shadow box built in 3D: the opening sits at z:0, the
 * blue-black back plane is recessed behind it, and four cavity walls bridge
 * the two planes.
 * Scrolling moves the camera forward through that opening, so the parallax is
 * the perspective divide doing its own work rather than layers hand-tuned to
 * fake depth.
 *
 * Every length in the scene is expressed in `vmin`, including the perspective
 * and the depth of the box. That is what keeps the composition identical from a
 * 13" laptop to a 32" monitor — a scene mixing px depth with viewport-relative
 * sizes reads correctly at exactly one window size and wrong everywhere else.
 *
 * Layout is Tailwind; motion is GSAP and targets `data-museum` hooks, so the
 * two never depend on each other's naming.
 */

// Scene geometry, in vmin. Shared by the CSS classes below and the camera push.
const PERSPECTIVE = 110;
const CAMERA_PUSH = 98;

const vmin = () => Math.min(window.innerWidth, window.innerHeight) / 100;

// Below 900px, and whenever motion is reduced, the camera push is replaced by
// the composition it would have arrived at: obsidian field and a small hung
// frame. Shared here so the two fallbacks cannot drift apart.
const FLAT_STAGE =
	"max-[899px]:static max-[899px]:grid max-[899px]:content-center max-[899px]:justify-items-center max-[899px]:gap-9 max-[899px]:px-4 max-[899px]:pt-24 max-[899px]:pb-28 max-[899px]:[perspective:none] max-[899px]:bg-archive-obsidian max-[899px]:text-archive-paper " +
	"motion-reduce:static motion-reduce:grid motion-reduce:content-center motion-reduce:justify-items-center motion-reduce:gap-10 motion-reduce:px-6 motion-reduce:pt-28 motion-reduce:pb-32 motion-reduce:[perspective:none] motion-reduce:bg-archive-obsidian motion-reduce:text-archive-paper";

const FLAT_ROOM =
	"max-[899px]:relative max-[899px]:inset-auto max-[899px]:h-[60vmin] max-[899px]:w-[41.2vmin] max-[899px]:min-h-[230px] max-[899px]:min-w-[158px] max-[899px]:[transform-style:flat] " +
	"motion-reduce:relative motion-reduce:inset-auto motion-reduce:h-[60vmin] motion-reduce:w-[41.2vmin] motion-reduce:min-h-[230px] motion-reduce:min-w-[158px] motion-reduce:[transform-style:flat]";

const FLAT_ARTWORK = "max-[899px]:[transform:none] motion-reduce:[transform:none]";

// Centred on the opening plane: half the box's own size, pulled back to centre.
/* The opening and its black architectural frame share one centre line. */
const OPENING = "absolute top-1/2 left-1/2 h-[40vmin] w-[25.6vmin] -mt-[20vmin] -ml-[12.8vmin]";

export function IntroPortal() {
	const rootRef = useRef<HTMLElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const roomRef = useRef<HTMLDivElement>(null);

	useGSAP(() => {
		const media = gsap.matchMedia();
		media.add({
			desktop: "(min-width: 900px)",
			compact: "(max-width: 899px)",
			reducedMotion: "(prefers-reduced-motion: reduce)",
		}, (context) => {
			const profile = getIntroMotionProfile(context.conditions as {
				compact: boolean;
				reducedMotion: boolean;
			});

			// The flat fallbacks already render their finished state, so there is
			// nothing for GSAP to do but stay out of the way.
			if (profile !== "immersive") return;

			/*
			 * The architectural frame is hanging when you arrive. It fades up and does not
			 * move.
			 *
			 * This used to slide `3vmin` upward on load, which read as the frame
			 * drifting or hovering the moment the page opened — before the visitor
			 * had done anything. Nothing in this room should move until it is
			 * scrolled; the whole chapter is built on the idea that *you* travel,
			 * not the objects.
			 */
			gsap.from('[data-museum="frame"]', {
				autoAlpha: 0,
				duration: 1.1,
				ease: "power2.out",
			});

			// One scrub, one camera. Pushing the room forward on z carries the
			// viewer through the opening; the cavity faces rush past because
			// perspective divides them, not because they are animated apart.
			const approach = gsap.timeline({
				scrollTrigger: {
					trigger: rootRef.current,
					start: "top top",
					end: "+=220%",
					pin: stageRef.current,
					scrub: 1,
					anticipatePin: 1,
					invalidateOnRefresh: true,
				},
				defaults: { ease: "none" },
			});

			approach
				// Apparent size under perspective is P/(P-z), which crawls then
				// explodes if z moves linearly. `power3.out` sits within a few
				// percent of the inverse of that curve, so the frame appears to
				// grow at a steady rate and clears the viewport near the midpoint.
				// The function form is re-read on every refresh, so a resized
				// window recomputes the push from the new vmin.
				.to(roomRef.current, {
					z: () => CAMERA_PUSH * vmin(),
					duration: 1,
					ease: "power3.out",
				}, 0)
				// The camera travels straight down the centre line — no lateral
				// drift, no turn. An earlier pass drifted sideways to make the
				// parallax more obvious, but it threw the aperture off-centre and
				// the whole approach read as unsteady. The depth here does not
				// need the help: the four cavity faces of the shadow box are at a
				// different distance from the back plane, so they sweep outward past
				// the viewer on their own while the aperture stays dead centre.
				// The gallery light only cuts once the moulding is past the
				// viewer — the wall never sits at a muddy half-lit grey.
				.to(stageRef.current, { backgroundColor: "var(--archive-obsidian)", duration: 0.12 }, 0.5)
				.to('[data-museum="frame"]', { autoAlpha: 0, duration: 0.08 }, 0.52)
				.to('[data-museum="mat"]', { autoAlpha: 0, duration: 0.1 }, 0.56)
				.to(roomRef.current, { autoAlpha: 0, duration: 0.08 }, 0.64)
				// The next room already fills the same viewport behind this stage.
				// Fade the entrance away instead of letting a section edge scroll up.
				.to(
					rootRef.current,
					{ autoAlpha: 0, pointerEvents: "none", duration: 0.06 },
					0.94,
				)
	
		});

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section
			ref={rootRef}
			id="entrance"
			className="relative z-[2] bg-archive-obsidian"
			aria-label="Museum entrance"
		>
			<div
				ref={stageRef}
				data-chapter="entrance"
				data-chapter-self-pinned=""
				className={`relative isolate min-h-svh overflow-hidden bg-archive-gallery text-archive-ink [perspective-origin:50%_50%] [perspective:110vmin] ${FLAT_STAGE}`}
			>
				<div
					ref={roomRef}
					aria-hidden="true"
					className={`absolute inset-0 z-[5] [transform-style:preserve-3d] will-change-transform ${FLAT_ROOM}`}
				>
					{/* The entire recess uses one blue so it reads as a single room. */}
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[20vmin] -ml-[13vmin] h-[40vmin] w-[26vmin] bg-archive-obsidian [transform:translate3d(-12.8vmin,0,-13vmin)_rotateY(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[20vmin] -ml-[13vmin] h-[40vmin] w-[26vmin] bg-archive-obsidian [transform:translate3d(12.8vmin,0,-13vmin)_rotateY(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[13vmin] -ml-[12.8vmin] h-[26vmin] w-[25.6vmin] bg-archive-obsidian [transform:translate3d(0,-20vmin,-13vmin)_rotateX(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[13vmin] -ml-[12.8vmin] h-[26vmin] w-[25.6vmin] bg-archive-obsidian [transform:translate3d(0,20vmin,-13vmin)_rotateX(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>

					{/* The empty blue back plane is the destination. */}
					<div
						className={`${OPENING} overflow-hidden bg-archive-obsidian [transform:translateZ(-26vmin)] ${FLAT_ARTWORK}`}
					/>

					{/* The existing gilt frame surrounds the continuous blue recess. */}
					<div
						data-museum="frame"
						className="absolute top-1/2 left-1/2 h-[84.37vmin] w-[47.46vmin] -mt-[43.77vmin] -ml-[23.84vmin] max-[899px]:top-0 max-[899px]:left-0 max-[899px]:m-0 max-[899px]:h-full max-[899px]:w-full motion-reduce:top-0 motion-reduce:left-0 motion-reduce:m-0 motion-reduce:h-full motion-reduce:w-full"
					>
						<span
							aria-hidden="true"
							className="absolute inset-[14%] -z-10 bg-archive-ink/40 blur-[3vmin] max-[899px]:hidden motion-reduce:hidden"
						/>
						<Image
							src="/images/Frame/Frame1.png"
							alt=""
							aria-hidden="true"
							fill
							priority
							unoptimized
							sizes="(max-width: 899px) 42vmin, 48vmin"
							className="pointer-events-none object-contain"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
