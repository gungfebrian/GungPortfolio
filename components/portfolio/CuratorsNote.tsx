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
 * #unactive
 *
 * NOT RENDERED. Taken off the homepage on 2026-08-18 at the owner's request and
 * replaced in the running order by `ClawdeliusMaximoules`, which reuses this
 * room's structure and its portrait frame.
 *
 * The code is kept intact and still typechecks and builds. To bring it back,
 * import it in `app/page.tsx` and place it between the hall and the door, then
 * delete this notice. Note its copy is still a draft, not the owner's voice.
 *
 * ---------------------------------------------------------------------------
 *
 * The curator's note — the room where the building finally says who built it.
 *
 * The entrance withholds on purpose: no name until you have travelled through
 * the painting. That works, but it leaves a museum with no curator, and objects
 * with no author are exactly what "AI slop" feels like. This is where the person
 * appears, once — late, in first person, and briefly.
 *
 * It sits after the operating-system chapter and before the door, so the running
 * order is: what he built, how he thinks, who he is, then out into the archive.
 *
 * The portrait hangs in a real portrait frame — the only portrait-shaped subject
 * in the building, and the reason the portrait plates exist.
 *
 * PLACEHOLDER COPY: the statement below is a draft assembled only from facts the
 * repository already states (discipline, institution, and the documented Sea
 * Turtle replication result). It is not the owner's own voice and should be
 * rewritten by him. See docs/museum/ASSET_INVENTORY.md.
 */

export function CuratorsNote() {
	const rootRef = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

			gsap.from('[data-museum="curator-frame"]', {
				autoAlpha: 0,
				y: "4vmin",
				duration: 1,
				ease: "power3.out",
				scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
			});
			gsap.from('[data-museum="curator-line"]', {
				autoAlpha: 0,
				y: "2.4vmin",
				duration: 0.85,
				stagger: 0.09,
				ease: "power3.out",
				scrollTrigger: { trigger: rootRef.current, start: "top 68%", once: true },
			});
		},
		{ scope: rootRef },
	);

	return (
		<section
			ref={rootRef}
			aria-labelledby="curator-title"
			data-chapter="curator"
			className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-archive-gallery px-[6vw] py-[14vh] text-archive-ink md:px-[4vw]"
		>
			<GalleryWall tone="light" anchor="absolute" />

			<div className="grid w-full max-w-[1180px] items-center gap-[7vmin] md:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)]">
				{/* ——— The sitter ——— */}
				<div
					data-museum="curator-frame"
					className="relative mx-auto w-full max-w-[52vmin]"
					style={{ aspectRatio: FRAME_PORTRAIT.plateRatio }}
				>
					<div
						aria-hidden="true"
						className="absolute inset-[7%] -z-10 bg-[radial-gradient(closest-side,rgba(17,24,32,0.55),transparent)] blur-[2.6vmin]"
					/>
					<div
						className="absolute overflow-hidden bg-[radial-gradient(70%_60%_at_50%_34%,#4A4230_0%,#2C2820_52%,#161410_100%)]"
						style={{
							left: FRAME_PORTRAIT.opening.left,
							top: FRAME_PORTRAIT.opening.top,
							right: FRAME_PORTRAIT.opening.right,
							bottom: FRAME_PORTRAIT.opening.bottom,
						}}
					>
						{/* The portrait is a cut-out with real transparency, so it needs a
						    painted ground behind it or the wall shows through the sitter. */}
						<Image
							src="/images/profile/gung1.png"
							alt="Gung Febrian"
							fill
							sizes="52vmin"
							className="object-cover object-top"
						/>
					</div>
					<Image
						src={FRAME_PORTRAIT.src}
						alt=""
						aria-hidden="true"
						fill
						sizes="56vmin"
						className="pointer-events-none object-contain"
					/>
				</div>

				{/* ——— The note ——— */}
				<div>
					<p
						data-museum="curator-line"
						className="m-0 font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass"
					>
						Curator's note
					</p>

					<h2
						data-museum="curator-line"
						id="curator-title"
						className="m-0 mt-[2.4vh] max-w-[13ch] font-condensed text-[clamp(2.4rem,8vw,6.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em]"
					>
						Who built these
					</h2>

					<div className="mt-[3.4vh] grid max-w-[54ch] gap-[2.2vh] font-sans text-[clamp(1rem,1.75vmin,1.18rem)] leading-[1.62] text-archive-ink/70">
						<p data-museum="curator-line" className="m-0">
							I am Gung Febrian, a computer engineering student at Institut
							Teknologi Sepuluh Nopember. I build systems that have to work in a
							room, not only in a notebook — cameras that identify things,
							robots that decide where to go, boards that hold a temperature
							steady for hours.
						</p>
						<p data-museum="curator-line" className="m-0">
							The piece of work I am proudest of is one that got worse before it
							got better. A photo-identification model scored 75.6%, then fell to
							12.5% when I re-ran it honestly. Finding out why took longer than
							building it had, and the system that came out the other side
							reached 63.8% — a smaller number I actually trust.
						</p>
						<p data-museum="curator-line" className="m-0">
							That is the whole method, and it is why this is an archive rather
							than a showcase: evidence over claims, and the failures kept on
							the shelf next to the results.
						</p>
					</div>

					<p
						data-museum="curator-line"
						className="mt-[3.4vh] font-catalog text-[0.64rem] uppercase leading-relaxed tracking-[0.18em] text-archive-ink/45"
					>
						Computer vision · Robotics · Embedded systems · Interfaces
					</p>
				</div>
			</div>
		</section>
	);
}
