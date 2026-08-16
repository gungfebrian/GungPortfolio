import { IntroPortal } from "@/components/portfolio/IntroPortal";
import { MuseumChrome } from "@/components/portfolio/MuseumChrome";
import { OperatingSystemChapter } from "@/components/portfolio/OperatingSystemChapter";
import { SelectedSystemsChapter } from "@/components/portfolio/SelectedSystemsChapter";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";

export default function Home() {
	return (
		<>
			{/*
			  * Chrome sits outside the smooth wrapper on purpose: ScrollSmoother
			  * transforms #smooth-content, and a transform makes it the containing
			  * block for any `position: fixed` descendant, which would pin the
			  * corner labels to the page instead of the viewport.
			  */}
			<MuseumChrome />
			<SmoothScroll>
				<main className="portfolio-shell home-shell">
					<IntroPortal />
					<SelectedSystemsChapter />
					<OperatingSystemChapter />
				</main>
			</SmoothScroll>
		</>
	);
}
