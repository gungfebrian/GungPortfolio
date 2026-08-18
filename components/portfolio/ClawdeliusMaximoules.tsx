"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { FRAME_PORTRAIT } from "@/lib/museum-frames";
import { GalleryWall } from "./GalleryWall";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The museum's single most important holding.
 *
 * This is the joke room, and the joke only works if nothing in it is played for
 * laughs. Every museum has one object it has built a whole room around, roped
 * off, under its own light, with a label longer than the painting is wide — so
 * this room does all of that, completely straight, for a Renaissance fresco in
 * which God hands Adam the Claude logo.
 *
 * The register is the giveaway and the punchline at once: "Fresco secco on
 * plaster; 200,000 tokens", a conservation notice asking visitors not to prompt
 * the artwork. Deadpan is the entire mechanism. If a single line winks, the room
 * stops being funny and becomes a meme with a frame around it.
 *
 * It uses the curator's own portrait frame, deliberately — the room it replaced
 * on the homepage was the curator's note, and the same gilt around a different
 * sitter is the quietest possible way to say who is really in charge here.
 *
 * PLACEHOLDER: none. The painting is real, the frame is the owner's plate, and
 * the plaque is the same rough bronze used everywhere else.
 */

const SCREWS = [
	"left-[1vmin] top-[1vmin]",
	"right-[1vmin] top-[1vmin]",
	"left-[1vmin] bottom-[1vmin]",
	"right-[1vmin] bottom-[1vmin]",
];

