"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { featuredExperiments } from "@/lib/portfolio-content";

export function ExperimentRail() {
	const railRef = useRef<HTMLDivElement>(null);

	const move = (direction: -1 | 1) => {
		railRef.current?.scrollBy({
			left: direction * Math.min(620, window.innerWidth * 0.72),
			behavior: "smooth",
		});
	};

	return (
		<section className="experiment-section" aria-labelledby="selected-experiments">
			<div className="experiment-heading-row">
				<h2 id="selected-experiments">Selected experiments</h2>
				<div className="rail-controls">
					<button onClick={() => move(-1)} aria-label="Previous projects">
						<ArrowLeft aria-hidden="true" size={18} />
					</button>
					<button onClick={() => move(1)} aria-label="Next projects">
						<ArrowRight aria-hidden="true" size={18} />
					</button>
				</div>
			</div>
			<div ref={railRef} className="experiment-rail">
				{featuredExperiments.map((project) => (
					<Link key={project.title} href={project.href} className="experiment-card">
						<div className="experiment-card-image">
							<Image src={project.image} alt="" fill sizes="280px" />
							{project.placeholder && <span className="asset-note">Temporary image</span>}
						</div>
						<div className="experiment-card-footer">
							<div>
								<strong>{project.title}</strong>
								<span>{project.subtitle}</span>
							</div>
							<span className="card-arrow"><ArrowRight aria-hidden="true" size={15} /></span>
						</div>
					</Link>
				))}
			</div>
		</section>
	);
}
