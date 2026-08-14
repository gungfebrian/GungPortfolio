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
						gsap
							.timeline({ defaults: { ease: "power3.out" } })
							.from(".archive-specimen-reveal", {
								clipPath: "inset(100% 0 0 0)",
								duration: 0.9,
							})
							.from(
								".archive-specimen-visual",
								{ autoAlpha: 0, y: 24, scale: 0.96, duration: 0.8 },
								"<",
							)
							.from(
								".archive-catalog-item, .archive-status",
								{ autoAlpha: 0, y: 12, stagger: 0.07, duration: 0.5 },
								"<0.3",
							);
						return;
					}

					gsap
						.timeline({ defaults: { ease: "power3.out" } })
						.from(".archive-specimen-reveal", {
							clipPath: "inset(100% 0 0 0)",
							duration: 1.05,
						})
						.from(
							".archive-specimen-visual",
							{ y: 38, scale: 0.96, duration: 1.1 },
							"<",
						)
						.fromTo(
							".archive-scan-line",
							{ yPercent: -120, autoAlpha: 0 },
							{ yPercent: 720, autoAlpha: 1, duration: 1.05, ease: "power1.inOut" },
							0,
						)
						.from(
							".archive-rule",
							{ scaleX: 0, transformOrigin: "left", duration: 0.65, stagger: 0.08 },
							0.34,
						)
						.from(
							".archive-catalog-item, .archive-status",
							{ autoAlpha: 0, y: 12, stagger: 0.06, duration: 0.52 },
							0.46,
						);

					const timeline = gsap.timeline({
							scrollTrigger: {
								trigger: rootRef.current,
								start: "top top",
								end: "+=145%",
							pin: pinRef.current,
							scrub: 0.9,
							anticipatePin: 1,
						},
					});

					timeline
						.to(".intro-name-top", { xPercent: -16, yPercent: -18 }, 0)
						.to(".intro-name-bottom", { xPercent: 12, yPercent: 16 }, 0)
						.to(
							".archive-specimen-visual",
							{ xPercent: -5, yPercent: -5, rotation: 4, scale: 1.08 },
							0,
						)
						.to(".archive-catalog-left", { xPercent: -10, yPercent: -16 }, 0)
						.to(".archive-catalog-right", { xPercent: 8, yPercent: 13 }, 0)
						.to(
							".intro-meta, .intro-scroll-cue, .archive-status",
							{ autoAlpha: 0, y: -24 },
							0,
						)
						.to(".archive-scan-line, .archive-registration", { autoAlpha: 0 }, 0.18)
						.to(pinRef.current, { backgroundColor: "#f1f0e8" }, 0.5)
						.to(".intro-name", { color: "#0b0c0c" }, 0.5)
						.to(".archive-specimen-field", { backgroundColor: "#0b0c0c" }, 0.5)
						.to(".archive-specimen-visual", { autoAlpha: 0.16, scale: 0.94 }, 0.7)
						.to(".archive-catalog", { autoAlpha: 0 }, 0.68)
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
					<span>{ARCHIVE_HERO_CONTENT.collection}</span>
					<span>Collection / 2026</span>
				</div>
				<div className="archive-registration" aria-hidden="true">
					<span className="archive-rule" />
					<span className="archive-rule" />
					<i>+</i>
				</div>

				<h1 id="intro-title" className="intro-name" aria-label="Gung Febrian">
					<span className="intro-name-top" aria-hidden="true">Gung</span>
					<span className="intro-name-bottom" aria-hidden="true">Febrian</span>
				</h1>

				<div className="archive-specimen-field" aria-hidden="true" />
				<figure className="archive-specimen">
					<div className="archive-specimen-reveal">
						<div className="archive-specimen-visual">
							<Image
								className="archive-specimen-image"
								src={ARCHIVE_HERO_CONTENT.assetPath}
								alt={ARCHIVE_HERO_CONTENT.alt}
								fill
								priority
								sizes="(max-width: 899px) 88vw, 620px"
							/>
						</div>
						<span className="archive-scan-line" aria-hidden="true" />
					</div>
					<figcaption>{ARCHIVE_HERO_CONTENT.artifactId} / Marble maker study</figcaption>
				</figure>

				<dl className="archive-catalog archive-catalog-left">
					<div className="archive-catalog-item">
						<dt>Artifact</dt>
						<dd>{ARCHIVE_HERO_CONTENT.artifactId}</dd>
					</div>
					<div className="archive-catalog-item">
						<dt>Discipline</dt>
						<dd>{ARCHIVE_HERO_CONTENT.discipline}</dd>
					</div>
				</dl>

				<dl className="archive-catalog archive-catalog-right">
					<div className="archive-catalog-item">
						<dt>Origin</dt>
						<dd>{ARCHIVE_HERO_CONTENT.location}</dd>
					</div>
					<div className="archive-catalog-item">
						<dt>System class</dt>
						<dd>PERCEPTION / CONTROL</dd>
					</div>
				</dl>

				<div className="archive-status">
					<span aria-hidden="true" />
					{ARCHIVE_HERO_CONTENT.status}
				</div>

				<p className="intro-thesis">
					{ARCHIVE_HERO_CONTENT.thesis}
				</p>

				<div className="intro-scroll-cue" aria-hidden="true">
					<span>{ARCHIVE_HERO_CONTENT.scrollCue}</span>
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
