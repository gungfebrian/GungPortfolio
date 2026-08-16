"use client";

import { featuredExperiments } from "@/lib/portfolio-content";
import { ArchiveGateway } from "./ArchiveGateway";
import { ExhibitColonnade } from "./ExhibitColonnade";

/*
 * Chapter 02 — the hall you arrive in after the entrance, and the door out of
 * it. Both halves carry their own motion, so this is only the room they sit in.
 */
export function SelectedSystemsChapter() {
	return (
		<section className="museum-featured" id="featured-exhibit" aria-labelledby="colonnade-title">
			<ExhibitColonnade exhibits={featuredExperiments} />
			<ArchiveGateway />
		</section>
	);
}
