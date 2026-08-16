"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { OPERATING_SYSTEM_STEPS } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Chapter 03 — the loop, as a corridor.
 *
 * The four steps are not a list that scrolls; they are stations you pass. Each
 * one arrives out of the depth of the room, holds at the camera, then travels
 * past you as the next comes forward. Perspective is set per-step, so the pinned
 * layout never needs a 3D context on an ancestor.
 *
 * The old treatment carried an eyebrow, a step index, a system label, a
 * statement, an annotation, and a corner mark — six pieces of text per station.
 * A visitor walking a corridor reads one sign. What is left is the word and the
 * sentence that earns it.
 */

export function OperatingSystemChapter() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);

	useGSAP(() => {
		const media = gsap.matchMedia();
		media.add(
			{
				desktop: "(min-width: 900px)",
				compact: "(max-width: 899px)",
				reducedMotion: "(prefers-reduced-motion: reduce)",
			},
			(context) => {
				const { desktop, reducedMotion } = context.conditions as {
					desktop: boolean;
					compact: boolean;
					reducedMotion: boolean;
				};
				if (reducedMotion) return;

				const steps = gsap.utils.toArray<HTMLElement>('[data-museum="step"]');

				if (!desktop) {
					for (const step of steps) {
						gsap.from(step, {
							autoAlpha: 0,
							y: 28,
							duration: 0.65,
							scrollTrigger: { trigger: step, start: "top 82%", once: true },
						});
					}
					return;
				}

				// Desktop stacks the stations on one another and moves between them
				// in z; the flow layout is only the mobile fallback.
				gsap.set(steps, {
					position: "absolute",
					inset: 0,
					transformPerspective: 1000,
				});
				gsap.set(steps.slice(1), { autoAlpha: 0, z: -340, yPercent: 6 });

				const timeline = gsap.timeline({
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top top",
						end: "+=340%",
						pin: pinRef.current,
						scrub: 0.9,
						anticipatePin: 1,
					},
				});

				steps.forEach((step, index) => {
					if (index === 0) return;
					const previous = steps[index - 1];
					timeline
						.to(previous, { autoAlpha: 0, z: 300, yPercent: -6, duration: 0.36 }, index)
						.to(step, { autoAlpha: 1, z: 0, yPercent: 0, duration: 0.46 }, index + 0.08)
						.to('[data-museum="trace"]', {
							scaleX: (index + 1) / steps.length,
							duration: 0.46,
						}, index + 0.08);
				});
			},
		);

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section
			ref={rootRef}
			id="operating-system"
			aria-labelledby="operating-system-title"
			className="relative z-[4] bg-archive-obsidian text-archive-paper"
		>
			<div
				ref={pinRef}
				className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden px-[6vw] py-[12vh]"
			>
				<h2
					id="operating-system-title"
					className="m-0 max-w-[14ch] font-condensed text-[clamp(2.6rem,7.4vmin,6.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.035em] text-archive-paper"
				>
					How a system moves from signal to evidence
				</h2>

				{/* How far down the corridor you are. */}
				<div aria-hidden="true" className="relative mt-[4vh] h-px w-full bg-archive-paper/20">
					<span
						data-museum="trace"
						className="absolute inset-y-0 left-0 block w-full origin-left scale-x-[0.25] bg-archive-brass"
					/>
				</div>

				<div className="relative mt-[6vh] min-h-[42vh] max-[899px]:mt-[4vh] max-[899px]:min-h-0 max-[899px]:space-y-[8vh]">
					{OPERATING_SYSTEM_STEPS.map((step) => (
						<article
							key={step.id}
							data-museum="step"
							className="flex flex-col justify-center will-change-transform"
						>
							<p className="m-0 font-catalog text-[0.62rem] font-semibold uppercase leading-none tracking-[0.28em] text-archive-brass">
								{step.systemLabel}
							</p>
							<h3 className="m-0 mt-[2vh] font-condensed text-[clamp(3.6rem,15vmin,13rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em] text-archive-paper">
								{step.title}
							</h3>
							<p className="m-0 mt-[2vh] max-w-[30ch] font-condensed text-[clamp(1.2rem,3vmin,2.4rem)] font-medium uppercase leading-[1.14] tracking-[0.01em] text-archive-paper/70">
								{step.statement}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
