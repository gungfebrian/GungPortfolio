"use client";

import { ExhibitRoom } from "@/components/portfolio/ExhibitRoom";
import { MuseumChrome } from "@/components/portfolio/MuseumChrome";
import { Mdx } from "@/components/ui/Mdx";
import type { CatalogProject } from "@/lib/archive";
import { ReportView } from "./view";

/*
 * The exhibit route's client shell.
 *
 * This used to be a full-screen Framer Motion overlay with tabbed panels, a
 * blurred backdrop, and coloured status pills — the pre-museum design language.
 * All of that is gone; the room itself is `ExhibitRoom`, and this only assembles
 * the record and renders the MDX body as wall text.
 */

type Props = {
	project: CatalogProject & { body: { code: string } };
	accession: string;
	views: number;
	next: { slug: string; title: string } | null;
	url?: string;
	repository?: string;
};

export function ProjectWrapper({ project, accession, views, next, url, repository }: Props) {
	/* References are catalog entries, not buttons. Only real ones are listed. */
	const references = [
		url ? { label: "Live system", href: url } : null,
		repository
			? {
					label: "Source repository",
					href: repository.startsWith("http") ? repository : `https://github.com/${repository}`,
				}
			: null,
	].filter((reference): reference is { label: string; href: string } => reference !== null);

	return (
		<>
			<ExhibitRoom
				work={project}
				accession={accession}
				views={views}
				next={next}
				references={references}
			>
				<Mdx code={project.body.code} />
			</ExhibitRoom>
			<MuseumChrome />
			{/* Counts the viewing. Renders nothing; without it the Viewings row on
			    the plaque would display a number that never moved. */}
			<ReportView slug={project.slug} />
		</>
	);
}
