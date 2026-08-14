"use client";

import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { FeaturedExperiment } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type HeroWorkbenchProps = {
	activeIndex: number;
	project: FeaturedExperiment;
	onPrevious: () => void;
	onNext: () => void;
};

export function HeroWorkbench({ activeIndex, project, onPrevious, onNext }: HeroWorkbenchProps) {
	const rootRef = useRef<HTMLElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);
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

	useGSAP(() => {
		mediaRef.current?.scrollTo({ left: 0 });
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		gsap.from(".featured-project-content", { autoAlpha: 0, y: 12, duration: 0.38, ease: "power2.out" });
	}, { scope: stageRef, dependencies: [activeIndex], revertOnUpdate: true });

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
		<section ref={rootRef} className="portfolio-hero" aria-label="Featured systems archive">
			<header className="chapter-two-catalog">
				<span>Collection / Applied systems</span>
				<strong>Archive tray 02</strong>
			</header>

			<div className="chapter-two-drafting" aria-hidden="true" />
			<div className="drafting-pillar drafting-pillar-left" aria-hidden="true">
				<Image src="/images/artifacts/ionic-pillar-specimen-v1.png" alt="" fill sizes="220px" />
			</div>
			<div className="drafting-pillar drafting-pillar-right" aria-hidden="true">
				<Image src="/images/artifacts/ionic-pillar-specimen-v1.png" alt="" fill sizes="220px" />
			</div>

			<h2 className="hero-copy hero-copy-left" id="home-title">
				<span className="hero-line-mask"><span className="hero-word">I build</span></span>
				<span className="hero-line-mask"><span className="hero-word">systems</span></span>
			</h2>
			<div className="hero-copy hero-copy-see"><div className="hero-line-mask"><span className="hero-word">that see,</span></div></div>
			<div className="hero-copy hero-copy-think"><div className="hero-line-mask"><span className="hero-word">think,</span></div></div>
			<div className="hero-copy hero-copy-move"><div className="hero-line-mask"><span className="hero-word">and move.</span></div></div>

			<div className="tech-note note-feature">Collection ID<br />GF–{String(activeIndex + 1).padStart(3, "0")}</div>
			<div className="tech-note note-identity">System class<br />{project.subtitle}</div>
			<div className="tech-note note-state">Selected exhibit<br />{String(activeIndex + 1).padStart(2, "0")} / 06</div>

			<div ref={stageRef} className="workbench-stage">
				<div className="featured-project-content" key={project.title}>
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
						aria-label={`${project.title} media — drag or swipe to inspect`}
						onPointerDown={beginMediaDrag}
						onPointerMove={moveMediaDrag}
						onPointerUp={endMediaDrag}
						onPointerCancel={endMediaDrag}
					>
						{project.media.map((image, index) => (
							<figure key={image} className="workbench-media-frame">
								<Image src={image} alt={`${project.title} project view ${index + 1}`} fill priority={activeIndex === 0 && index === 0} sizes="(max-width: 899px) 88vw, 640px" />
								<figcaption>{String(index + 1).padStart(2, "0")} / {String(project.media.length).padStart(2, "0")}</figcaption>
							</figure>
						))}
					</div>

					<div className="workbench-stage-footer">
						<button type="button" onClick={onPrevious} aria-label="Previous featured project"><ArrowLeft aria-hidden="true" size={17} /></button>
						<span>Drag media to inspect</span>
						<button type="button" onClick={onNext} aria-label="Next featured project"><ArrowRight aria-hidden="true" size={17} /></button>
					</div>
				</div>
			</div>
		</section>
	);
}
