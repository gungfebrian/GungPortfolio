import { CreativeNav } from "@/components/portfolio/CreativeNav";
import { IntroPortal } from "@/components/portfolio/IntroPortal";
import { OperatingSystemChapter } from "@/components/portfolio/OperatingSystemChapter";
import { SelectedSystemsChapter } from "@/components/portfolio/SelectedSystemsChapter";
import { HOMEPAGE_CHAPTERS } from "@/lib/portfolio-content";

export default function Home() {
	return (
		<main className="portfolio-shell home-shell">
			<CreativeNav chapters={HOMEPAGE_CHAPTERS} />
			<IntroPortal />
			<SelectedSystemsChapter />
			<OperatingSystemChapter />
		</main>
	);
}
