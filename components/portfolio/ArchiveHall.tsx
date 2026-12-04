"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { type MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import {
	type CatalogProject,
	buildAccessionMap,
	catalogYear,
	primaryDiscipline,
} from "@/lib/archive";
import { FRAME_HORIZONTAL } from "@/lib/museum-frames";
import {
	DISCIPLINE_FILTERS,
	type DisciplineFilter,
	archiveFilterUrl,
	readArchiveFilters,
} from "@/lib/archive-filters";
import { matchesProjectQuery } from "@/lib/portfolio";
import { ExaminationOverlay } from "./ExaminationOverlay";
import { GalleryWall } from "./GalleryWall";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The archive: the room the homepage doorway opens into.
 *
 * It hangs on the owner's gallery wall — warm bone stone, faint drafting lines,
 * an Ionic column standing at the right edge. You walk out of the doorway's
 * daylight into a lit room rather than a dark one, and every work is a plate on
 * a rail with its catalog number beside it, in the order it was accessioned.
 *
 * Register plates use OPENING_RATIO, the aspect of the real gilt frame's hole,
 * so a plate can fly into the frame when a work is examined without distorting
 * on the way. See lib/museum-frames.ts.
 *
 * Clicking a work does not navigate. It brings you up to the object — see
 * ExaminationOverlay. The row is still a real <a href>, so a modified click and
 * any crawler get the full exhibit page.
 *
 * PLACEHOLDER: works with no photograph fall back to a catalog plate. See
 * docs/museum/ASSET_INVENTORY.md.
 */

const FILTER_TAGS: Record<Exclude<DisciplineFilter, "All">, string[]> = {
	"iOS & macOS": [
		"ios",
		"macos",
		"swift",
		"swiftui",
		"core ml",
		"apple vision",
		"core bluetooth",
		"swiftdata",
		"mapkit",
		"avfoundation",
		"naturallanguage",
	],
	"Computer Vision": [
		"computer vision",
		"ai",
		"ml kit",
		"metric learning",
		"deep learning",
		"roboflow",
	],
	Robotics: ["robotics", "hardware", "embedded", "autonomous navigation"],
	"Embedded Systems": [
		"iot",
		"electronics",
		"esp32",
		"physical computing",
		"embedded systems",
	],
};

function matchesDiscipline(
	tags: string[] | undefined,
	filter: DisciplineFilter,
) {
	if (filter === "All") return true;
	const normalized = (tags ?? []).map((tag) => tag.trim().toLowerCase());
	return normalized.some((tag) => FILTER_TAGS[filter].includes(tag));
}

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

