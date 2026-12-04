"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FRAME_HORIZONTAL } from "@/lib/museum-frames";
import type { FeaturedExperiment } from "@/lib/portfolio-content";
import { cycleIndex } from "@/lib/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * Chapter 02 — the hall. Rebuilt 2026-08-18 around the owner's idea.
 *
 * THE MOVE: THE ROOM SLIDES, NOT THE PICTURES
 *
 * Every previous version animated each work to a new position, which is a
 * carousel — objects rearranging themselves on a stage. The owner's correction
 * was that the *room* should move: "ruangannya geser ke kiri, bukan paintingnya
 * yang geser, pillarnya biarkan tetap."
 *
 * So the works are now hung at fixed positions on one wall and never move
 * relative to each other. Going from 01 to 02 slides the entire room — wall,
 * hang, floor — one bay to the left. What stays absolutely still is the portico:
 * the two columns and the entablature you are standing behind.
 *
 * That difference is the whole depth effect. Parallax is not a layer moving
 * slowly; it is two things at different distances moving by different amounts.
 * A fixed foreground against a travelling room reads as *you walking along a
 * wall*, which is what a gallery actually feels like.
 *
 * The works are all the same size, because they are on one flat wall and a wall
 * does not make one picture bigger. Focus comes from the centre bay, the lamp on
 * it, and everything else being dimmer.
 *
 * PLACEHOLDER: wall, floor, cornice and columns are procedural SVG stand-ins,
 * and each file states what it should become. See docs/museum/ASSET_INVENTORY.md.
 */

/*
 * One bay of wall, in vmin.
 *
 * Sized so you are standing CLOSE — the centre work fills most of the view and
 * its neighbours are cropped by the viewport edges. A visitor at arm's length
 * from a painting cannot see the whole wall, and that crop is what says "close"
 * far more than any amount of scale animation would.
 */
const BAY = 72;
const WORK = 56;
const SQUARE_ARTWORK = new Set([
	"/images/projects/spam-check-hero.png",
	"/images/projects/dodoro-icon.png",
]);

type Props = {
	exhibits: readonly FeaturedExperiment[];
};

