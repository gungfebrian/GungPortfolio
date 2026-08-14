import { CreativeNav } from "@/components/portfolio/CreativeNav";
import { ExperimentRail } from "@/components/portfolio/ExperimentRail";
import { HeroWorkbench } from "@/components/portfolio/HeroWorkbench";
import { IntroPortal } from "@/components/portfolio/IntroPortal";

export default function Home() {
	return (
		<main className="portfolio-shell home-shell">
			<CreativeNav />
			<IntroPortal />
			<div className="chapter-two" id="selected-work">
				<HeroWorkbench />
				<ExperimentRail />
				<footer className="portfolio-index-footer">
					<span>Last updated</span>
					<strong>August 14, 2026</strong>
					<span aria-hidden="true">+ · · · ─── · · · +</span>
				</footer>
			</div>
		</main>
	);
}
