"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { OPERATING_SYSTEM_STEPS } from "@/lib/portfolio-content";
import { GalleryWall } from "./GalleryWall";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * #unactive
 *
 * NOT RENDERED. Taken off the homepage on 2026-08-18 at the owner's request —
 * "HOW A SYSTEM MOVES FROM SIGNAL TO EVIDENCE ... please unactive first, keep
 * the code just tag it #unactive and not in the main".
 *
 * The code is kept intact and still typechecks and builds. To bring it back,
 * import it in `app/page.tsx` and place it between the hall and the curator's
 * note, then delete this notice.
 *
 * ---------------------------------------------------------------------------
 *
 * Chapter 03 — the loop, built as a corridor of gates.
 *
 * WHY THIS WAS REBUILT
 *
 * The previous version was a heading, a scroll-progress bar, and four blocks of
 * text that swapped places. It read as a webpage section for a simple reason:
 * it was the only room in the building with no object in it. Every other room
 * has a thing — a painting, plinths, a gilt frame, a portrait. This one had
 * typography and a loading bar.
 *
 * So the four stages are architecture now. Each is a Greek post-and-lintel gate
 * standing at its own depth down a corridor, and scrolling walks the camera
 * forward through them — the same real-perspective camera push that carries you
 * through the painting in Chapter 01, which is what makes the two chapters feel
 * like the same building.
 *
 * The word sits inside its gate, so reading the loop and walking the corridor
 * are the same action.
 *
 * Every length is `vmin`, including depth, so the corridor composes identically
 * at any window size.
 */

// Corridor geometry, in vmin.
const PERSPECTIVE = 120;
const GATE_SPACING = 108;

const vmin = () => Math.min(window.innerWidth, window.innerHeight) / 100;

/* A gate: two piers and a lintel. Fluting is the same repeating-gradient trick
 * the plinths use — one value ramp across the stone reads as a round column. */
const PIER =
	"absolute top-0 bottom-0 w-[7vmin] bg-[repeating-linear-gradient(90deg,rgba(17,24,32,0.13)_0_0.14vmin,transparent_0.14vmin_1.5vmin),linear-gradient(90deg,#7A7360_0%,#F6F3EA_24%,#E4DCCB_60%,#7E7765_100%)]";