export function ExhibitColonnade({ exhibits }: Props) {
	const rootRef = useRef<HTMLElement>(null);
	const roomRef = useRef<HTMLOListElement>(null);
	const flashRef = useRef<HTMLDivElement>(null);
	const [active, setActive] = useState(0);
	const [mounted, setMounted] = useState(false);
	const dragStart = useRef<{ x: number; y: number } | null>(null);
	const dragged = useRef(false);
	const leaving = useRef(false);
	const router = useRouter();
	const count = exhibits.length;

	useEffect(() => {
		setMounted(true);
	}, []);

	/* The exhibit is prefetched so the zoom does not stall on a route load. */
	useEffect(() => {
		router.prefetch(exhibits[active].href);
	}, [router, exhibits, active]);

	/*
	 * Walking up to the work rather than cutting to its page.
	 *
	 * You are already standing close to a large painting; opening it should carry
	 * that motion forward, not replace it with a new screen. The framed work
	 * scales past the viewer while the room darkens around it, and the exhibit
	 * page — which fades its own frame up from `scale: 0.965` — picks the motion
	 * up on the other side.
	 */
	const { contextSafe } = useGSAP({ scope: rootRef });
	const stepInto = contextSafe((event: MouseEvent<HTMLAnchorElement>, href: string) => {
		// Modified clicks belong to the browser: new tab, new window.
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		event.preventDefault();
		if (leaving.current) return;
		leaving.current = true;

		const frame = rootRef.current?.querySelector<HTMLElement>(
			`[data-museum="bay"][data-index="${active}"] [data-museum="work-frame"]`,
		);
		if (!frame) {
			router.push(href);
			return;
		}

		gsap
			.timeline({ onComplete: () => router.push(href) })
			.to(frame, { scale: 2.6, duration: 0.9, ease: "power2.in" }, 0)
			.to('[data-museum="bay-label"], [data-museum="portico"]', { autoAlpha: 0, duration: 0.5, ease: "power2.in" }, 0)
			.to(flashRef.current, { autoAlpha: 1, duration: 0.5, ease: "power2.in" }, 0.4);
	});

	const go = useCallback(
		(direction: number) => setActive((current) => cycleIndex(current, direction, count)),
		[count],
	);

	// CSS bays resize with vmin; their translated parent must do the same even
	// when the visitor has not selected another work. Native touch stays native.
	useEffect(() => {
		let frame = 0;
		const align = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				gsap.killTweensOf(roomRef.current, "x");
				gsap.set(roomRef.current, { x: -active * BAY * Math.min(window.innerWidth, window.innerHeight) / 100 });
			});
		};
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		window.addEventListener("resize", align);
		preference.addEventListener("change", align);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("resize", align);
			preference.removeEventListener("change", align);
		};
	}, [active]);

	/* Slide the room. One tween on one element — the hang inside it is static. */
	useGSAP(
		() => {
			const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			const vmin = Math.min(window.innerWidth, window.innerHeight) / 100;

			/*
			 * The room moves at the speed of the click.
			 *
			 * This was 1.1s on `power3.inOut`, which spends most of its time easing
			 * in and out and made every press feel like waiting for a lift. Locking
			 * scroll until it finished would have made the hall feel *more* sluggish,
			 * not less — the fix for a slow control is a fast control.
			 *
			 * `power2.out` starts at full speed and settles, so the wall is already
			 * moving on the frame you pressed, and pressing again mid-move is picked
			 * up by `overwrite` instead of being queued behind it.
			 */
			gsap.to(roomRef.current, {
				x: -active * BAY * vmin,
				duration: reduced ? 0 : 0.52,
				ease: "power2.out",
				overwrite: "auto",
			});

			for (const bay of gsap.utils.toArray<HTMLElement>('[data-museum="bay"]')) {
				const lit = Number(bay.dataset.index) === active;

				/* The lamp is on the bay you are standing in front of. Everything else
				 * stays in the room, unlit — see docs/museum/DECISIONS.md. */
				gsap.to(bay, {
					filter: lit ? "brightness(1.05) saturate(1.05)" : "brightness(0.5) saturate(0.35)",
					duration: reduced ? 0 : 0.45,
					ease: "power2.out",
					overwrite: "auto",
				});
				gsap.to(bay.querySelectorAll('[data-museum="bay-light"]'), {
					autoAlpha: lit ? 1 : 0,
					duration: reduced ? 0 : 0.45,
					ease: "power2.out",
					overwrite: "auto",
				});
				gsap.to(bay.querySelector('[data-museum="bay-label"]'), {
					autoAlpha: lit ? 1 : 0.4,
					duration: reduced ? 0 : 0.45,
					ease: "power2.out",
					overwrite: "auto",
				});
			}
		},
		{ scope: rootRef, dependencies: [active] },
	);

	/* Walking into the chapter. The portico is nearest the camera and moves most;
	 * the room behind it barely moves. */
	useGSAP(
		() => {
			/*
			 * `gsap.matchMedia().add({ reducedMotion: "(prefers-reduced-motion:
			 * reduce)" }, ...)` looks like a guard and is a trap: with a single
			 * condition that does NOT match, GSAP never runs the callback at all. So
			 * on every machine WITHOUT reduced motion — i.e. almost all of them —
			 * this entire block silently did nothing, and the parallax it contains
			 * had never once run.
			 *
			 * Query for the state you actually want to animate in.
			 */
			const media = gsap.matchMedia();
			media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {

				const scrub = {
					trigger: rootRef.current,
					start: "top bottom",
					end: "bottom top",
					scrub: true,
				} as const;

				gsap.fromTo('[data-museum="room"]', { yPercent: -2 }, { yPercent: 2, ease: "none", scrollTrigger: scrub });

				/*
				 * ENTERING THE HALL — you walk through the columns.
				 *
				 * The handoff out of the entrance used to be a plain scroll from one
				 * section to the next, which is the one moment in the building where
				 * nothing happened. It is now the same move as Chapter 01: a camera
				 * pushing forward through an opening.
				 *
				 * Only the portico travels. It starts small and distant, grows past
				 * the viewer as the section arrives, and by the time the hall fills
				 * the screen you are standing inside the colonnade rather than looking
				 * at a picture of one. The room behind it barely moves, and that
				 * difference is the parallax.
				 *
				 * Note it scales the PORTICO, never the section. Scaling a whole
				 * section shrinks its type and its background plates together and
				 * reads as the page zooming — that was tried and reverted; see
				 * docs/museum/DECISIONS.md.
				 */
				/* Once built, the portico drifts as the nearest layer — this is the
				 * parallax against the travelling room, not an entrance. */
				gsap.fromTo(
					'[data-museum="portico"]',
					{ yPercent: -3 },
					{ yPercent: 3, ease: "none", scrollTrigger: scrub },
				);

				/*
				 * THE HALL BUILDS ITSELF.
				 *
				 * Arriving at a room that is simply already there is the same event as
				 * scrolling to a section. So the architecture assembles in the order a
				 * real one is built, and the order carries its own logic: you cannot
				 * put a lintel on nothing.
				 *
				 *   1. the columns rise out of the floor, revealed bottom-to-top;
				 *   2. the entablature drops onto them once they are standing;
				 *   3. the ceiling closes over it;
				 *   4. the picture rail is fixed to the wall;
				 *   5. the works are hung last.
				 *
				 * The columns are revealed with `clipPath` rather than moved, because a
				 * column that slides up from below is a column falling from the sky —
				 * revealing it from its base upward reads as one being raised.
				 */
				const raising = gsap.timeline({
					defaults: { ease: "power3.out" },
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top 78%",
						/*
						 * The hall rebuilds every time you walk into it, from either
						 * direction — it is not a one-time reveal. `once: true` meant the
						 * columns were raised on the first visit and simply stood there
						 * ever after, so coming back to the room was a different, duller
						 * event than arriving at it the first time.
						 *
						 * enter / leave / enterBack / leaveBack.
						 */
						toggleActions: "restart none restart reset",
					},
				});

				raising
					.from('[data-museum="column"]', {
						clipPath: "inset(100% 0% 0% 0%)",
						duration: 1.1,
						stagger: 0.12,
					}, 0)
					.from('[data-museum="entablature"]', {
						yPercent: -120,
						autoAlpha: 0,
						duration: 0.75,
						ease: "power2.out",
					}, 0.85)
					.from('[data-museum="ceiling"]', {
						yPercent: -100,
						duration: 0.5,
					}, 1.05)
					.from('[data-museum="rail"]', {
						scaleX: 0,
						transformOrigin: "50% 50%",
						duration: 0.7,
					}, 1.2)
					.from('[data-museum="hang"]', {
						autoAlpha: 0,
						y: "4vmin",
						duration: 0.9,
					}, 1.35);

				gsap.from('[data-museum="colonnade-title"]', {
					autoAlpha: 0,
					y: "2.5vmin",
					duration: 0.8,
					ease: "power3.out",
					scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
				});
			});

			return () => media.revert();
		},
		{ scope: rootRef },
	);

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
			if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
				event.preventDefault();
				go(event.key === "ArrowRight" ? 1 : -1);
			}
		};
		const node = rootRef.current;
		node?.addEventListener("keydown", onKey as EventListener);
		return () => node?.removeEventListener("keydown", onKey as EventListener);
	}, [go]);

	return (
		<section
			ref={rootRef}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: the hall is an
			// arrow-key controlled region, so it has to be focusable.
			tabIndex={0}
			aria-roledescription="carousel"
			aria-labelledby="colonnade-title"
			data-chapter="hall"
			className="relative isolate min-h-svh overflow-hidden bg-archive-obsidian text-archive-paper outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-archive-brass"
			onPointerDown={(event) => {
				if (!event.isPrimary || event.button !== 0) return;
				dragged.current = false;
				dragStart.current = { x: event.clientX, y: event.clientY };
			}}
			onPointerUp={(event) => {
				if (dragStart.current === null) return;
				const delta = event.clientX - dragStart.current.x;
				const vertical = event.clientY - dragStart.current.y;
				if (Math.abs(delta) > 60 && Math.abs(delta) > Math.abs(vertical) * 1.5) {
					dragged.current = true;
					go(delta < 0 ? 1 : -1);
				}
				dragStart.current = null;
			}}
			onPointerCancel={() => { dragStart.current = null; }}
			onClickCapture={(event) => {
				if (!dragged.current) return;
				event.preventDefault();
				event.stopPropagation();
				dragged.current = false;
			}}
		>
			{/* ═════ The room — everything in here travels together ═════ */}
			<div data-museum="room" className="absolute inset-0 will-change-transform">
				{/*
				  * The wall. Flat obsidian — this room is the dark one.
				  *
				  * The building alternates deliberately: the entrance resolves onto
				  * obsidian, this hall is dark so the gilt frames are the only warm
				  * thing in it, the curator's room returns to bone, and the door hall
				  * is light because the light beyond the opening is its whole point.
				  *
				  * The tiled marble floor stays gone. It did carry depth, but a
				  * receding tile grid is the most literal possible way to draw
				  * perspective and it fought everything else in the room for attention.
				  * The depth comes from the portico standing still while the room
				  * travels, which is a stronger cue and costs nothing visually.
				  */}
				<div aria-hidden="true" className="absolute inset-0 -z-40 bg-archive-obsidian" />

				{/* The picture rail the works hang from. */}
				<div
					data-museum="rail"
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-[28vh] -z-10 h-[0.3vmin] bg-[linear-gradient(180deg,rgba(232,225,210,0.34)_0%,rgba(232,225,210,0.10)_100%)]"
				/>

				{/*
				  * The hang. Fixed positions on the wall — these never move relative to
				  * one another. This list is the only thing that travels.
				  */}
				<ol
					ref={roomRef}
					data-museum="hang"
					className="absolute left-1/2 top-[31vh] m-0 flex list-none items-start p-0 will-change-transform"
				>
					{exhibits.map((exhibit, index) => {
						const isSquareArtwork = SQUARE_ARTWORK.has(exhibit.image);
						const usesDarkGround =
							isSquareArtwork || exhibit.image.endsWith("/mac-overview.webp");
						return (
						<li
							key={exhibit.href + exhibit.title}
							data-museum="bay"
							data-index={index}
							className="relative flex shrink-0 flex-col items-center"
							style={{
								width: `${BAY}vmin`,
								marginLeft: index === 0 ? `-${BAY / 2}vmin` : undefined,
							}}
						>
							{/*
							  * The light on this bay. Three parts, because one soft circle
							  * behind a picture is exactly what fake gallery lighting looks
							  * like:
							  *
							  * 1. the beam itself, a narrow trapezoid falling from the rail —
							  *    light is visible in the air of a dark room;
							  * 2. the wash it lays on the wall, wider at the bottom than the
							  *    top because a beam spreads as it falls;
							  * 3. a tight hot spot right behind the frame.
							  *
							  * All additive, which only works because the room is dark — on
							  * the old bone wall none of this would have registered.
							  */}
							<span
								data-museum="bay-light"
								aria-hidden="true"
								className="pointer-events-none invisible absolute -top-[22vmin] left-1/2 -ml-[26vmin] h-[34vmin] w-[52vmin] opacity-0 [background:linear-gradient(to_bottom,rgba(255,246,224,0.16)_0%,rgba(255,246,224,0.05)_58%,transparent_100%)] [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]"
							/>
							<span
								data-museum="bay-light"
								aria-hidden="true"
								className="pointer-events-none invisible absolute -top-[10vmin] left-1/2 -ml-[38vmin] h-[76vmin] w-[76vmin] opacity-0 [background:radial-gradient(42%_46%_at_50%_28%,rgba(255,246,224,0.30)_0%,rgba(255,244,218,0.10)_46%,transparent_74%)]"
							/>
							<span
								data-museum="bay-light"
								aria-hidden="true"
								className="pointer-events-none invisible absolute top-[2vmin] left-1/2 -ml-[32vmin] h-[38vmin] w-[64vmin] opacity-0 [background:radial-gradient(38%_44%_at_50%_44%,rgba(255,250,236,0.34)_0%,transparent_72%)]"
							/>

							{/* The work. Same size as every other work — it is one wall. */}
							<button
								type="button"
								data-museum="work-frame"
								aria-label={`Show ${exhibit.title}`}
								aria-current={index === active ? "true" : undefined}
								tabIndex={index === active ? 0 : -1}
								onClick={() => setActive(index)}
								className="relative w-[56vmin] cursor-pointer border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[1.2vmin] focus-visible:outline-archive-brass"
								style={{ aspectRatio: FRAME_HORIZONTAL.plateRatio }}
							>
								<span
									aria-hidden="true"
									className="absolute inset-[8%] -z-10 bg-[radial-gradient(closest-side,rgba(0,0,0,0.85),transparent)] blur-[1.8vmin]"
								/>
								<span
									className={`absolute block overflow-hidden ${
										usesDarkGround ? "bg-archive-obsidian" : "bg-archive-paper"
									}`}
									style={{
										left: FRAME_HORIZONTAL.opening.left,
										top: FRAME_HORIZONTAL.opening.top,
										right: FRAME_HORIZONTAL.opening.right,
										bottom: FRAME_HORIZONTAL.opening.bottom,
									}}
								>
									<Image
										src={exhibit.image}
										alt=""
										fill
										sizes="56vmin"
										className={
											isSquareArtwork
												? "bg-archive-obsidian object-contain p-3"
												: "object-cover"
										}
									/>
								</span>
								<Image
									src={FRAME_HORIZONTAL.src}
									alt=""
									aria-hidden="true"
									fill
									sizes="58vmin"
									className="pointer-events-none object-contain"
								/>
							</button>

							{/*
							  * The label, screwed to the wall directly under its own work.
							  * It used to be a single plaque parked at the bottom of the
							  * section, which never looked attached to anything — a wall
							  * label belongs beneath the picture it describes.
							  */}
							<div
								data-museum="bay-label"
								className="relative isolate mt-[3vmin] w-[38vmin] px-[2.4vmin] py-[2vmin] text-center"
							>
								<Image
									src="/images/placeholders/plaque-PLACEHOLDER.svg"
									alt=""
									aria-hidden="true"
									fill
									sizes="38vmin"
									className="-z-10 object-fill"
								/>
								<span className="block font-catalog text-[0.58rem] uppercase leading-none tracking-[0.2em] text-archive-brass">
									{exhibit.subtitle}
								</span>
								<span className="mt-[1vmin] block font-condensed text-[clamp(1.1rem,2.6vmin,1.9rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-archive-paper">
									{exhibit.title}
								</span>
								{index === active && exhibit.tools.length > 0 && (
									<span className="mt-[0.9vmin] block font-catalog text-[0.54rem] uppercase leading-snug tracking-[0.16em] text-archive-paper/55">
										{exhibit.tools.join(" · ")}
									</span>
								)}
								{index === active && (
									<Link
										href={exhibit.href}
										onClick={(event) => stepInto(event, exhibit.href)}
										className="mt-[0.8vmin] inline-flex min-h-11 items-center border-b border-archive-brass/70 pb-[0.2vmin] font-catalog text-[0.65rem] uppercase tracking-[0.12em] text-archive-brass no-underline transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-archive-brass"
									>
										Open the exhibit →
									</Link>
								)}
							</div>
						</li>
						);
					})}
				</ol>
			</div>

			{/* ═════ The portico — this never moves ═════ */}
			{/*
			  * The portico is in shadow.
			  *
			  * It was bone marble at full brightness, which made the foreground the
			  * brightest thing in the room — the eye landed on architecture instead of
			  * on the painting, which is exactly backwards.
			  *
			  * It is also how this actually looks: you are standing behind a colonnade
			  * looking into a lit room, so the stone nearest you is backlit and reads
			  * as a near-silhouette. Darkening it fixes the focus and the physics at
			  * the same time, and it makes the gilt frame the only warm thing on the
			  * screen.
			  */}
			<div
				data-museum="portico"
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-[3] will-change-transform [filter:brightness(0.26)_saturate(0.55)_contrast(1.05)]"
			>
				<div data-museum="ceiling" className="absolute inset-x-0 top-0 h-[7vh] bg-[linear-gradient(to_bottom,#C9C1AE,#E4DCCB)]" />
				<div data-museum="entablature" className="absolute inset-x-0 top-[7vh] h-[13vh]">
					<Image src="/images/placeholders/cornice-PLACEHOLDER.svg" alt="" fill sizes="100vw" className="object-fill" />
				</div>
				{/*
				  * The columns carry the entablature, and the geometry is exact rather
				  * than eyeballed.
				  *
				  * The plate is 300×1500 (1:5) and its abacus — the flat slab on top of
				  * the capital — begins 14.1% down. So the box is given the plate's own
				  * ratio (`h = 5 × w`) and `object-contain`, which makes the capital
				  * land at a predictable `0.141 × 135vmin ≈ 19vmin` from the box top.
				  * The entablature plate carries its own cast shadow in its bottom 19%,
				  * so the *stone* ends at about `17vh`, not at the element's bottom edge
				  * at `20vh`. Placing the box at `17vh − 19vmin` therefore lands the
				  * capital against the underside of the actual stone — touching it,
				  * with a few pixels of overlap so there is no hairline of daylight
				  * between a column and the roof it is holding up.
				  *
				  * Run full-bleed with `object-cover` the capital fell wherever the crop
				  * happened to leave it — first hidden behind the entablature, then
				  * floating well below it. A column that does not appear to hold
				  * anything up is a decoration.
				  */}
				<div data-museum="column" className="absolute top-[calc(17vh-19vmin)] left-[-7vmin] h-[135vmin] w-[27vmin] max-[899px]:hidden">
					<Image src="/images/placeholders/ionic-column-PLACEHOLDER.svg" alt="" fill sizes="27vmin" className="object-contain object-top" />
				</div>
				<div data-museum="column" className="absolute top-[calc(17vh-19vmin)] right-[-7vmin] h-[135vmin] w-[27vmin] max-[899px]:hidden">
					<Image src="/images/placeholders/ionic-column-PLACEHOLDER.svg" alt="" fill sizes="27vmin" className="object-contain object-top" />
				</div>
			</div>

			{/* ═════ Chrome ═════ */}
			<h2
				data-museum="colonnade-title"
				id="colonnade-title"
				className="relative z-[4] pt-[22vh] text-center font-catalog text-[0.68rem] font-semibold uppercase leading-none tracking-[0.28em] text-archive-paper/55"
			>
				Featured projects
			</h2>

			<div className="absolute inset-x-0 bottom-[4.5vh] z-[4] flex items-start justify-center gap-[2.4vmin]">
				<button
					type="button"
					onClick={() => go(-1)}
					aria-label="Previous exhibit"
					className="grid h-11 w-11 place-items-center border-0 bg-transparent font-condensed text-[1.6rem] leading-none text-archive-paper/45 transition-colors hover:text-archive-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-archive-brass"
				>
					<span aria-hidden="true">←</span>
				</button>
				<div className="flex flex-col items-center pt-[0.65rem]">
					<span
						aria-live="polite"
						className="min-w-[7ch] text-center font-catalog text-[0.64rem] font-semibold leading-none tracking-[0.2em] text-archive-paper/45"
					>
						{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
					</span>
					<div
						role="group"
						aria-label="Choose an exhibit"
						className="flex items-center gap-1"
					>
						{exhibits.map((exhibit, index) => (
							<button
								key={exhibit.href + exhibit.title}
								type="button"
								onClick={() => setActive(index)}
								aria-label={`Go to ${exhibit.title}`}
								aria-current={index === active ? "true" : undefined}
								className="group flex min-h-11 w-6 items-start justify-center border-0 bg-transparent px-0.5 pt-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-archive-brass sm:w-7"
							>
								<span
									aria-hidden="true"
									className={`block h-[2px] w-full transition-colors ${
										index === active
											? "bg-archive-brass"
											: "bg-archive-paper/25 group-hover:bg-archive-paper/60"
									}`}
								/>
							</button>
						))}
					</div>
				</div>
				<button
					type="button"
					onClick={() => go(1)}
					aria-label="Next exhibit"
					className="grid h-11 w-11 place-items-center border-0 bg-transparent font-condensed text-[1.6rem] leading-none text-archive-paper/45 transition-colors hover:text-archive-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-archive-brass"
				>
					<span aria-hidden="true">→</span>
				</button>
			</div>
			{/*
			  * The light that carries the visitor across to the exhibit. Portalled to
			  * <body> because this section lives inside ScrollSmoother's transformed
			  * #smooth-content, and a transform becomes the containing block for any
			  * fixed descendant — rendered in place it would cover the hall, not the
			  * viewport.
			  */}
			{mounted &&
				createPortal(
					<div
						ref={flashRef}
						aria-hidden="true"
						className="pointer-events-none invisible fixed inset-0 z-[200] bg-archive-obsidian opacity-0"
					/>,
					document.body,
				)}
		</section>
	);
}
