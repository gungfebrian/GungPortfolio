"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { getIntroMotionProfile } from "@/lib/portfolio";
import { ARCHIVE_HERO_CONTENT } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Chapter 01 is a gallery wall you walk into.
 *
 * The frame is a real shadow box built in 3D: the opening sits at z:0, the
 * artwork is recessed behind it, and four mat walls bridge the two planes.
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
// the composition it would have arrived at: obsidian field, small hung frame,
// the word. Shared here so the two fallbacks cannot drift apart.
const FLAT_STAGE =
	"max-[899px]:static max-[899px]:grid max-[899px]:content-center max-[899px]:justify-items-center max-[899px]:gap-9 max-[899px]:px-4 max-[899px]:pt-24 max-[899px]:pb-28 max-[899px]:[perspective:none] max-[899px]:bg-archive-obsidian max-[899px]:text-archive-paper " +
	"motion-reduce:static motion-reduce:grid motion-reduce:content-center motion-reduce:justify-items-center motion-reduce:gap-10 motion-reduce:px-6 motion-reduce:pt-28 motion-reduce:pb-32 motion-reduce:[perspective:none] motion-reduce:bg-archive-obsidian motion-reduce:text-archive-paper";

const FLAT_ROOM =
	"max-[899px]:relative max-[899px]:inset-auto max-[899px]:h-[46vmin] max-[899px]:w-[31vmin] max-[899px]:min-h-[220px] max-[899px]:min-w-[148px] max-[899px]:[transform-style:flat] " +
	"motion-reduce:relative motion-reduce:inset-auto motion-reduce:h-[46vmin] motion-reduce:w-[31vmin] motion-reduce:min-h-[260px] motion-reduce:min-w-[175px] motion-reduce:[transform-style:flat]";

const FLAT_CHILD = "max-[899px]:top-0 max-[899px]:left-0 motion-reduce:top-0 motion-reduce:left-0";

const FLAT_BOX =
	"max-[899px]:m-0 max-[899px]:h-full max-[899px]:w-full max-[899px]:[transform:none] " +
	"motion-reduce:m-0 motion-reduce:h-full motion-reduce:w-full motion-reduce:[transform:none]";

const FLAT_REVEALED =
	"max-[899px]:relative max-[899px]:inset-auto max-[899px]:visible max-[899px]:opacity-100 " +
	"motion-reduce:relative motion-reduce:inset-auto motion-reduce:visible motion-reduce:opacity-100 motion-reduce:[transform:none]";