export function OperatingSystemChapter() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);
	const corridorRef = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const media = gsap.matchMedia();
			media.add(
				{
					desktop: "(min-width: 900px)",
					reducedMotion: "(prefers-reduced-motion: reduce)",
				},
				(context) => {
					const { desktop, reducedMotion } = context.conditions as {
						desktop: boolean;
						reducedMotion: boolean;
					};
					if (reducedMotion) return;

					const gates = gsap.utils.toArray<HTMLElement>('[data-museum="gate"]');

					// Compact screens get the corridor flattened into stacked plates:
					// a real camera push needs room to travel that a phone does not have.
					if (!desktop) {
						for (const gate of gates) {
							gsap.from(gate, {
								autoAlpha: 0,
								y: 28,
								duration: 0.65,
								scrollTrigger: { trigger: gate, start: "top 82%", once: true },
							});
						}
						return;
					}

					// Place each gate further down the corridor than the last.
					gates.forEach((gate, index) => {
						gsap.set(gate, { z: () => -index * GATE_SPACING * vmin() });
					});

					const last = gates.length - 1;
					const timeline = gsap.timeline({
						scrollTrigger: {
							trigger: rootRef.current,
							start: "top top",
							end: "+=360%",
							pin: pinRef.current,
							scrub: 0.9,
							anticipatePin: 1,
							invalidateOnRefresh: true,
						},
						defaults: { ease: "none" },
					});

					// The camera walks forward. Linear in z is correct here, unlike the
					// entrance: there the frame had to fill the screen, so the push had
					// to fight the P/(P−z) curve. Here you are simply travelling.
					timeline.fromTo(
						corridorRef.current,
						{ z: 0 },
						{ z: () => last * GATE_SPACING * vmin(), duration: last },
						0,
					);

					/* Each gate brightens as you approach it and dims once it is behind
					 * you — otherwise gates you have passed sit in front of the camera at
					 * enormous scale and cover the one you are reading. */
					gates.forEach((gate, index) => {
						/*
						 * A gate holds at full strength while you are reading it, and only
						 * gives way once the next one is nearly in front of you. The first
						 * cut started fading each gate at 12% of its own segment, so every
						 * station was semi-transparent for most of the time it was the one
						 * you were looking at — the whole corridor read as washed-out grey.
						 */
						if (index > 0) {
							timeline.fromTo(gate, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, index - 0.45);
						}
						if (index < last) {
							timeline.to(gate, { autoAlpha: 0, duration: 0.3 }, index + 0.62);
						}
					});
				},
			);

			return () => media.revert();
		},
		{ scope: rootRef },
	);

	return (
		<section
			ref={rootRef}
			id="operating-system"
			aria-labelledby="operating-system-title"
			className="relative z-[4] bg-archive-obsidian text-archive-paper"
		>
			<GalleryWall anchor="absolute" />

			<div
				ref={pinRef}
				className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden px-[6vw] py-[12vh]"
			>
				{/*
				  * The room's own wall text. Deliberately small: it names the corridor,
				  * and the words inside the gates are what you are meant to read. A
				  * heading at display size here competed with the stations and was most
				  * of why the room read as a page.
				  */}
				<h2
					id="operating-system-title"
					className="relative z-10 m-0 max-w-[26ch] font-catalog text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.24em] text-archive-brass max-[899px]:mb-[6vh]"
				>
					How a system moves from signal to evidence
				</h2>

				{/* ————— The corridor ————— */}
				<div
					className="relative mt-[6vh] grid min-h-[58vh] place-items-center max-[899px]:mt-0 max-[899px]:block max-[899px]:min-h-0 max-[899px]:space-y-[8vh]"
					style={{ perspective: `${PERSPECTIVE}vmin`, perspectiveOrigin: "50% 50%" }}
				>
					<div
						ref={corridorRef}
						className="relative grid place-items-center will-change-transform [transform-style:preserve-3d] max-[899px]:block max-[899px]:space-y-[8vh]"
					>
						{OPERATING_SYSTEM_STEPS.map((step, index) => (
							<article
								key={step.id}
								data-museum="gate"
								className="absolute grid w-[74vmin] place-items-center will-change-transform [transform-style:preserve-3d] max-[899px]:static max-[899px]:w-full"
							>
								{/* The gate itself. */}
								<div className="relative h-[46vmin] w-full max-[899px]:h-auto max-[899px]:border-l max-[899px]:border-archive-paper/20 max-[899px]:pl-[5vw]">
									<span aria-hidden="true" className={`${PIER} left-0 max-[899px]:hidden`} />
									<span aria-hidden="true" className={`${PIER} right-0 max-[899px]:hidden`} />
									{/* Lintel, with the shallow cornice a real one carries. */}
									<span
										aria-hidden="true"
										className="absolute inset-x-[-2vmin] top-0 h-[5vmin] bg-[linear-gradient(180deg,#F2EFE7_0%,#DED6C4_46%,#A79F8D_100%)] max-[899px]:hidden"
									/>
									<span
										aria-hidden="true"
										className="absolute inset-x-[-3vmin] top-0 h-[1.4vmin] bg-[linear-gradient(180deg,#FBFAF6_0%,#C9C1AE_100%)] max-[899px]:hidden"
									/>
									{/* The step's own number, cut into the lintel. */}
									<span
										aria-hidden="true"
										className="absolute inset-x-0 top-[1.7vmin] text-center font-catalog text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-archive-ink/55 max-[899px]:hidden"
									>
										{String(index + 1).padStart(2, "0")} / {String(OPERATING_SYSTEM_STEPS.length).padStart(2, "0")}
									</span>

									{/* What the gate frames. */}
									<div className="absolute inset-x-[8vmin] top-[5vmin] bottom-0 grid place-items-center text-center max-[899px]:static max-[899px]:inset-auto max-[899px]:block max-[899px]:text-left">
										<div>
											<p className="m-0 font-catalog text-[0.62rem] font-semibold uppercase leading-none tracking-[0.28em] text-archive-brass">
												{step.systemLabel}
											</p>
											<h3 className="m-0 mt-[2vh] font-condensed text-[clamp(3rem,12vmin,10rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em] text-archive-paper">
												{step.title}
											</h3>
											<p className="m-0 mt-[2vh] max-w-[26ch] font-condensed text-[clamp(1.1rem,2.6vmin,2.1rem)] font-medium uppercase leading-[1.14] tracking-[0.01em] text-archive-paper/70 max-[899px]:max-w-[34ch]">
												{step.statement}
											</p>
										</div>
									</div>
								</div>
							</article>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