export function ClawdeliusMaximoules() {
	const rootRef = useRef<HTMLElement>(null);
	const pinRef = useRef<HTMLDivElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const media = gsap.matchMedia();

			/* Query the state to animate in, never the state to skip — a condition
			 * that does not match never runs its callback. See DECISIONS.md. */
			media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
				/*
				 * THE ARRIVAL.
				 *
				 * The work opens centred and very large — for a moment it is the only
				 * thing in the building. Then scrolling drives it left into its final
				 * place, the plaque is screwed to the wall beside it, and the label is
				 * engraved a line at a time.
				 *
				 * The room is pinned for the whole move, so this reads as one
				 * continuous event happening in front of a stationary visitor rather
				 * than as things sliding past a scrolling page.
				 *
				 * The centring offset is measured from `offsetLeft`, not from
				 * `getBoundingClientRect`: offsets ignore transforms, so the value is
				 * the same on every refresh no matter where the tween currently has
				 * the element. Reading a rect here would compound the transform into
				 * its own starting value and drift a little further left each resize.
				 */
				const centreShift = () => {
					const frame = frameRef.current;
					if (!frame) return 0;
					/*
					 * Measure with the transform temporarily cleared, then restore it.
					 *
					 * `offsetLeft` looked like the transform-proof way to do this and is
					 * not: it is relative to the nearest positioned ancestor, and once
					 * the room is pinned that ancestor is not the viewport, so the work
					 * settled about 100px right of centre. Clearing the transform and
					 * reading a real rect gives the untransformed viewport position,
					 * which is exactly what "centre me" needs.
					 */
					const previous = frame.style.transform;
					frame.style.transform = "none";
					const rect = frame.getBoundingClientRect();
					frame.style.transform = previous;
					return window.innerWidth / 2 - (rect.left + rect.width / 2);
				};

				/*
				 * CROSSING FROM THE HALL.
				 *
				 * Both rooms stand on the same obsidian, so the ground is already
				 * continuous — what made the crossing feel abrupt was the contents.
				 * The hall's wall of works was still fully lit as the relic's painting
				 * arrived at full opacity, so two rooms occupied one screen and then
				 * one of them was simply gone.
				 *
				 * They now cross-dissolve over exactly the span between the relic
				 * entering the viewport and its pin engaging: the hall empties as the
				 * masterpiece comes up. Nothing cuts, and by the time the room pins,
				 * the previous room is no longer in it.
				 *
				 * This writes only `autoAlpha`; the pinned timeline below owns `x` and
				 * `scale`, so the two triggers never fight over a property.
				 */
				const crossing = {
					trigger: rootRef.current,
					start: "top bottom",
					end: "top top",
					scrub: 0.6,
				} as const;

				/*
				 * Queried off the document, not as a selector string. `useGSAP`'s
				 * `scope` confines selector strings to this component's root, so
				 * targeting the previous room by string silently matched nothing —
				 * the relic faded up correctly while the hall stayed at full opacity
				 * behind it, which is the exact overlap this was meant to remove.
				 */
				const hallLayers = document.querySelectorAll(
					'[data-chapter="hall"] [data-museum="room"], [data-chapter="hall"] [data-museum="portico"]',
				);
				if (hallLayers.length) {
					gsap.fromTo(hallLayers, { autoAlpha: 1 }, { autoAlpha: 0, ease: "none", scrollTrigger: crossing });
				}

				gsap.fromTo(frameRef.current,
					{ autoAlpha: 0 },
					{ autoAlpha: 1, ease: "none", scrollTrigger: crossing });

				gsap.fromTo('[data-museum="relic-lamp"]',
					{ autoAlpha: 0 },
					{ autoAlpha: 1, ease: "none", scrollTrigger: crossing });

				const arrival = gsap.timeline({
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top top",
						end: "+=120%",
						pin: pinRef.current,
						scrub: 0.8,
						anticipatePin: 1,
						invalidateOnRefresh: true,
					},
				});

				arrival
					.fromTo(
						frameRef.current,
						{ x: centreShift, scale: 1.16 },
						{ x: 0, scale: 1, duration: 0.5, ease: "power2.inOut" },
						0,
					)
					.fromTo('[data-museum="relic-plate"]', { autoAlpha: 0, x: "4vmin" }, { autoAlpha: 1, x: 0, duration: 0.22 }, 0.44)
					.fromTo(
						'[data-museum="relic-line"]',
						{ autoAlpha: 0, y: "1.6vmin" },
						{ autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.055, ease: "power2.out" },
						0.52,
					);

				return () => arrival.kill();
			});

			return () => media.revert();
		},
		{ scope: rootRef },
	);

	return (
		<section
			ref={rootRef}
			aria-labelledby="relic-title"
			data-chapter="relic"
			/* This room runs its own pinned arrival; ChapterHold must not pin a pin. */
			data-chapter-self-pinned=""
			className="relative isolate bg-archive-obsidian text-archive-paper"
		>
			<GalleryWall anchor="absolute" />

			<div
				ref={pinRef}
				className="relative grid min-h-svh place-items-center overflow-hidden px-[6vw] py-[9vh] md:px-[4vw]"
			>
				{/* The one lamp in the room, on the one thing in the room. */}
				<div
					data-museum="relic-lamp"
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-[78vh] bg-[radial-gradient(24%_72%_at_50%_0%,rgba(255,246,224,0.24)_0%,rgba(255,246,224,0.07)_44%,transparent_78%)]"
				/>

				<div className="relative z-[2] grid w-full max-w-[1240px] items-center gap-[5vmin] md:grid-cols-[minmax(0,1.5fr)_minmax(0,0.5fr)]">
					{/*
					  * The holding. Sized by height, not width — a portrait plate
					  * constrained by its column width can never out-measure a label
					  * beside it, so the painting is told how tall to be and the width
					  * follows from the plate's own ratio.
					  */}
					<div
						ref={frameRef}
						data-museum="relic-frame"
						className="relative h-[78vh] max-h-[84vmin] justify-self-center will-change-transform"
						style={{ aspectRatio: FRAME_PORTRAIT.plateRatio }}
					>
						<span
							aria-hidden="true"
							className="absolute inset-[7%] -z-10 bg-[radial-gradient(closest-side,rgba(0,0,0,0.92),transparent)] blur-[3vmin]"
						/>
						<div
							className="absolute overflow-hidden bg-[#0B0A07]"
							style={{
								left: FRAME_PORTRAIT.opening.left,
								top: FRAME_PORTRAIT.opening.top,
								right: FRAME_PORTRAIT.opening.right,
								bottom: FRAME_PORTRAIT.opening.bottom,
							}}
						>
							<Image
								src="/images/Frame/CLAWD.png"
								alt="A Renaissance fresco in which the divine hand passes a small orange glyph to Adam."
								fill
								sizes="46vmin"
								className="object-cover object-center"
								priority
							/>
						</div>
						<Image
							src={FRAME_PORTRAIT.src}
							alt=""
							aria-hidden="true"
							fill
							sizes="50vmin"
							className="pointer-events-none object-contain"
							priority
						/>
					</div>

					{/* ——— The label. Played entirely straight. ——— */}
					<div
						data-museum="relic-plate"
						className="relative isolate w-full max-w-[36vmin] justify-self-start px-[2.6vmin] py-[2.6vmin]"
					>
						<Image
							src="/images/placeholders/plaque-PLACEHOLDER.svg"
							alt=""
							aria-hidden="true"
							fill
							sizes="36vmin"
							className="-z-10 object-fill"
						/>
						{SCREWS.map((position) => (
							<span
								key={position}
								aria-hidden="true"
								className={`absolute ${position} h-[0.9vmin] w-[0.9vmin] rounded-full bg-[radial-gradient(circle_at_34%_30%,#D6C489_0%,#8A7433_45%,#3B3211_100%)]`}
							/>
						))}

						<p
							data-museum="relic-line"
							className="m-0 font-catalog text-[0.6rem] uppercase leading-none tracking-[0.22em] text-archive-brass"
						>
							GF·····01 · Permanent collection
						</p>

						<h2
							data-museum="relic-line"
							id="relic-title"
							className="m-0 mt-[2.2vmin] font-condensed text-[clamp(1.6rem,3.6vmin,2.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.035em] text-archive-paper"
						>
							Clawdelius Maximoules
						</h2>

						<p
							data-museum="relic-line"
							className="m-0 mt-[1.4vmin] font-condensed text-[clamp(0.9rem,1.8vmin,1.2rem)] font-medium uppercase leading-[1.1] tracking-[0.01em] text-archive-paper/60"
						>
							The Transfer of Context
						</p>

						<dl
							data-museum="relic-line"
							className="mt-[2.4vmin] grid grid-cols-[auto_1fr] gap-x-[1.8vmin] gap-y-2 font-catalog text-[0.56rem] uppercase tracking-[0.13em]"
						>
							<dt className="text-archive-paper/45">Attribution</dt>
							<dd className="m-0 text-archive-paper/85">Workshop of Anthropic, after Michelangelo</dd>
							<dt className="text-archive-paper/45">Date</dt>
							<dd className="m-0 text-archive-paper/85">c. 1512, restored 2026</dd>
							<dt className="text-archive-paper/45">Medium</dt>
							<dd className="m-0 text-archive-paper/85">Fresco secco on plaster; 200,000 tokens</dd>
							<dt className="text-archive-paper/45">Condition</dt>
							<dd className="m-0 text-archive-paper/85">Stable. Occasional hallucination in the upper register</dd>
						</dl>

						<p
							data-museum="relic-line"
							className="mt-[2.4vmin] font-sans text-[clamp(0.8rem,1.3vmin,0.95rem)] leading-[1.55] text-archive-paper/70"
						>
							The only work the museum insists on displaying alone. Scholars
							remain divided on whether the glyph is being given or taken back.
						</p>

						<p
							data-museum="relic-line"
							className="mt-[2.2vmin] border-t border-archive-paper/20 pt-[1.8vmin] font-catalog text-[0.56rem] uppercase leading-relaxed tracking-[0.16em] text-archive-brass/80"
						>
							Conservation notice — visitors are asked not to prompt the artwork.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
