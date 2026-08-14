"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { OPERATING_SYSTEM_STEPS } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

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

				const steps = gsap.utils.toArray<HTMLElement>(".operating-step");
				if (!desktop) {
					steps.forEach((step) => {
						gsap.from(step, {
							autoAlpha: 0,
							y: 28,
							duration: 0.65,
							scrollTrigger: { trigger: step, start: "top 82%", once: true },
						});
					});
					return;
				}

				rootRef.current?.classList.add("is-motion-ready");
				gsap.set(steps.slice(1), { autoAlpha: 0, yPercent: 12 });
				const timeline = gsap.timeline({
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top top",
						end: "+=320%",
						pin: pinRef.current,
						scrub: 0.9,
						anticipatePin: 1,
					},
				});

				timeline
					.to(".operating-system__drafting span:nth-child(1)", { xPercent: -8, duration: 3 }, 0)
					.to(".operating-system__drafting span:nth-child(2)", { xPercent: 11, duration: 3 }, 0)
					.to(".operating-system__drafting span:nth-child(3)", { yPercent: -9, duration: 3 }, 0);

				steps.forEach((step, index) => {
					if (index === 0) return;
					const previous = steps[index - 1];
					const position = index;
					timeline
						.to(previous, { autoAlpha: 0, yPercent: -10, duration: 0.36 }, position)
						.to(step, { autoAlpha: 1, yPercent: 0, duration: 0.46 }, position + 0.08)
						.to(".operating-system__trace-progress", { scaleX: (index + 1) / steps.length, duration: 0.46 }, position + 0.08);
				});

				return () => {
					rootRef.current?.classList.remove("is-motion-ready");
				};
			},
		);

		return () => {
			rootRef.current?.classList.remove("is-motion-ready");
			media.revert();
		};
	}, { scope: rootRef });

	return (
		<section ref={rootRef} id="operating-system" className="operating-system" aria-labelledby="operating-system-title">
			<div ref={pinRef} className="operating-system__pin">
				<header className="operating-system__header">
					<span>Chapter 03 / Operating system</span>
					<h2 id="operating-system-title">How a system moves from signal to evidence.</h2>
				</header>
				<div className="operating-system__trace" aria-hidden="true"><span className="operating-system__trace-progress" /></div>
				<div className="operating-system__steps">
					{OPERATING_SYSTEM_STEPS.map((step) => (
						<article key={step.id} className={`operating-step operating-step--${step.id}`}>
							<span className="operating-step__index">{step.index} / 04</span>
							<p className="operating-step__label">{step.systemLabel}</p>
							<h3>{step.title}</h3>
							<p className="operating-step__statement">{step.statement}</p>
							<p className="operating-step__annotation">{step.annotation}</p>
						</article>
					))}
				</div>
				<div className="operating-system__drafting" aria-hidden="true"><span /><span /><span /><i>GF–SYS / LOOP</i></div>
			</div>
		</section>
	);
}
