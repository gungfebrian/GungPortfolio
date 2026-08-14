"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { HOMEPAGE_FEATURED_EXHIBIT } from "@/lib/portfolio-content";
import { HeroWorkbench } from "./HeroWorkbench";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SelectedSystemsChapter() {
	const rootRef = useRef<HTMLElement>(null);

	useGSAP(() => {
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

				gsap.timeline({
					scrollTrigger: { trigger: ".museum-gateway", start: "top 82%", once: true },
				})
					.from(".museum-gateway__drafting-line--vertical", {
						scaleY: 0,
						transformOrigin: "top",
						duration: 0.7,
						stagger: 0.06,
					})
					.from(".museum-gateway__drafting-line--horizontal", {
						scaleX: 0,
						transformOrigin: "left",
						duration: 0.7,
						stagger: 0.06,
					}, "<")
					.from(".museum-gateway__link", { autoAlpha: 0, y: 32, duration: 0.68 }, "<0.18")
					.from(".museum-gateway__meta", { autoAlpha: 0, y: 12, duration: 0.42 }, "<0.2");

				if (desktop) {
					gsap.to(".museum-gateway__drafting span:nth-child(odd)", {
						yPercent: -8,
						ease: "none",
						scrollTrigger: {
							trigger: ".museum-gateway",
							start: "top bottom",
							end: "bottom top",
							scrub: 0.8,
						},
					});
				}
			},
		);

		return () => media.revert();
	}, { scope: rootRef });

	return (
		<section ref={rootRef} className="museum-featured" id="featured-exhibit" aria-labelledby="featured-exhibit-title">
			<HeroWorkbench project={HOMEPAGE_FEATURED_EXHIBIT} />
			<div className="museum-gateway">
				<div className="museum-gateway__drafting" aria-hidden="true">
					<span className="museum-gateway__drafting-line--vertical" />
					<span className="museum-gateway__drafting-line--horizontal" />
					<span className="museum-gateway__drafting-line--vertical" />
					<span className="museum-gateway__drafting-line--horizontal" />
				</div>
				<p>Beyond the selected exhibit</p>
				<Link href="/projects" className="museum-gateway__link">
					<span>Enter the project archive</span>
					<ArrowRight aria-hidden="true" />
				</Link>
				<div className="museum-gateway__meta" aria-hidden="true">
					<span>Collection access / All systems</span><span>GF–ARCHIVE</span>
				</div>
			</div>
		</section>
	);
}
