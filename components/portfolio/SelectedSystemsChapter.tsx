"use client";

import { featuredExperiments } from "@/lib/portfolio-content";
import { ExhibitColonnade } from "./ExhibitColonnade";

/*
 * Chapter 02 — the hall you arrive in after the entrance.
 *
 * The doorway out to /projects used to live here too, which meant the visitor
 * was shown the exit one room before the tour ended and everything after it —
 * the operating system, the curator — sat past a door most people would already
 * have walked through. `ArchiveGateway` is now rendered last, from `app/page.tsx`.
 */
export function SelectedSystemsChapter() {
	return (
		<section className="museum-featured" id="featured-exhibit" aria-labelledby="colonnade-title">
			<ExhibitColonnade exhibits={featuredExperiments} />
		</section>
	);
}
