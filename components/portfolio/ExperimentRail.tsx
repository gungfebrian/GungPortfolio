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
				<div className="archive-tray-heading">
					<span>Collection B / {String(featuredExperiments.length).padStart(2, "0")} entries</span>
					<h2 id="selected-experiments">Archive tray / selected systems</h2>
				</div>
				<div className="rail-controls">
					<button type="button" onClick={() => move(-1)} aria-label="Previous projects">
						<ArrowLeft aria-hidden="true" size={18} />
					</button>
					<button type="button" onClick={() => move(1)} aria-label="Next projects">
						<ArrowRight aria-hidden="true" size={18} />
					</button>
				</div>
			</div>
			<div ref={railRef} className="experiment-rail">
				{featuredExperiments.map((project, index) => (
					<Link key={project.title} href={project.href} className="experiment-card">
						<div className="experiment-card-image">
							<Image src={project.image} alt={`${project.title} project preview`} fill sizes="280px" />
							<span className="exhibit-id">GF–B{String(index + 1).padStart(2, "0")}</span>
							{project.placeholder && <span className="asset-note">Field image pending</span>}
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
