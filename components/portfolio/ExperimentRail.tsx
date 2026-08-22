"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { getCenteredScrollLeft } from "@/lib/portfolio";
import { featuredExperiments } from "@/lib/portfolio-content";

type ExperimentRailProps = {
	activeIndex: number;
	onMove: (direction: -1 | 1) => void;
	onSelect: (index: number) => void;
};

export function ExperimentRail({ activeIndex, onMove, onSelect }: ExperimentRailProps) {
	const railRef = useRef<HTMLDivElement>(null);
	const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

	useEffect(() => {
		const rail = railRef.current;
		const card = cardRefs.current[activeIndex];
		if (!rail || !card) return;

		rail.scrollTo({
			left: getCenteredScrollLeft(
				card.offsetLeft,
				card.offsetWidth,
				rail.clientWidth,
				rail.scrollWidth - rail.clientWidth,
			),
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
		});
	}, [activeIndex]);

	return (
		<section className="experiment-section" aria-labelledby="selected-experiments">
			<div className="experiment-heading-row">
				<div className="archive-tray-heading">
					<span>Archive / {String(featuredExperiments.length).padStart(2, "0")} entries</span>
					<h2 id="selected-experiments">Select a system to inspect</h2>
				</div>
				<div className="rail-controls">
					<button type="button" onClick={() => onMove(-1)} aria-label="Previous project"><ArrowLeft aria-hidden="true" size={18} /></button>
					<button type="button" onClick={() => onMove(1)} aria-label="Next project"><ArrowRight aria-hidden="true" size={18} /></button>
				</div>
			</div>
			<div ref={railRef} className="experiment-rail">
				{featuredExperiments.map((project, index) => (
					<button
						key={project.title}
						ref={(node) => { cardRefs.current[index] = node; }}
						type="button"
						className="experiment-card"
						aria-pressed={activeIndex === index}
						onClick={() => onSelect(index)}
					>
						<div className="experiment-card-image">
							<Image src={project.image} alt={`${project.title} project preview`} fill sizes="280px" />
							<span className="exhibit-id">GF–{String(index + 1).padStart(3, "0")}</span>
							{project.placeholder && <span className="asset-note">Field image pending</span>}
						</div>
						<div className="experiment-card-footer">
							<div><strong>{project.title}</strong><span>{project.subtitle}</span></div>
							<span className="card-arrow"><ArrowRight aria-hidden="true" size={15} /></span>
						</div>
					</button>
				))}
			</div>
		</section>
	);
}
