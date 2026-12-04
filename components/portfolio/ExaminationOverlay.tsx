"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
	type CatalogProject,
	buildProjectReferences,
	catalogYear,
	materials,
	primaryDiscipline,
} from "@/lib/archive";
import { FRAME_HORIZONTAL, OPENING_RATIO } from "@/lib/museum-frames";

gsap.registerPlugin(useGSAP);

/*
 * Examining a work.
 *
 * In a gallery you do not open a project — you step up to an object. The room
 * darkens around you, the work comes up under its own light, and the catalog
 * label beside it tells you what you are looking at: accession number, year,
 * discipline, materials, condition.
 *
 * The motion is a FLIP: the plate you clicked in the register is measured, and
 * the artwork here starts life exactly on top of it before travelling to the
 * frame. It is the same object throughout, which is the whole point — you did
 * not open a modal, you walked up to the thing you were already looking at.
 *
 * Both the register plate and this artwork use OPENING_RATIO — the aspect of the
 * real frame's hole — so the travel is a uniform scale with no distortion and no
 * change of crop mid-flight.
 *
 * The frame is the owner's gilt plate with a transparent centre, so the artwork
 * sits *behind* it, positioned into the opening by the measured insets in
 * lib/museum-frames.ts. The wall behind is the gallery background, dimmed: a
 * museum drops the room light to put a single object under its own.
 *
 * PLACEHOLDER: the label plate is a rough procedural brass plaque, and works
 * with no photograph fall back to a catalog plate. See
 * docs/museum/ASSET_INVENTORY.md.
 */

const UNPHOTOGRAPHED =
	"/images/placeholders/unphotographed-work-PLACEHOLDER.svg";
const SQUARE_ARTWORK = new Set([
	"/images/projects/spam-check-hero.png",
	"/images/projects/dodoro-icon.png",
]);
const CONTAINED_ARTWORK = new Set([
	"/images/projects/spam-check-hero.png",
	"/images/projects/dodoro-icon.png",
	"/images/projects/ada-penyu/mac-overview.webp",
]);

const CONTROL =
	"pointer-events-auto grid h-11 w-11 place-items-center rounded-none border border-archive-paper/25 " +
	"font-catalog text-[0.7rem] uppercase tracking-[0.12em] text-archive-paper/70 transition-colors " +
	"hover:border-archive-brass hover:text-archive-brass focus-visible:outline focus-visible:outline-2 " +
	"focus-visible:outline-offset-2 focus-visible:outline-archive-brass";

type Props = {
	works: readonly CatalogProject[];
	index: number | null;
	accessions: Map<string, string>;
	sourceRect: DOMRect | null;
	returnFocusTo: HTMLElement | null;
	onClose: () => void;
	onNavigate: (nextIndex: number) => void;
};

