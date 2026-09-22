"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { FRAME_PORTRAIT } from "@/lib/museum-frames";
import { getRelicRevealProfile } from "@/lib/portfolio";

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
			const reveal = getRelicRevealProfile();

			/* Query the state to animate in, never the state to skip — a condition
			 * that does not match never runs its callback. See DECISIONS.md. */
			media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
				const centreShift = () => {
					const frame = frameRef.current;
					if (!frame) return 0;
					const previousTransform = frame.style.transform;
					frame.style.transform = "none";
					const rect = frame.getBoundingClientRect();
					frame.style.transform = previousTransform;
					return window.innerWidth / 2 - (rect.left + rect.width / 2);
				};

				/* The room begins empty. The lamp establishes the room first, then
				 * the centered painting resolves under it. */
				gsap.set(frameRef.current, {
					x: centreShift,
					filter: reveal.frameFilter[0],
					autoAlpha: reveal.frameOpacity[0],
				});
				gsap.set('[data-museum="relic-lamp"]', {
					autoAlpha: reveal.lampOpacity[0],
				});
				gsap.set('[data-museum="relic-plate"], [data-museum="relic-line"]', {
					autoAlpha: reveal.copyOpacity[0],
				});
				gsap.set('[data-museum="relic-scroll-cue"]', { autoAlpha: 0 });

				const arrival = gsap.timeline({
					scrollTrigger: {
						trigger: rootRef.current,
						start: reveal.arrivalTrigger,
						once: true,
						toggleActions: "play none none none",
					},
				});

				arrival
					.to(
						'[data-museum="relic-lamp"]',
						{
							autoAlpha: reveal.lampOpacity[1],
							duration: reveal.lampDuration,
							ease: "power1.inOut",
						},
						0,
					)
					.to(
						frameRef.current,
						{
							autoAlpha: reveal.frameOpacity[1],
							filter: reveal.frameFilter[1],
							duration: reveal.paintingDuration,
							ease: "power1.inOut",
						},
						reveal.paintingStart,
					)
					.to(
						'[data-museum="relic-scroll-cue"]',
						{ autoAlpha: 0.52, duration: 0.4, ease: "power2.out" },
						reveal.scrollCueStart,
					);

				/* Once the centered work is established, scrolling composes the
				 * catalog view: painting left, plaque right. */
				let cueDismissed = false;
				const catalog = gsap.timeline({
					scrollTrigger: {
						trigger: rootRef.current,
						start: "top top",
						end: "+=100%",
						pin: pinRef.current,
						scrub: true,
						anticipatePin: 1,
						invalidateOnRefresh: true,
						onUpdate: ({ progress }) => {
							if (cueDismissed || progress <= 0.01) return;
							cueDismissed = true;
							gsap.to('[data-museum="relic-scroll-cue"]', {
								autoAlpha: 0,
								duration: 0.2,
								overwrite: true,
							});
						},
					},
				});

				catalog
					.fromTo(frameRef.current, { x: centreShift }, { x: 0, duration: 0.7, ease: "power2.inOut" }, 0)
					.fromTo(
						'[data-museum="relic-plate"]',
						{ autoAlpha: reveal.copyOpacity[0] },
						{ autoAlpha: reveal.copyOpacity[1], duration: 0.22 },
						reveal.plateStart,
					)
					.fromTo(
						'[data-museum="relic-line"]',
						{ autoAlpha: reveal.copyOpacity[0] },
						{
							autoAlpha: reveal.copyOpacity[1],
							duration: 0.12,
							stagger: 0.055,
							ease: "power2.out",
						},
						reveal.lineStart,
					);

				return () => {
					arrival.kill();
					catalog.kill();
				};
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
			/* This room owns its centered-to-catalog scroll composition. */
			data-chapter-self-pinned=""
			className="relative isolate bg-archive-obsidian text-archive-paper min-[900px]:-mt-[100svh] motion-reduce:!mt-0"
		>
			<div
				ref={pinRef}
				className="relative grid min-h-svh place-items-center overflow-hidden px-[6vw] py-[9vh] md:px-[4vw]"
			>
				<button
					type="button"
					data-museum="relic-scroll-cue"
					onClick={() => {
						const smoother = ScrollSmoother.get();
						const target = window.scrollY + window.innerHeight * 0.82;
						if (smoother) smoother.scrollTo(target, true);
						else window.scrollTo({ top: target, behavior: "smooth" });
					}}
					className="invisible absolute bottom-[3.5vh] left-1/2 z-[4] flex -translate-x-1/2 flex-col items-center gap-1.5 border-0 bg-transparent px-4 py-2 font-catalog text-[0.5rem] uppercase tracking-[0.24em] text-archive-paper opacity-0 transition-colors hover:text-archive-brass focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-archive-brass max-[899px]:hidden motion-reduce:hidden"
					aria-label="Scroll to reveal the catalog label"
				>
					<span>Scroll</span>
					<ChevronDown aria-hidden="true" size={11} strokeWidth={1.25} />
				</button>

				{/* The one lamp in the room, on the one thing in the room. */}
				<div
					data-museum="relic-lamp"
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-[78vh] bg-[radial-gradient(24%_72%_at_50%_0%,rgba(255,246,224,0.24)_0%,rgba(255,246,224,0.07)_44%,transparent_78%)]"
				/>

				<div className="relative z-[2] grid w-full max-w-[1240px] items-center gap-[5vmin] min-[900px]:grid-cols-[minmax(0,1.5fr)_minmax(0,0.5fr)]">
					{/*
					  * The holding. Sized by height, not width — a portrait plate
					  * constrained by its column width can never out-measure a label
					  * beside it, so the painting is told how tall to be and the width
					  * follows from the plate's own ratio.
					  */}
					<div
						ref={frameRef}
						data-museum="relic-frame"
						className="relative h-[78vh] max-h-[84vmin] justify-self-center [will-change:filter]"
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
								unoptimized
							/>
						</div>
						<Image
							src={FRAME_PORTRAIT.src}
							alt=""
							aria-hidden="true"
							fill
							sizes="50vmin"
							className="pointer-events-none object-contain"
						/>
					</div>

					{/* ——— The label. Played entirely straight. ——— */}
					<div
						data-museum="relic-plate"
						className="relative isolate w-full max-w-[36vmin] justify-self-start px-[2.6vmin] py-[2.6vmin] max-[899px]:max-w-lg max-[899px]:justify-self-center max-[899px]:p-6"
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
