"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
	type CatalogProject,
	type PressCitation,
	catalogYear,
	materials,
	primaryDiscipline,
} from "@/lib/archive";
import { FRAME_HORIZONTAL } from "@/lib/museum-frames";
import { GalleryWall } from "./GalleryWall";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The exhibit room: one work, given a whole wall.
 *
 * Rebuilt 2026-08-18 as a showcase rather than a page. The owner's reference is
 * the right one — the Mona Lisa is a small painting that feels enormous because
 * of how it is presented: alone, centred on a large dark wall, flanked, lit from
 * above, with nothing else in the room competing for it. Presentation is what
 * makes an object read as precious, not size.
 *
 * The work is the largest thing on the screen by a wide margin, the wall is dark
 * and empty so the gilt and the picture are the only lit things in it, and the
 * label stands beneath it like a real wall label.
 *
 * Flanking columns were tried here and removed: with nothing else in the room
 * they framed empty wall and turned a showcase into a stage set. Emptiness is
 * doing the work — the Mona Lisa's wall is bare.
 *
 * The record and the long-form text live far below, so reading about a work is a
 * separate act from standing in front of it.
 *
 * ON THE DARK GROUND: the alternation rule in DESIGN_SYSTEM.md says no two rooms
 * in a row share one. The homepage alternates. The project routes are the vault
 * — archive, examination, and exhibit are deliberately all obsidian, because
 * that is one continuous space rather than three rooms.
 *
 * PLACEHOLDER: wall, columns, plaque, and any unphotographed work are stand-ins.
 * Each placeholder file states what it should become. See
 * docs/museum/ASSET_INVENTORY.md.
 */

const UNPHOTOGRAPHED =
	"/images/placeholders/unphotographed-work-PLACEHOLDER.svg";
const PLAQUE = "/images/placeholders/plaque-PLACEHOLDER.svg";
const SQUARE_ARTWORK = new Set([
	"/images/projects/spam-check-hero.png",
	"/images/projects/dodoro-icon.png",
]);
const CONTAINED_ARTWORK = new Set([
	"/images/projects/spam-check-hero.png",
	"/images/projects/dodoro-icon.png",
	"/images/projects/ada-penyu/mac-overview.webp",
]);

const SCREWS = [
	"left-[1vmin] top-[1vmin]",
	"right-[1vmin] top-[1vmin]",
	"left-[1vmin] bottom-[1vmin]",
	"right-[1vmin] bottom-[1vmin]",
];

type Reference = { label: string; href: string };

type Props = {
	work: CatalogProject;
	accession: string;
	views: number;
	next: { slug: string; title: string } | null;
	references: Reference[];
	press?: readonly PressCitation[];
	children: React.ReactNode;
};

