"use client";

import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { FeaturedExperiment } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroWorkbenchProps = {
	project: FeaturedExperiment;
};

export function HeroWorkbench({ project }: HeroWorkbenchProps) {
	const rootRef = useRef<HTMLElement>(null);
	const mediaRef = useRef<HTMLDivElement>(null);
	const dragState = useRef({ active: false, pointerX: 0, scrollLeft: 0 });

	useGSAP(() => {
		const media = gsap.matchMedia();
		media.add({ desktop: "(min-width: 900px)", reduceMotion: "(prefers-reduced-motion: reduce)" }, (mediaContext) => {
			const { desktop, reduceMotion } = mediaContext.conditions as { desktop: boolean; reduceMotion: boolean };
			if (reduceMotion) return;

			gsap.timeline({
				defaults: { duration: 0.82, ease: "power3.out" },
				scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
			})
				.from(".hero-word", { yPercent: 115, autoAlpha: 0, stagger: 0.07 })
				.from(".workbench-stage", { clipPath: "inset(0 50% 0 50%)" }, "<0.08")
				.from(".drafting-pillar", { autoAlpha: 0, y: 28, stagger: 0.08 }, "<0.12")
				.from(".tech-note", { autoAlpha: 0, x: -10, stagger: 0.04 }, "<0.2");

			if (desktop) {
				gsap.to(".workbench-stage", {
					y: -28,
					ease: "none",
					scrollTrigger: { trigger: rootRef.current, start: "top top", end: "bottom top", scrub: 0.8 },
				});
			}
		});
		return () => media.revert();
	}, { scope: rootRef });

	const beginMediaDrag = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!mediaRef.current) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		dragState.current = { active: true, pointerX: event.clientX, scrollLeft: mediaRef.current.scrollLeft };
		event.currentTarget.classList.add("is-dragging");
	};

	const moveMediaDrag = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!dragState.current.active || !mediaRef.current) return;
		mediaRef.current.scrollLeft = dragState.current.scrollLeft - (event.clientX - dragState.current.pointerX);
	};

	const endMediaDrag = (event: React.PointerEvent<HTMLDivElement>) => {
		dragState.current.active = false;
		if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
		event.currentTarget.classList.remove("is-dragging");
	};

	return (
		<section ref={rootRef} className="portfolio-hero" aria-label="Featured exhibit">
			<header className="chapter-two-catalog">
				<span>Featured exhibit</span>
				<strong>GF–001</strong>
			</header>

			<div className="chapter-two-drafting" aria-hidden="true" />
			<div className="drafting-pillar drafting-pillar-left" aria-hidden="true">
				<Image src="/images/artifacts/ionic-pillar-specimen-v1.png" alt="" fill sizes="220px" />
			</div>
			<div className="drafting-pillar drafting-pillar-right" aria-hidden="true">
				<Image src="/images/artifacts/ionic-pillar-specimen-v1.png" alt="" fill sizes="220px" />
			</div>

			<h2 className="hero-copy hero-copy-left" id="featured-exhibit-title">
				<span className="hero-line-mask"><span className="hero-word">I build</span></span>
				<span className="hero-line-mask"><span className="hero-word">systems</span></span>
			</h2>
			<div className="hero-copy hero-copy-see"><div className="hero-line-mask"><span className="hero-word">that see,</span></div></div>
			<div className="hero-copy hero-copy-think"><div className="hero-line-mask"><span className="hero-word">think,</span></div></div>
			<div className="hero-copy hero-copy-move"><div className="hero-line-mask"><span className="hero-word">and move.</span></div></div>

			<div className="tech-note note-feature">Collection ID<br />GF–001</div>
			<div className="tech-note note-identity">System class<br />{project.subtitle}</div>
			<div className="tech-note note-state">Featured exhibit<br />GF–001</div>

			<div className="workbench-stage">
				<div className="featured-project-content">
					<div className="workbench-stage-kicker">
						<span>Featured project</span>
						<Link href={project.href} aria-label={`Open ${project.title}`}><ArrowUpRight aria-hidden="true" size={19} /></Link>
					</div>
					<div className="workbench-stage-header">
						<div>
							<Link href={project.href}>{project.title}</Link>
							<p>{project.subtitle}</p>
						</div>
						<span>{project.tools.join(" · ")}</span>
					</div>

					<div
						ref={mediaRef}
						className="workbench-media"
						tabIndex={0}
						aria-label={`${project.title} media — scroll, drag, or swipe to inspect`}
						onPointerDown={beginMediaDrag}
						onPointerMove={moveMediaDrag}
						onPointerUp={endMediaDrag}
						onPointerCancel={endMediaDrag}
					>
						{project.media.map((image, index) => (
							<figure key={image} className="workbench-media-frame">
								<Image src={image} alt={`${project.title} project view ${index + 1}`} fill priority={index === 0} sizes="(max-width: 899px) 88vw, 640px" />
								<figcaption>{String(index + 1).padStart(2, "0")} / {String(project.media.length).padStart(2, "0")}</figcaption>
							</figure>
						))}
					</div>

					<div className="workbench-stage-footer">
						<span>Scroll, drag, or swipe to inspect</span>
						<Link href={project.href}>Open exhibit <ArrowUpRight aria-hidden="true" size={17} /></Link>
					</div>
				</div>
			</div>
		</section>
	);
}
