"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { getIntroMotionProfile } from "@/lib/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function IntroPortal() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const media = gsap.matchMedia();

			media.add(
				{
					compact: "(max-width: 899px)",
					reducedMotion: "(prefers-reduced-motion: reduce)",
				},
				(context) => {
					const conditions = context.conditions as {
						compact: boolean;
						reducedMotion: boolean;
					};
					const profile = getIntroMotionProfile(conditions);
					if (profile === "static") return;

					if (profile === "gentle") {
						gsap.from(".intro-portrait-shell", {
							autoAlpha: 0,
							y: 28,
							duration: 0.9,
							ease: "power3.out",
						});
						return;
					}

					const timeline = gsap.timeline({
						scrollTrigger: {
							trigger: rootRef.current,
							start: "top top",
							end: "+=140%",
							pin: pinRef.current,
							scrub: 0.9,
							anticipatePin: 1,
						},
					});

					timeline
						.to(".intro-name-top", { xPercent: -15, yPercent: -20 }, 0)
						.to(".intro-name-bottom", { xPercent: 13, yPercent: 18 }, 0)
						.to(".intro-portrait", { scale: 1.1, yPercent: -4 }, 0)
						.to(".intro-pixel", { xPercent: 65, yPercent: 18, rotation: 3 }, 0)
						.to(".intro-meta, .intro-scroll-cue", { autoAlpha: 0, y: -28 }, 0)
						.to(pinRef.current, { backgroundColor: "#f5f5f1" }, 0.5)
						.to(".intro-name", { color: "#11120f" }, 0.5)
						.to(".intro-portrait-shell", { clipPath: "inset(0% 0% 0% 0% round 0px)" }, 0.5)
						.to(".intro-portrait", { autoAlpha: 0.18, scale: 0.94 }, 0.7)
						.to(".intro-next", { autoAlpha: 1, y: 0 }, 0.72);
				},
			);

			return () => media.revert();
		},
		{ scope: rootRef },
	);

	return (
		<section ref={rootRef} id="about" className="intro-portal" aria-labelledby="intro-title">
			<div ref={pinRef} className="intro-pin">
				<div className="intro-meta">
					<span>Computer engineer</span>
					<span>Bali · Indonesia</span>
				</div>

				<h1 id="intro-title" className="intro-name" aria-label="Gung Febrian">
					<span className="intro-name-top" aria-hidden="true">Gung</span>
					<span className="intro-name-bottom" aria-hidden="true">Febrian</span>
				</h1>

				<div className="intro-portrait-shell">
					<Image
						className="intro-portrait"
						src="/images/profile/me-big.png"
						alt="Gung Febrian"
						fill
						priority
						sizes="(max-width: 899px) 78vw, 520px"
					/>
				</div>

				<div className="intro-pixel" aria-hidden="true">
					<Image src="/images/profile/pixel.png" alt="" fill sizes="130px" />
				</div>

				<p className="intro-thesis">
					I turn uncertain signals into systems that can perceive, decide, and act.
				</p>

				<div className="intro-scroll-cue" aria-hidden="true">
					<span>Scroll to enter the work</span>
					<i />
				</div>

				<div className="intro-next" aria-hidden="true">
					<span>Chapter 02</span>
					<strong>Selected systems</strong>
				</div>
			</div>
		</section>
	);
}
