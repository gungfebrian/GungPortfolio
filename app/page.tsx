import { ArchiveGateway } from "@/components/portfolio/ArchiveGateway";
import { ChapterHold } from "@/components/portfolio/ChapterHold";
import { ClawdeliusMaximoules } from "@/components/portfolio/ClawdeliusMaximoules";
import { IntroPortal } from "@/components/portfolio/IntroPortal";
import { MuseumChrome } from "@/components/portfolio/MuseumChrome";
import { SelectedSystemsChapter } from "@/components/portfolio/SelectedSystemsChapter";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";

/*
 * The building, in the order you walk it.
 *
 *   01  the entrance    through the painting, onto the name
 *   02  the hall        the featured works, lit one at a time
 *   03  the relic       Clawdelius Maximoules, alone and roped off
 *   04  the door        out into the archive
 *
 * The door used to sit inside Chapter 02, which offered the exit two rooms
 * before the tour ended. It is last now: you leave only once there is nothing
 * left to see.
 *
 * Two rooms are built, working, and deliberately not rendered — both tagged
 * `#unactive` in their own files: `OperatingSystemChapter`, the
 * signal-to-evidence corridor, and `CuratorsNote`, whose place in the running
 * order the relic currently holds. Re-import either here to restore it.
 */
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
			<ChapterHold />
			<SmoothScroll>
				<main className="portfolio-shell home-shell">
					<IntroPortal />
					<SelectedSystemsChapter />
					<ClawdeliusMaximoules />
					<ArchiveGateway />
				</main>
			</SmoothScroll>
		</>
	);
}