export function ExaminationOverlay({
	works,
	index,
	accessions,
	sourceRect,
	returnFocusTo,
	onClose,
	onNavigate,
}: Props) {
	const rootRef = useRef<HTMLDivElement>(null);
	const backdropRef = useRef<HTMLDivElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const mounted = useRef(false);
	// Distinguishes stepping up to a work from walking on to the next one.
	const alreadyOpen = useRef(false);

	const open = index !== null;
	const work = open ? works[index] : null;

	useEffect(() => {
		mounted.current = true;
	}, []);

	/* The archive must not scroll underneath an object being examined. */
	useEffect(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		const previousRootOverflow = document.documentElement.style.overflow;
		const previousPadding = document.body.style.paddingRight;
		const scrollbar = window.innerWidth - document.documentElement.clientWidth;
		if (scrollbar > 0)
			document.body.style.paddingRight = `${
				parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar
			}px`;
		document.body.style.overflow = "hidden";
		document.documentElement.style.overflow = "hidden";
		const background = Array.from(document.body.children).filter(
			(element): element is HTMLElement =>
				element instanceof HTMLElement && element !== rootRef.current,
		);
		const inert = background.map((element) => element.inert);
		background.forEach((element) => {
			element.inert = true;
		});
		closeRef.current?.focus({ preventScroll: true });
		return () => {
			background.forEach((element, index) => {
				element.inert = inert[index];
			});
			document.body.style.overflow = previous;
			document.body.style.paddingRight = previousPadding;
			document.documentElement.style.overflow = previousRootOverflow;
			if (returnFocusTo?.isConnected)
				returnFocusTo.focus({ preventScroll: true });
		};
	}, [open, returnFocusTo]);

	/*
	 * Keyboard: escape leaves, arrows walk the collection, and tab is trapped so
	 * focus cannot wander into the register behind the overlay.
	 */
	const handleKey = useCallback(
		(event: KeyboardEvent) => {
			if (index === null) return;
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}
			if (event.key === "ArrowRight") {
				event.preventDefault();
				onNavigate((index + 1) % works.length);
				return;
			}
			if (event.key === "ArrowLeft") {
				event.preventDefault();
				onNavigate((index - 1 + works.length) % works.length);
				return;
			}
			if (event.key !== "Tab" || !rootRef.current) return;

			const focusable = rootRef.current.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
			);
			if (focusable.length === 0) return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (!rootRef.current.contains(document.activeElement)) {
				event.preventDefault();
				first.focus();
			} else if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		},
		[index, onClose, onNavigate, works.length],
	);

	useEffect(() => {
		if (!open) return;
		document.addEventListener("keydown", handleKey);
		return () => document.removeEventListener("keydown", handleKey);
	}, [open, handleKey]);

	/*
	 * Stepping up to the work.
	 *
	 * The whole framed object travels — gilt plate and picture together, as one
	 * thing. An earlier cut flew the bare picture and assembled the frame around
	 * it on arrival, which was right when the wall showed unframed thumbnails and
	 * wrong the moment the wall started hanging real frames: the work you clicked
	 * was already in a frame, so a frame that materialises afterwards reads as a
	 * seam. Same object, start to finish.
	 */
	useGSAP(
		() => {
			if (!open || !frameRef.current) {
				alreadyOpen.current = false;
				return;
			}

			const media = gsap.matchMedia();
			media.add(
				{
					reduced: "(prefers-reduced-motion: reduce)",
					motion: "(prefers-reduced-motion: no-preference)",
				},
				(context) => {
					if (!frameRef.current) return;
					const reduced = context.conditions?.reduced;

					/*
					 * Walking to the next work is not the same move as stepping up to the
					 * first one. The frame is already hanging in front of you, so re-running
					 * the arrival made it fade out and back and the label jump — the whole
					 * room flinched every time you pressed an arrow.
					 *
					 * On a walk, the frame does not move at all. Only what is inside it and
					 * what is written beside it change.
					 */
					const walking = alreadyOpen.current;
					alreadyOpen.current = true;

					gsap.set(rootRef.current, { autoAlpha: 1 });
					if (!walking) closeRef.current?.focus({ preventScroll: true });

					if (reduced) {
						gsap.set(backdropRef.current, { autoAlpha: 1 });
						gsap.set('[data-museum="frame-part"], [data-museum="label-line"]', {
							autoAlpha: 1,
							clearProps: "transform",
						});
						return;
					}

					if (walking) {
						gsap
							.timeline({ defaults: { ease: "power2.out" } })
							.fromTo(
								'[data-museum="artwork"]',
								{ autoAlpha: 0 },
								{ autoAlpha: 1, duration: 0.4 },
								0,
							)
							.fromTo(
								'[data-museum="label-line"]',
								{ autoAlpha: 0 },
								{ autoAlpha: 1, duration: 0.38, stagger: 0.035 },
								0.06,
							);
						return;
					}

					const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

					timeline.fromTo(
						backdropRef.current,
						{ autoAlpha: 0 },
						{ autoAlpha: 1, duration: 0.45 },
						0,
					);

					/*
					 * Manual FLIP rather than the Flip plugin: source and destination are
					 * the same frame plate at the same aspect ratio, so the inverse
					 * transform is one uniform scale and two offsets. Deterministic, and it
					 * never re-crops mid-flight.
					 */
					if (sourceRect) {
						const target = frameRef.current.getBoundingClientRect();
						const scale =
							target.width === 0 ? 1 : sourceRect.width / target.width;
						const dx =
							sourceRect.left +
							sourceRect.width / 2 -
							(target.left + target.width / 2);
						const dy =
							sourceRect.top +
							sourceRect.height / 2 -
							(target.top + target.height / 2);

						timeline.fromTo(
							frameRef.current,
							{ x: dx, y: dy, scale, autoAlpha: 1 },
							{ x: 0, y: 0, scale: 1, duration: 0.8, ease: "power3.inOut" },
							0,
						);
					} else {
						timeline.fromTo(
							frameRef.current,
							{ autoAlpha: 0, scale: 0.94 },
							{ autoAlpha: 1, scale: 1, duration: 0.6 },
							0,
						);
					}

					timeline
						.fromTo(
							'[data-museum="frame-part"]',
							{ autoAlpha: 0 },
							{ autoAlpha: 1, duration: 0.5, stagger: 0.04 },
							0.42,
						)
						.fromTo(
							'[data-museum="label-line"]',
							{ autoAlpha: 0, y: 14 },
							{ autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05 },
							0.55,
						);
				},
			);
			return () => media.revert();
		},
		{ dependencies: [open, work?.slug], scope: rootRef, revertOnUpdate: true },
	);

	if (!mounted.current || !open || !work) return null;

	const accession = accessions.get(work.slug) ?? "GF·——·——";
	const tags = materials(work);
	const references = buildProjectReferences(work).slice(0, 3);
	const hasPhotograph = Boolean(work.image);
	const isSquareArtwork = Boolean(work.image && SQUARE_ARTWORK.has(work.image));
	const isContainedArtwork = Boolean(
		work.image && CONTAINED_ARTWORK.has(work.image),
	);

	return createPortal(
		<div
			ref={rootRef}
			className="invisible fixed inset-0 z-[300] opacity-0"
			role="dialog"
			aria-modal="true"
			aria-labelledby="examination-title"
		>
			{/* The room goes down so the object can come up. */}
			{/* The room goes down. Flat obsidian, no plate and no gradient — the
			    wall is one surface everywhere in the building. */}
			<div
				ref={backdropRef}
				onClick={onClose}
				aria-hidden="true"
				className="absolute inset-0 bg-archive-obsidian"
			/>

			<div
				onClick={(event) => {
					if (event.target === event.currentTarget) onClose();
				}}
				className="relative grid h-full w-full items-start justify-items-center overflow-y-auto overscroll-contain px-[5vw] pb-28 pt-24 md:items-center md:pb-28 md:pt-24"
			>
				<div className="pointer-events-auto grid w-full max-w-[1180px] items-center gap-[6vmin] md:grid-cols-[minmax(0,1.45fr)_minmax(280px,1fr)]">
					{/* ————— The work, hung and lit ————— */}
					<div
						ref={frameRef}
						data-museum="framed-work"
						className="relative w-full"
						style={{ aspectRatio: FRAME_HORIZONTAL.plateRatio }}
					>
						{/* Gallery light washing the wall behind the frame. */}
						<div
							data-museum="frame-part"
							aria-hidden="true"
							className="absolute -inset-[10%] -z-10 bg-[radial-gradient(56%_48%_at_50%_38%,rgba(232,225,210,0.26)_0%,transparent_72%)]"
						/>

						{/*
						 * The picture sits in the frame's hole, not inside a border. The
						 * insets are measured off the plate's alpha channel — the opening
						 * is off-centre, so they are not symmetric and must not be
						 * "tidied up".
						 */}
						<div
							data-museum="artwork"
							className={`absolute overflow-hidden shadow-[0_2vmin_6vmin_rgba(0,0,0,0.55)] ${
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
								sizes="(max-width: 768px) 60vw, 40vw"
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

						{/* The gilt plate, over the picture — its centre is transparent. */}
						<Image
							src={FRAME_HORIZONTAL.src}
							alt=""
							aria-hidden="true"
							fill
							sizes="(max-width: 768px) 90vw, 62vw"
							className="pointer-events-none object-contain"
							priority
						/>
					</div>

					{/* ————— The catalog label, engraved on the wall plaque ————— */}
					{/*
					 * `isolate` is load-bearing. The plaque sits at `-z-10` so the label
					 * paints on top of it, and without a stacking context here that
					 * negative index escapes to the dialog and puts the plate behind the
					 * backdrop, where it is invisible.
					 */}
					<div className="relative isolate px-[3.4vmin] py-[3.6vmin]">
						{/*
						 * PLACEHOLDER brass plate. Stretched to whatever height the label
						 * needs, which is why the SVG carries no round detail — see
						 * public/images/placeholders/plaque-PLACEHOLDER.svg.
						 */}
						<Image
							data-museum="frame-part"
							src="/images/placeholders/plaque-PLACEHOLDER.svg"
							alt=""
							aria-hidden="true"
							fill
							sizes="(max-width: 768px) 90vw, 32vw"
							className="-z-10 object-fill"
						/>
						{/* Four screws, drawn here rather than in the SVG so stretching
						    the plate never turns them into ovals. */}
						{[
							"left-[1.1vmin] top-[1.1vmin]",
							"right-[1.1vmin] top-[1.1vmin]",
							"left-[1.1vmin] bottom-[1.1vmin]",
							"right-[1.1vmin] bottom-[1.1vmin]",
						].map((position) => (
							<span
								key={position}
								data-museum="frame-part"
								aria-hidden="true"
								className={`absolute ${position} h-[0.9vmin] w-[0.9vmin] rounded-full bg-[radial-gradient(circle_at_34%_30%,#D6C489_0%,#8A7433_45%,#3B3211_100%)]`}
							/>
						))}

						<p
							data-museum="label-line"
							className="font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass"
						>
							{accession}
						</p>

						<h2
							data-museum="label-line"
							id="examination-title"
							className="mt-[2.4vmin] font-condensed text-[clamp(2.1rem,5.4vmin,4rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-archive-paper"
						>
							{work.title}
						</h2>

						<dl
							data-museum="label-line"
							className="mt-[2.6vmin] grid grid-cols-[auto_1fr] gap-x-[2vmin] gap-y-2 font-catalog text-[0.66rem] uppercase tracking-[0.14em]"
						>
							<dt className="text-archive-drafting">Year</dt>
							<dd className="m-0 text-archive-paper/85">{catalogYear(work)}</dd>
							<dt className="text-archive-drafting">Discipline</dt>
							<dd className="m-0 text-archive-paper/85">
								{primaryDiscipline(work)}
							</dd>
							<dt className="text-archive-drafting">Condition</dt>
							<dd className="m-0 text-archive-paper/85">
								{work.status ?? "Completed"}
							</dd>
							{tags.length > 0 && (
								<>
									<dt className="text-archive-drafting">Materials</dt>
									<dd className="m-0 text-archive-paper/85">
										{tags.join(" · ")}
									</dd>
								</>
							)}
						</dl>

						<p
							data-museum="label-line"
							className="mt-[2.8vmin] max-w-[46ch] font-sans text-[clamp(0.95rem,1.55vmin,1.08rem)] leading-[1.6] text-archive-paper/70"
						>
							{work.teaser || work.description}
						</p>

						{work.highlights && work.highlights.length > 0 && (
							<ul
								data-museum="label-line"
								className="mt-[2.4vmin] grid list-none gap-2 p-0 font-catalog text-[0.66rem] uppercase tracking-[0.14em] text-archive-paper/60"
							>
								{work.highlights.map((highlight) => (
									<li
										key={highlight}
										className="border-t border-archive-paper/20 pt-2"
									>
										{highlight}
									</li>
								))}
							</ul>
						)}

						<div
							data-museum="label-line"
							className="mt-[3.4vmin] flex flex-wrap items-center gap-x-6 gap-y-2"
						>
							<Link
								href={`/projects/${work.slug}`}
								className="inline-flex min-h-11 items-center gap-3 border-b border-archive-brass pb-1 font-catalog text-[0.7rem] uppercase tracking-[0.18em] text-archive-brass no-underline transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass"
							>
								Open the full exhibit
								<span aria-hidden="true">→</span>
							</Link>
							{references.map((reference) => (
								<a
									key={reference.href}
									href={reference.href}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex min-h-11 items-center gap-1.5 border-b border-archive-paper/25 pb-1 font-catalog text-[0.64rem] uppercase tracking-[0.16em] text-archive-paper/70 no-underline transition-colors hover:border-archive-brass hover:text-archive-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass"
								>
									{reference.label}
									<span aria-hidden="true">↗</span>
								</a>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* ————— Room controls ————— */}
			<div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 bg-archive-obsidian py-5 sm:py-7">
				<button
					type="button"
					onClick={() => onNavigate((index - 1 + works.length) % works.length)}
					className={CONTROL}
					aria-label="Previous work"
				>
					<span aria-hidden="true">←</span>
				</button>
				<p
					aria-live="polite"
					className="pointer-events-none m-0 min-w-[7ch] text-center font-catalog text-[0.66rem] uppercase tracking-[0.16em] text-archive-paper/55"
				>
					{String(index + 1).padStart(2, "0")} /{" "}
					{String(works.length).padStart(2, "0")}
				</p>
				<button
					type="button"
					onClick={() => onNavigate((index + 1) % works.length)}
					className={CONTROL}
					aria-label="Next work"
				>
					<span aria-hidden="true">→</span>
				</button>
			</div>

			<button
				ref={closeRef}
				type="button"
				onClick={onClose}
				className={`${CONTROL} absolute top-5 right-5 sm:top-7 sm:right-7`}
				aria-label="Step back from this work"
			>
				<span aria-hidden="true">✕</span>
			</button>
		</div>,
		document.body,
	);
}