export function ArchiveHall({
	projects,
}: { projects: readonly CatalogProject[] }) {
	const rootRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState("");
	const [discipline, setDiscipline] = useState<DisciplineFilter>("All");
	const [examining, setExamining] = useState<number | null>(null);
	const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
	const returnFocusTo = useRef<HTMLElement | null>(null);

	useEffect(() => {
		const restore = () => {
			const filters = readArchiveFilters(window.location.search);
			setQuery(filters.query);
			setDiscipline(filters.discipline);
			setExamining(null);
		};
		restore();
		window.addEventListener("popstate", restore);
		return () => window.removeEventListener("popstate", restore);
	}, []);

	const updateFilters = (
		nextQuery: string,
		nextDiscipline: DisciplineFilter,
	) => {
		setQuery(nextQuery);
		setDiscipline(nextDiscipline);
		window.history.replaceState(
			window.history.state,
			"",
			archiveFilterUrl(window.location.href, nextQuery, nextDiscipline),
		);
	};

	/* Accession numbers come from the whole collection, so filtering the view
	 * never renumbers a work. */
	const accessions = useMemo(() => buildAccessionMap(projects), [projects]);

	const works = useMemo(
		() =>
			projects
				.filter((project) => matchesProjectQuery(project, query))
				.filter((project) => matchesDiscipline(project.tags, discipline))
				.sort((a, b) => {
					const timeA = a.date ? new Date(a.date).getTime() : 0;
					const timeB = b.date ? new Date(b.date).getTime() : 0;
					return timeB - timeA;
				}),
		[projects, query, discipline],
	);

	/* Each work settles onto the wall as it comes into view. Scrubbing would be
	 * wrong here — you walk a gallery wall, you are not carried along it. */
	useGSAP(
		() => {
			const media = gsap.matchMedia();
			media.add("(prefers-reduced-motion: no-preference)", () => {
				const hung = gsap.utils.toArray<HTMLElement>(
					'[data-museum="work-row"]',
				);
				for (const work of hung) {
					gsap.from(work, {
						autoAlpha: 0,
						y: 34,
						duration: 0.8,
						ease: "power3.out",
						scrollTrigger: { trigger: work, start: "top 92%", once: true },
					});
				}
			});
			return () => media.revert();
		},
		{ dependencies: [works], scope: rootRef, revertOnUpdate: true },
	);

	const examine = (event: MouseEvent<HTMLAnchorElement>, index: number) => {
		/* Modified clicks belong to the browser: new tab, new window. */
		if (
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			event.button !== 0
		)
			return;
		event.preventDefault();

		/* The whole framed work is what travels, so that is what gets measured —
		 * frame plate to frame plate, not picture to picture. */
		const framed = event.currentTarget.querySelector<HTMLElement>(
			'[data-museum="work-frame"]',
		);
		setSourceRect(framed?.getBoundingClientRect() ?? null);
		returnFocusTo.current = event.currentTarget;
		setExamining(index);
	};

	const stepBack = () => {
		setExamining(null);
		setSourceRect(null);
	};

	return (
		<div
			ref={rootRef}
			className="relative isolate min-h-svh bg-archive-obsidian text-archive-paper"
		>
			<GalleryWall />

			<div className="mx-auto w-full max-w-[1280px] px-[6vw] pb-[14vh] pt-[15vh] md:px-[4vw]">
				{/* ————— The room's one loud moment: how much is in here ————— */}
				<header data-museum="archive-part" className="mb-[6vh]">
					<h1 className="sr-only">Project archive</h1>
					<p className="m-0 font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass">
						Accessioned collection
					</p>
					<p
						aria-live="polite"
						className="m-0 mt-[2.4vh] flex items-baseline gap-[2.5vmin] font-condensed uppercase leading-[0.78] tracking-[-0.045em]"
					>
						<span className="text-[clamp(5rem,18vw,14rem)] font-bold">
							{String(works.length).padStart(2, "0")}
						</span>
						<span className="max-w-[9ch] text-[clamp(1.1rem,3.1vmin,2.4rem)] font-semibold leading-[0.94] text-archive-paper/55">
							Works on the rail
						</span>
					</p>
				</header>

				{/* ————— Catalog controls ————— */}
				<div
					data-museum="archive-part"
					className="mb-[5vh] flex flex-col flex-wrap gap-[2.4vmin] border-y border-archive-paper/15 py-[2.6vmin] md:flex-row md:items-center md:justify-between"
				>
					<div
						role="group"
						className="flex flex-wrap items-center gap-x-[2.6vmin] gap-y-3"
						aria-label="Filter by discipline"
					>
						{DISCIPLINE_FILTERS.map((option) => (
							<button
								key={option}
								type="button"
								onClick={() => updateFilters(query, option)}
								aria-pressed={discipline === option}
								className={`min-h-11 border-0 bg-transparent p-0 font-catalog text-[0.68rem] uppercase tracking-[0.16em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass ${
									discipline === option
										? "text-archive-brass"
										: "text-archive-paper/65 hover:text-archive-paper/80"
								}`}
							>
								{option}
							</button>
						))}
					</div>

					<label className="flex min-h-11 items-center gap-[1.6vmin]">
						<span className="font-catalog text-[0.66rem] uppercase tracking-[0.18em] text-archive-drafting">
							Search
						</span>
						<input
							type="search"
							value={query}
							onChange={(event) =>
								updateFilters(event.target.value, discipline)
							}
							placeholder="Title, material, year"
							className="w-full min-w-0 border-0 border-b border-archive-paper/25 bg-transparent py-2 font-catalog text-base tracking-[0.04em] text-archive-paper placeholder:text-archive-paper/60 focus:border-archive-brass focus:outline-none md:w-[22ch]"
						/>
					</label>
					{(query || discipline !== "All") && (
						<button
							type="button"
							onClick={() => updateFilters("", "All")}
							className="min-h-11 shrink-0 font-catalog text-xs uppercase tracking-widest text-archive-brass underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-archive-brass"
						>
							Reset filters
						</button>
					)}
				</div>

				{/*
				 * The hang.
				 *
				 * Not a register and not a card grid: works in real frames, on a
				 * real wall, each with its own plaque screwed beneath it. Alternate
				 * pieces hang lower so the wall reads as a curated hang rather than a
				 * table of contents — a gallery lines up on sight lines, not on a
				 * baseline.
				 */}
				{works.length === 0 ? (
					<div
						data-museum="archive-part"
						className="border-t border-archive-paper/15 py-[12vh] text-center"
					>
						<h2 className="m-0 font-condensed text-[clamp(2rem,7vmin,4.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.035em]">
							Nothing on this rail
						</h2>
						<button
							type="button"
							onClick={() => {
								updateFilters("", "All");
							}}
							className="mt-[3vmin] min-h-11 border-0 border-b border-archive-brass bg-transparent pb-1 font-catalog text-[0.7rem] uppercase tracking-[0.18em] text-archive-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass"
						>
							Show the whole collection
						</button>
					</div>
				) : (
					<ol
						data-museum="archive-part"
						className="relative m-0 grid list-none grid-cols-1 gap-x-[7vmin] gap-y-[9vh] p-0 sm:grid-cols-2 xl:grid-cols-3"
					>
						{works.map((work, index) => {
							const hasPhotograph = Boolean(work.image);
							const isSquareArtwork = Boolean(
								work.image && SQUARE_ARTWORK.has(work.image),
							);
							const isContainedArtwork = Boolean(
								work.image && CONTAINED_ARTWORK.has(work.image),
							);
							return (
								<li
									key={work.slug}
									data-museum="work-row"
									className="m-0 sm:[&:nth-child(even)]:mt-[7vh] xl:[&:nth-child(even)]:mt-0 xl:[&:nth-child(3n+2)]:mt-[7vh]"
								>
									<Link
										href={`/projects/${work.slug}`}
										onClick={(event) => examine(event, index)}
										aria-label={`Examine ${work.title}`}
										className="group block no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[1.4vmin] focus-visible:outline-archive-brass"
									>
										{/* ——— The work, in its frame ——— */}
										<div
											data-museum="work-frame"
											className="relative w-full transition-transform duration-500 group-hover:-translate-y-[0.8vmin]"
											style={{ aspectRatio: FRAME_HORIZONTAL.plateRatio }}
										>
											{/* The shadow the work casts on the wall behind it. A frame
											    with no shadow floats; a frame with one is hung. It
											    deepens on hover, as though the piece leans out. */}
											<span
												aria-hidden="true"
												className="absolute inset-[6%] -z-10 bg-[radial-gradient(closest-side,rgba(4,8,13,0.85),transparent)] blur-[2vmin] transition-all duration-500 group-hover:inset-[3%] group-hover:blur-[2.6vmin]"
											/>
											{/* The picture, sitting in the frame's opening. The whole
											    framed unit is what flies into the examination — frame and
											    picture together — so these insets only have to hold the
											    picture in its hole. */}
											<span
												data-museum="work-plate"
												className={`absolute block overflow-hidden shadow-[0_1vmin_3vmin_rgba(17,24,32,0.28)] ${
													isContainedArtwork
														? "bg-archive-obsidian"
														: "bg-archive-paper/[0.06]"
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
													alt={`${work.title} — documentation photograph`}
													fill
													sizes="(max-width: 640px) 86vw, (max-width: 1280px) 42vw, 28vw"
													className={`transition duration-700 ${
														hasPhotograph
															? isContainedArtwork
																? `bg-archive-obsidian object-contain ${
																		isSquareArtwork ? "p-[5%]" : "p-[2%]"
																  } saturate-[0.78] group-hover:saturate-100`
																: "object-cover saturate-[0.78] group-hover:saturate-100"
															: "object-cover opacity-95 group-hover:opacity-100"
													}`}
												/>
											</span>

											{/* The gilt plate, over the picture — its centre is open. */}
											<Image
												src={FRAME_HORIZONTAL.src}
												alt=""
												aria-hidden="true"
												fill
												sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 31vw"
												className="pointer-events-none object-contain"
											/>
										</div>

										{/* ——— Its plaque, on the wall beneath ——— */}
										<div className="relative isolate mx-auto -mt-[1vmin] w-[74%] px-[2vmin] py-[1.6vmin] text-center">
											{/* PLACEHOLDER brass plate — see ASSET_INVENTORY. */}
											<Image
												src={PLAQUE}
												alt=""
												aria-hidden="true"
												fill
												sizes="(max-width: 640px) 66vw, 24vw"
												className="-z-10 object-fill"
											/>
											<span className="block font-catalog text-[0.58rem] uppercase leading-none tracking-[0.2em] text-archive-brass">
												{accessions.get(work.slug)}
											</span>
											<span className="mt-[1.2vmin] block font-condensed text-[clamp(0.95rem,1.9vmin,1.35rem)] font-semibold uppercase leading-[1.02] tracking-[-0.01em] text-archive-paper transition-colors group-hover:text-archive-brass">
												{work.title}
											</span>
											<span className="mt-[0.9vmin] block font-catalog text-[0.56rem] uppercase leading-none tracking-[0.16em] text-archive-paper/55">
												{primaryDiscipline(work)} · {catalogYear(work)}
											</span>
										</div>
									</Link>
								</li>
							);
						})}
					</ol>
				)}
			</div>

			<ExaminationOverlay
				works={works}
				index={examining}
				accessions={accessions}
				sourceRect={sourceRect}
				returnFocusTo={returnFocusTo.current}
				onClose={stepBack}
				onNavigate={(next) => {
					setSourceRect(null);
					setExamining(next);
				}}
			/>
		</div>
	);
}
