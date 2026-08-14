import { CreativeNav } from "@/components/portfolio/CreativeNav";
import { IntroPortal } from "@/components/portfolio/IntroPortal";
import { SelectedSystemsChapter } from "@/components/portfolio/SelectedSystemsChapter";

export default function Home() {
	return (
		<main className="portfolio-shell home-shell">
			<CreativeNav />
			<IntroPortal />
			<SelectedSystemsChapter />
		</main>
	);
}
