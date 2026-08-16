"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { getIntroMotionProfile } from "@/lib/portfolio";
import { ARCHIVE_HERO_CONTENT } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function IntroPortal() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);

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
			if (profile === "static") return;

			const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });
			entrance
				.from(".museum-intro__title-line", { yPercent: 115, duration: 0.9, stagger: 0.08 })
				.from(".museum-plate", { clipPath: "inset(100% 0 0)", duration: profile === "gentle" ? 0.8 : 1.05 }, "<0.08")
				.from(".museum-pillar-segment", { autoAlpha: 0, y: 34, duration: 0.75, stagger: 0.08 }, "<0.2")
				.from(".museum-guide--horizontal, .museum-dimension--capital, .museum-dimension--shaft", { autoAlpha: 0, scaleX: 0, transformOrigin: "left", duration: 0.5, stagger: 0.05 }, "<0.12")
				.from(".museum-guide--vertical, .museum-dimension--height", { autoAlpha: 0, scaleY: 0, transformOrigin: "top", duration: 0.5, stagger: 0.05 }, "<")
				.from(".museum-catalog > div, .museum-annotation", { autoAlpha: 0, y: 12, duration: 0.42, stagger: 0.05 }, "<0.08");

			if (profile === "gentle") return;

			const handoff = gsap.timeline({
				scrollTrigger: {
					trigger: rootRef.current,
					start: "top top",
					end: "+=165%",
					pin: pinRef.current,
					scrub: 0.9,
					anticipatePin: 1,
				},
			});

			handoff
				.to(".museum-intro__title-line--top", { xPercent: -18, yPercent: -14 }, 0)
				.to(".museum-intro__title-line--bottom", { xPercent: 15, yPercent: 16 }, 0)
				.to(".museum-guide--horizontal", { xPercent: -9 }, 0)
				.to(".museum-guide--vertical", { yPercent: 8 }, 0)
				.to(".museum-catalog--left", { xPercent: -12, yPercent: -10 }, 0)
				.to(".museum-catalog--right", { xPercent: 10, yPercent: 12 }, 0)
				.to(".museum-pillar-segment--capital", { xPercent: -112, yPercent: 32, rotation: -2, scale: 0.66 }, 0.08)
				.to(".museum-pillar-segment--shaft", { xPercent: 118, yPercent: 10, rotation: 1, scale: 0.54 }, 0.08)
				.to(".museum-pillar-segment--base", { xPercent: -108, yPercent: -18, rotation: -1, scale: 0.7 }, 0.08)
				.to(".museum-dimension, .museum-datum, .museum-intro__cue, .museum-annotation", { autoAlpha: 0 }, 0.22)
				.to(pinRef.current, { backgroundColor: "#e8e1d2" }, 0.5)
				.to(".museum-intro__title-line", { color: "#111820" }, 0.5)
				.to(".museum-plate", { autoAlpha: 0 }, 0.58)
				.to(".museum-catalog, .museum-intro__thesis, .museum-intro__header", { autoAlpha: 0 }, 0.64)
				.to(".museum-handoff", { autoAlpha: 1, y: 0 }, 0.72);
		});

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section ref={rootRef} id="entrance" className="museum-intro" aria-labelledby="museum-intro-title">
			<div ref={pinRef} className="museum-intro__pin">
				<header className="museum-intro__header">
					<span>{ARCHIVE_HERO_CONTENT.collection}</span>
					<span>GF / Bali / 2026</span>
				</header>

				<h1 id="museum-intro-title" className="museum-intro__title" aria-label="Gung Febrian">
					<span className="museum-intro__title-mask"><span className="museum-intro__title-line museum-intro__title-line--top" aria-hidden="true">Gung</span></span>
					<span className="museum-intro__title-mask"><span className="museum-intro__title-line museum-intro__title-line--bottom" aria-hidden="true">Febrian</span></span>
				</h1>

				<div className="museum-plate">
					<div className="museum-plate__drafting" aria-hidden="true">
						<span className="museum-guide museum-guide--horizontal" />
						<span className="museum-guide museum-guide--horizontal museum-guide--horizontal-b" />
						<span className="museum-guide museum-guide--vertical" />
						<span className="museum-guide museum-guide--vertical museum-guide--vertical-b" />
						<span className="museum-dimension museum-dimension--height"><i /><b>H / 01</b><i /></span>
						<span className="museum-dimension museum-dimension--capital"><i /><b>CAP / A</b><i /></span>
						<span className="museum-dimension museum-dimension--shaft"><i /><b>SHAFT / B</b><i /></span>
						<span className="museum-datum museum-datum--a">A</span>
						<span className="museum-datum museum-datum--b">B</span>
						<span className="museum-annotation">SCALE 1:12</span>
					</div>

					<figure className="museum-specimen" role="img" aria-label={ARCHIVE_HERO_CONTENT.alt}>
						<div className="museum-specimen__reveal">
							{(["capital", "shaft", "base"] as const).map((segment) => (
								<div key={segment} className={`museum-pillar-segment museum-pillar-segment--${segment}`}>
									<Image src={ARCHIVE_HERO_CONTENT.assetPath} alt="" fill priority sizes="(max-width: 899px) 76vw, 520px" />
								</div>
							))}
						</div>
						<figcaption>{ARCHIVE_HERO_CONTENT.artifactId} / Ionic elevation / Scale 1:12</figcaption>
					</figure>
				</div>

				<dl className="museum-catalog museum-catalog--left">
					<div><dt>Artifact</dt><dd>{ARCHIVE_HERO_CONTENT.artifactId}</dd></div>
					<div><dt>Discipline</dt><dd>{ARCHIVE_HERO_CONTENT.discipline}</dd></div>
				</dl>
				<dl className="museum-catalog museum-catalog--right">
					<div><dt>Origin</dt><dd>{ARCHIVE_HERO_CONTENT.location}</dd></div>
					<div><dt>System class</dt><dd>PERCEPTION / CONTROL</dd></div>
				</dl>

				<p className="museum-intro__thesis">{ARCHIVE_HERO_CONTENT.thesis}</p>
				<div className="museum-intro__cue" aria-hidden="true"><span>{ARCHIVE_HERO_CONTENT.scrollCue}</span><i /></div>
				<div className="museum-handoff" aria-hidden="true"><span>Chapter 02</span><strong>Featured exhibit</strong></div>
			</div>
		</section>
	);
}
