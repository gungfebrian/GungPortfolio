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
				.from(".archive-specimen-reveal", { clipPath: "inset(100% 0 0 0)", duration: profile === "gentle" ? 0.85 : 1.05 })
				.from(".archive-pillar-capital", { autoAlpha: 0, y: -54, duration: 0.82 }, "<0.08")
				.from(".archive-pillar-shaft", { autoAlpha: 0, y: 46, duration: 0.9 }, "<0.02")
				.from(".archive-pillar-base", { autoAlpha: 0, y: 74, duration: 0.78 }, "<0.04")
				.from(".archive-rule", { scaleX: 0, transformOrigin: "left", duration: 0.62, stagger: 0.08 }, "<0.12")
				.from(".archive-catalog-item, .archive-status", { autoAlpha: 0, y: 12, stagger: 0.05, duration: 0.48 }, "<0.1");

			if (profile === "gentle") return;

			gsap.timeline({
				scrollTrigger: {
					trigger: rootRef.current,
					start: "top top",
					end: "+=155%",
					pin: pinRef.current,
					scrub: 0.9,
					anticipatePin: 1,
				},
			})
				.to(".intro-name-top", { xPercent: -17, yPercent: -16 }, 0)
				.to(".intro-name-bottom", { xPercent: 13, yPercent: 17 }, 0)
				.to(".archive-pillar-capital", { xPercent: -102, yPercent: 34, rotation: -2, scale: 0.68 }, 0)
				.to(".archive-pillar-shaft", { xPercent: 116, yPercent: 12, rotation: 1, scale: 0.56 }, 0)
				.to(".archive-pillar-base", { xPercent: -112, yPercent: -18, rotation: -1, scale: 0.72 }, 0)
				.to(".archive-catalog-left", { xPercent: -10, yPercent: -14 }, 0)
				.to(".archive-catalog-right", { xPercent: 8, yPercent: 12 }, 0)
				.to(".intro-meta, .intro-scroll-cue, .archive-status", { autoAlpha: 0, y: -22 }, 0)
				.to(".archive-scan-line, .archive-registration", { autoAlpha: 0 }, 0.2)
				.to(pinRef.current, { backgroundColor: "#e8e1d2" }, 0.48)
				.to(".intro-name", { color: "#111820" }, 0.48)
				.to(".archive-specimen-field", { autoAlpha: 0 }, 0.5)
				.to(".archive-pillar-segment", { autoAlpha: 0.22 }, 0.68)
				.to(".archive-catalog", { autoAlpha: 0 }, 0.68)
				.to(".intro-next", { autoAlpha: 1, y: 0 }, 0.74);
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
						<span className="museum-guide museum-guide--vertical" />
						<span className="museum-dimension museum-dimension--height"><i /><b>H / 01</b><i /></span>
						<span className="museum-dimension museum-dimension--capital"><i /><b>CAP / A</b><i /></span>
						<span className="museum-datum museum-datum--a">A</span>
						<span className="museum-datum museum-datum--b">B</span>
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
