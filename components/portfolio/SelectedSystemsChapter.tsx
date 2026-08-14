"use client";

import { useState } from "react";
import { cycleIndex } from "@/lib/portfolio";
import { featuredExperiments } from "@/lib/portfolio-content";
import { ExperimentRail } from "./ExperimentRail";
import { HeroWorkbench } from "./HeroWorkbench";

export function SelectedSystemsChapter() {
	const [activeIndex, setActiveIndex] = useState(0);
	const activeProject = featuredExperiments[activeIndex];
	const move = (direction: -1 | 1) => {
		setActiveIndex((current) => cycleIndex(current, direction, featuredExperiments.length));
	};

	return (
		<div className="chapter-two" id="selected-work">
			<HeroWorkbench activeIndex={activeIndex} project={activeProject} onPrevious={() => move(-1)} onNext={() => move(1)} />
			<ExperimentRail activeIndex={activeIndex} onMove={move} onSelect={setActiveIndex} />
			<footer className="portfolio-index-footer">
				<span>Systems built to perceive, decide, and act.</span>
				<strong>GF Archive</strong>
				<span aria-hidden="true">— 02</span>
			</footer>
		</div>
	);
}