// Centred on the opening plane: half the box's own size, pulled back to centre.
const OPENING = "absolute top-1/2 left-1/2 h-[37vmin] w-[25vmin] -mt-[18.5vmin] -ml-[12.5vmin]";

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

			gsap.from('[data-museum="frame"]', {
				autoAlpha: 0,
				y: "3vmin",
				duration: 1.1,
				ease: "power3.out",
			});

			// One scrub, one camera. Pushing the room forward on z carries the
			// viewer through the opening; the mat walls rush past because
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
				// parallax more obvious, but it threw the specimen off-centre and
				// the whole approach read as unsteady. The depth here does not
				// need the help: the four mat walls of the shadow box are at a
				// different distance from the artwork, so they sweep outward past
				// the viewer on their own while the specimen stays dead centre.
				// The gallery light only cuts once the moulding is past the
				// viewer — the wall never sits at a muddy half-lit grey.
				.to(stageRef.current, { backgroundColor: "#07111A", duration: 0.12 }, 0.5)
				.to('[data-museum="frame"]', { autoAlpha: 0, duration: 0.08 }, 0.52)
				.to('[data-museum="mat"]', { autoAlpha: 0, duration: 0.1 }, 0.56)
				.to('[data-museum="hero"]', { autoAlpha: 1, duration: 0.1 }, 0.62)
				.from('[data-museum="word"]', { scale: 1.24, autoAlpha: 0, duration: 0.14 }, 0.62)
				.from('[data-museum="caption"]', { autoAlpha: 0, y: "2vmin", duration: 0.12, stagger: 0.04 }, 0.68)
				.to(roomRef.current, { autoAlpha: 0, duration: 0.08 }, 0.64)
				// The specimen keeps receding behind the word after you land, so
				// the hero has depth of its own rather than going flat on arrival.
				.fromTo('[data-museum="field"]',
					{ yPercent: 6, scale: 1.14 },
					{ yPercent: -4, scale: 1, duration: 0.38 }, 0.62)
				.to('[data-museum="handoff"]', { autoAlpha: 1, y: 0, duration: 0.12 }, 0.86);
		});

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section
			ref={rootRef}
			id="entrance"
			className="relative z-[2] bg-archive-obsidian"
			aria-labelledby="museum-intro-title"
		>
			<div
				ref={stageRef}
				className={`relative isolate min-h-svh overflow-hidden bg-archive-gallery text-archive-ink [perspective-origin:50%_50%] [perspective:110vmin] ${FLAT_STAGE}`}
			>
				<div
					ref={roomRef}
					aria-hidden="true"
					className={`absolute inset-0 z-[5] [transform-style:preserve-3d] will-change-transform ${FLAT_ROOM}`}
				>
					{/*
					  * Four faces of the shadow-box interior, lit from above right.
					  * Each carries a gradient running front-to-back rather than a
					  * flat fill — light falls off toward the artwork, which is what
					  * makes the box read as a cavity instead of four beige panels
					  * once the camera is inside it.
					  */}
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[18.5vmin] -ml-[13vmin] h-[37vmin] w-[26vmin] bg-[linear-gradient(90deg,#9E9784_0%,#CFC7B4_78%,#DCD4C2_100%)] [transform:translate3d(-12.5vmin,0,-13vmin)_rotateY(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[18.5vmin] -ml-[13vmin] h-[37vmin] w-[26vmin] bg-[linear-gradient(90deg,#E7DFCD_0%,#DED6C4_24%,#ABA491_100%)] [transform:translate3d(12.5vmin,0,-13vmin)_rotateY(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[13vmin] -ml-[12.5vmin] h-[26vmin] w-[25vmin] bg-[linear-gradient(180deg,#B3AC99_0%,#E4DCCB_74%,#EFE8D8_100%)] [transform:translate3d(0,-18.5vmin,-13vmin)_rotateX(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>
					<span
						data-museum="mat"
						className="absolute top-1/2 left-1/2 -mt-[13vmin] -ml-[12.5vmin] h-[26vmin] w-[25vmin] bg-[linear-gradient(180deg,#CFC7B4_0%,#C4BCA9_30%,#8F8877_100%)] [transform:translate3d(0,18.5vmin,-13vmin)_rotateX(90deg)] max-[899px]:hidden motion-reduce:hidden"
					/>

					{/* The artwork sits on the back plane of the box. */}
					<div
						className={`${OPENING} overflow-hidden bg-archive-paper [transform:translateZ(-26vmin)] ${FLAT_CHILD} ${FLAT_BOX}`}
					>
						{/*
						  * Scaled past its own margins on purpose. The source PNG
						  * carries a wide blank border, so at native fit the column
						  * is a small object on an empty field and the whole push
						  * lands on paper instead of on the drawing.
						  */}
						<Image
							src={ARCHIVE_HERO_CONTENT.assetPath}
							alt=""
							fill
							priority
							sizes="(max-width: 899px) 31vmin, 25vmin"
							className="scale-[1.38] object-contain object-center contrast-[1.14]"
						/>
					</div>

					{/* Moulding: a band of ink around the opening, hung with a real shadow. */}
					<div
						data-museum="frame"
						className={`${OPENING} border-[2.5vmin] border-archive-ink shadow-[0_3.5vmin_6vmin_rgba(17,24,32,0.22),inset_0_0_0_1px_rgba(179,148,62,0.7)] max-[899px]:border-[3.5vmin] motion-reduce:border-[3.5vmin] ${FLAT_CHILD} ${FLAT_BOX}`}
					/>
				</div>

				{/*
				  * The hero you arrive in: one word at wall-text scale, hard
				  * paper-on-obsidian contrast, the artwork you just flew into left
				  * behind it as the field.
				  */}
				<div
					data-museum="hero"
					className={`invisible absolute inset-0 z-[8] grid content-center justify-items-center opacity-0 ${FLAT_REVEALED}`}
				>
					<div
						data-museum="field"
						className="absolute inset-0 opacity-[0.16] max-[899px]:hidden motion-reduce:hidden"
						aria-hidden="true"
					>
						<Image
							src={ARCHIVE_HERO_CONTENT.assetPath}
							alt=""
							fill
							sizes="100vw"
							className="object-cover object-[center_38%] contrast-[1.2] grayscale"
						/>
					</div>
					{/*
					  * The wall outside deliberately carries no name, so the arrival
					  * is where the identity lands. "Archive" named the room; this
					  * names whose room it is, which is the only thing the visitor
					  * could not already see.
					  */}
					<h1
						data-museum="word"
						id="museum-intro-title"
						className="relative m-0 text-center font-condensed text-[clamp(4.2rem,17.5vw,17rem)] font-bold uppercase leading-[0.78] tracking-[-0.045em] text-archive-paper max-[899px]:text-[clamp(3.2rem,17vw,6rem)]"
					>
						Gung Febrian
					</h1>
					{/* One line under the name. Anything more is an overload. */}
					<p
						data-museum="caption"
						className="relative mt-[3vmin] max-w-[26ch] text-center font-condensed text-[clamp(1.4rem,3.2vmin,2.7rem)] font-medium uppercase leading-[1.12] tracking-[0.01em] text-archive-paper/75"
					>
						{ARCHIVE_HERO_CONTENT.thesis}
					</p>
				</div>

				<div
					data-museum="handoff"
					aria-hidden="true"
					className={`absolute inset-x-0 bottom-[8%] z-[9] mx-auto grid w-max translate-y-6 gap-1.5 text-center uppercase text-archive-paper opacity-0 ${FLAT_REVEALED}`}
				>
					<strong className="font-condensed text-[clamp(1.9rem,5.4vmin,4.4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.035em]">
						Featured projects
					</strong>
				</div>
			</div>
		</section>
	);
}