export function ExhibitRoom({
	work,
	accession,
	views,
	next,
	references,
	press = [],
	children,
}: Props) {
	const rootRef = useRef<HTMLElement>(null);
	const tags = materials(work);
	const hasPhotograph = Boolean(work.image);
	const isSquareArtwork = Boolean(work.image && SQUARE_ARTWORK.has(work.image));
	const isContainedArtwork = Boolean(
		work.image && CONTAINED_ARTWORK.has(work.image),
	);

	useGSAP(
		() => {
			const media = gsap.matchMedia();
			media.add("(prefers-reduced-motion: no-preference)", () => {
				// The lights come up on a work that is already hanging. It settles; it
				// does not fly in — you have just travelled here.
				gsap
					.timeline({ defaults: { ease: "power3.out" } })
					.from(
						'[data-museum="exhibit-frame"]',
						{ autoAlpha: 0, scale: 0.965, duration: 1.1 },
						0.1,
					)
					.from(
						'[data-museum="exhibit-lamp"]',
						{ autoAlpha: 0, duration: 1.2 },
						0.35,
					)
					.from(
						'[data-museum="exhibit-label"]',
						{ autoAlpha: 0, y: "2vmin", duration: 0.9 },
						0.5,
					);

				for (const panel of gsap.utils.toArray<HTMLElement>(
					'[data-museum="wall-text"]',
				)) {
					gsap.from(panel, {
						autoAlpha: 0,
						y: 28,
						duration: 0.7,
						ease: "power3.out",
						scrollTrigger: { trigger: panel, start: "top 88%", once: true },
					});
				}
			});
			return () => media.revert();
		},
		{ scope: rootRef, dependencies: [work.slug], revertOnUpdate: true },
	);

	return (
		<main
			ref={rootRef}
			id="main-content"
			tabIndex={-1}
			className="relative isolate bg-archive-obsidian text-archive-paper focus:outline-none"
		>
			<GalleryWall />

			{/* ═════ The showcase ═════ */}
			<section
				aria-label={`${work.title}, on display`}
				className="relative grid min-h-svh place-items-center overflow-hidden px-[6vw] pb-[8vh] pt-[16vh]"
			>
				{/* The lamp above the work, and the wash it throws on the wall. */}
				<div
					data-museum="exhibit-lamp"
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-[62vh] bg-[radial-gradient(38%_74%_at_50%_0%,rgba(255,248,228,0.20)_0%,rgba(255,248,228,0.06)_44%,transparent_76%)]"
				/>

				<div className="relative flex w-full flex-col items-center">
					{/* The work. The largest thing in the room, by a wide margin. */}
					<div
						data-museum="exhibit-frame"
						className="relative w-[64vmin] max-w-[92vw] max-[899px]:w-[88vw]"
						style={{ aspectRatio: FRAME_HORIZONTAL.plateRatio }}
					>
						<span
							aria-hidden="true"
							className="absolute inset-[7%] -z-10 bg-[radial-gradient(closest-side,rgba(0,0,0,0.9),transparent)] blur-[3vmin]"
						/>
						<div
							className={`absolute overflow-hidden ${
								isContainedArtwork ? "bg-archive-obsidian" : "bg-archive-paper"
							}`}
							style={{
								left: FRAME_HORIZONTAL.opening.left,
								top: FRAME_HORIZONTAL.opening.top,
								right: FRAME_HORIZONTAL.opening.right,
								bottom: FRAME_HORIZONTAL.opening.bottom,
							}}
						>
							<Image
								src={work.image || UNPHOTOGRAPHED}
								alt={
									hasPhotograph
										? `${work.title} — documentation photograph`
										: `${work.title} — not yet photographed`
								}
								fill
								sizes="(max-width: 899px) 88vw, 64vmin"
								className={
									isContainedArtwork
										? `bg-archive-obsidian object-contain ${
												isSquareArtwork ? "p-[5%]" : "p-[2%]"
										  }`
										: "object-cover"
								}
								priority
							/>
						</div>
						<Image
							src={FRAME_HORIZONTAL.src}
							alt=""
							aria-hidden="true"
							fill
							sizes="(max-width: 899px) 92vw, 68vmin"
							className="pointer-events-none object-contain"
							priority
						/>
					</div>

					{/* The wall label, centred beneath the work. */}
					<div
						data-museum="exhibit-label"
						className="relative isolate mt-[3vh] w-[52vmin] max-w-[92vw] px-[3vmin] py-[2.6vmin] text-center max-[899px]:w-[88vw]"
					>
						<Image
							src={PLAQUE}
							alt=""
							aria-hidden="true"
							fill
							sizes="52vmin"
							className="-z-10 object-fill"
						/>
						{SCREWS.map((position) => (
							<span
								key={position}
								aria-hidden="true"
								className={`absolute ${position} h-[0.8vmin] w-[0.8vmin] rounded-full bg-[radial-gradient(circle_at_34%_30%,#D6C489_0%,#8A7433_45%,#3B3211_100%)]`}
							/>
						))}

						<p className="m-0 font-catalog text-[0.6rem] uppercase leading-none tracking-[0.24em] text-archive-brass">
							{accession}
						</p>
						<h1 className="mt-[1.6vmin] font-condensed text-[clamp(1.8rem,4.6vmin,3.4rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-archive-paper">
							{work.title}
						</h1>
						<p className="m-0 mt-[1.4vmin] font-catalog text-[0.6rem] uppercase leading-relaxed tracking-[0.16em] text-archive-paper/60">
							{primaryDiscipline(work)} · {catalogYear(work)} ·{" "}
							{work.status ?? "Completed"}
						</p>
					</div>
				</div>
			</section>

			{/* ═════ The record ═════ */}
			<div className="mx-auto w-full max-w-[1280px] px-[6vw] pb-[12vh] md:px-[4vw]">
				<div
					data-museum="wall-text"
					className="grid gap-[6vmin] border-t border-archive-paper/15 pt-[5vh] md:grid-cols-[minmax(0,1fr)_minmax(260px,0.6fr)]"
				>
					<div>
						<h2 className="m-0 font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass">
							Wall text
						</h2>
						<p className="mt-[2.4vh] max-w-[54ch] font-sans text-[clamp(1.05rem,2vmin,1.35rem)] leading-[1.5] text-archive-paper/85">
							{work.teaser || work.description}
						</p>
					</div>

					{/* The catalog record, as a register rather than a card. */}
					<dl className="grid h-max grid-cols-[auto_1fr] gap-x-[2vmin] gap-y-3 border-l border-archive-paper/15 pl-[3vmin] font-catalog text-[0.64rem] uppercase tracking-[0.14em]">
						<dt className="text-archive-paper/40">Accession</dt>
						<dd className="m-0 text-archive-brass">{accession}</dd>
						<dt className="text-archive-paper/40">Year</dt>
						<dd className="m-0 text-archive-paper/85">{catalogYear(work)}</dd>
						<dt className="text-archive-paper/40">Discipline</dt>
						<dd className="m-0 text-archive-paper/85">
							{primaryDiscipline(work)}
						</dd>
						<dt className="text-archive-paper/40">Condition</dt>
						<dd className="m-0 text-archive-paper/85">
							{work.status ?? "Completed"}
						</dd>
						{tags.length > 0 && (
							<>
								<dt className="text-archive-paper/40">Materials</dt>
								<dd className="m-0 text-archive-paper/85">
									{tags.join(" · ")}
								</dd>
							</>
						)}
						<dt className="text-archive-paper/40">Viewings</dt>
						<dd className="m-0 text-archive-paper/85">
							{views.toLocaleString()}
						</dd>
					</dl>
				</div>

				{work.highlights && work.highlights.length > 0 && (
					<ul
						data-museum="wall-text"
						className="m-0 mt-[6vh] grid list-none gap-0 border-t border-archive-paper/15 p-0"
					>
						{work.highlights.map((highlight) => (
							<li
								key={highlight}
								className="border-b border-archive-paper/15 py-[2vmin] font-catalog text-[0.66rem] uppercase tracking-[0.14em] text-archive-paper/70"
							>
								{highlight}
							</li>
						))}
					</ul>
				)}

				<div
					data-museum="wall-text"
					className="exhibit-wall-text mt-[8vh] max-w-[68ch]"
				>
					{children}
				</div>

				{references.length > 0 && (
					<section
						aria-labelledby="exhibit-references-heading"
						data-museum="wall-text"
						className="mt-[8vh] border-t border-archive-paper/15 pt-[4vh]"
					>
						<h2
							id="exhibit-references-heading"
							className="m-0 font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass"
						>
							References
						</h2>
						<ul className="m-0 mt-[2.4vh] flex list-none flex-wrap gap-x-7 gap-y-2 p-0">
							{references.map((reference) => (
								<li key={reference.href}>
									<a
										href={reference.href}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex min-h-11 items-center gap-3 border-b border-archive-brass/60 pb-1 font-catalog text-[0.66rem] uppercase tracking-[0.16em] text-archive-brass no-underline transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass"
									>
										{reference.label}
										<span aria-hidden="true">↗</span>
									</a>
								</li>
							))}
						</ul>
					</section>
				)}

				{press.length > 0 && (
					<section
						aria-labelledby="exhibit-press-heading"
						data-museum="wall-text"
						className="mt-[6vh] border-t border-archive-paper/15 pt-[4vh]"
					>
						<h2
							id="exhibit-press-heading"
							className="m-0 font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass"
						>
							Press
						</h2>
						<ul className="m-0 mt-[2.4vh] grid list-none gap-0 p-0">
							{press.map((item) => (
								<li
									key={item.href}
									className="border-b border-archive-paper/15"
								>
									<a
										href={item.href}
										target="_blank"
										rel="noopener noreferrer"
										className="group flex min-h-11 flex-col gap-1 py-3 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
									>
										<span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
											<span className="shrink-0 font-catalog text-[0.64rem] uppercase tracking-[0.18em] text-archive-brass">
												{item.outlet}
											</span>
											<span className="font-sans text-sm text-archive-paper/85 transition-colors group-hover:text-archive-brass sm:text-base">
												{item.title}
											</span>
										</span>
										<span
											aria-hidden="true"
											className="shrink-0 font-catalog text-[0.66rem] text-archive-paper/55 transition-colors group-hover:text-archive-brass"
										>
											↗
										</span>
									</a>
								</li>
							))}
						</ul>
					</section>
				)}

				{/* ————— Onward ————— */}
				<div
					data-museum="wall-text"
					className="mt-[12vh] flex flex-col gap-[3vmin] border-t border-archive-paper/15 pt-[5vh] sm:flex-row sm:items-end sm:justify-between"
				>
					<Link
						href="/projects"
						className="inline-flex min-h-11 items-center gap-2 font-catalog text-[0.66rem] uppercase tracking-[0.18em] text-archive-paper/55 no-underline transition-colors hover:text-archive-brass"
					>
						<span aria-hidden="true">←</span> The archive
					</Link>

					{next && (
						<Link
							href={`/projects/${next.slug}`}
							className="group max-w-[22ch] text-right no-underline sm:max-w-[30ch]"
						>
							<span className="block font-catalog text-[0.62rem] uppercase tracking-[0.2em] text-archive-paper/45">
								Next in the collection
							</span>
							<span className="mt-[1.4vmin] block font-condensed text-[clamp(1.4rem,3.6vmin,2.6rem)] font-semibold uppercase leading-[0.96] tracking-[-0.025em] text-archive-paper transition-colors group-hover:text-archive-brass">
								{next.title} <span aria-hidden="true">→</span>
							</span>
						</Link>
					)}
				</div>
			</div>
		</main>
	);
}
