"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FeaturedExperiment } from "@/lib/portfolio-content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The colonnade: the exhibits stand on plinths down a hall, and you walk along
 * them.
 *
 * Depth here is built twice over.
 *
 * Across the row, each plinth is placed with a real `translate3d`, so the ones
 * either side of you are genuinely further away — smaller, turned toward the
 * centre, dimmer — and moving down the row is a camera move rather than a slide.
 *
 * Into the room, five layers sit at different distances and are scrubbed by
 * ScrollTrigger at different rates as the section passes: wall, guardian, and
 * floor behind and around the colonnade itself. That is what makes the hall feel
 * like a space you are walking into rather than a picture of one.
 *
 * PLACEHOLDER: the wall and floor are procedural SVG, and the plinths are simple
 * boxes. See docs/museum/ASSET_INVENTORY.md.
 */

// Scene geometry in vmin, so the hall composes the same at any window size.
const STEP_X = 33;
const STEP_Z = 27;
const TURN = 15;

type Props = {
	exhibits: readonly FeaturedExperiment[];
};

export function ExhibitColonnade({ exhibits }: Props) {
	const rootRef = useRef<HTMLElement>(null);
	const [active, setActive] = useState(0);
	const dragX = useRef<number | null>(null);

	const go = useCallback((direction: number) => {
		setActive((current) => {
			const next = current + direction;
			if (next < 0 || next > exhibits.length - 1) return current;
			return next;
		});
	}, [exhibits.length]);

	// Place every plinth relative to the one you are standing at. Re-runs on each
	// index change; GSAP tweens from wherever the previous layout left them.
	useGSAP(() => {
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const vmin = Math.min(window.innerWidth, window.innerHeight) / 100;

		for (const node of gsap.utils.toArray<HTMLElement>('[data-museum="plinth"]')) {
			const offset = Number(node.dataset.index) - active;
			const distance = Math.abs(offset);

			gsap.to(node, {
				x: offset * STEP_X * vmin,
				z: -distance * STEP_Z * vmin,
				rotationY: -offset * TURN,
				autoAlpha: distance > 2.5 ? 0 : 1 - distance * 0.22,
				duration: reduced ? 0 : 0.9,
				ease: "power3.out",
				overwrite: "auto",
			});
			node.style.zIndex = String(100 - Math.round(distance * 10));
		}
	}, { scope: rootRef, dependencies: [active] });

	// Walking into the room: each layer travels a different distance across the
	// same scroll, which is the parallax. Rates are ordered by depth — the wall
	// barely moves, the floor under your feet moves most.
	useGSAP(() => {
		const media = gsap.matchMedia();
		media.add({ reducedMotion: "(prefers-reduced-motion: reduce)" }, (context) => {
			const { reducedMotion } = context.conditions as { reducedMotion: boolean };
			if (reducedMotion) return;

			const scrub = {
				trigger: rootRef.current,
				start: "top bottom",
				end: "bottom top",
				scrub: 0.9,
			} as const;

			gsap.fromTo('[data-museum="wall"]',
				{ yPercent: -4, scale: 1.06 },
				{ yPercent: 4, scale: 1.12, ease: "none", scrollTrigger: scrub });

			gsap.fromTo('[data-museum="guardian"]',
				{ yPercent: 16, scale: 0.94 },
				{ yPercent: -12, scale: 1.04, ease: "none", scrollTrigger: scrub });

			gsap.fromTo('[data-museum="colonnade"]',
				{ yPercent: 7 },
				{ yPercent: -7, ease: "none", scrollTrigger: scrub });

			gsap.fromTo('[data-museum="floor"]',
				{ yPercent: 22 },
				{ yPercent: -18, ease: "none", scrollTrigger: scrub });

			// The room lights as you enter it.
			gsap.from('[data-museum="colonnade-title"]', {
				autoAlpha: 0,
				y: "2.5vmin",
				duration: 0.8,
				ease: "power3.out",
				scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
			});
		});

		return () => media.revert();
	}, { scope: rootRef });

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "ArrowRight") go(1);
			if (event.key === "ArrowLeft") go(-1);
		};
		const node = rootRef.current;
		node?.addEventListener("keydown", onKey as EventListener);
		return () => node?.removeEventListener("keydown", onKey as EventListener);
	}, [go]);

	const current = exhibits[active];

	return (
		<section
			ref={rootRef}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: the hall is an
			// arrow-key controlled region, so it has to be focusable.
			tabIndex={0}
			aria-roledescription="carousel"
			aria-labelledby="colonnade-title"
			className="relative isolate min-h-svh overflow-hidden bg-archive-gallery py-[8vh] outline-none focus-visible:ring-2 focus-visible:ring-archive-brass"
			onPointerDown={(event) => { dragX.current = event.clientX; }}
			onPointerUp={(event) => {
				if (dragX.current === null) return;
				const delta = event.clientX - dragX.current;
				if (Math.abs(delta) > 60) go(delta < 0 ? 1 : -1);
				dragX.current = null;
			}}
		>
			{/* Layer 1 — the far wall. PLACEHOLDER marble. */}
			<div data-museum="wall" aria-hidden="true" className="absolute inset-0 -z-30 will-change-transform">
				<Image
					src="/images/placeholders/marble-wall-PLACEHOLDER.svg"
					alt=""
					fill
					sizes="100vw"
					className="object-cover"
				/>
				<div className="absolute inset-0 bg-[radial-gradient(58%_44%_at_50%_26%,rgba(255,255,255,0.82),transparent_72%)]" />
			</div>

			{/*
			  * Layer 2 — the guardian, standing off to one side at the far end of
			  * the hall. Centred and faint it read as a smudge behind the middle
			  * plinth; set to the side and given enough presence, it reads as a
			  * figure standing in the room.
			  */}
			<div
				data-museum="guardian"
				aria-hidden="true"
				className="absolute -z-20 bottom-[16vh] left-[9%] h-[54vh] w-[26vmin] opacity-[0.38] will-change-transform max-[1200px]:left-[3%] max-[899px]:hidden"
			>
				<Image
					src="/images/artifacts/marble-maker-bust-v1.png"
					alt=""
					fill
					sizes="30vmin"
					className="object-contain object-bottom mix-blend-multiply"
				/>
			</div>

			{/* Layer 3 — the floor you are standing on. PLACEHOLDER marble. */}
			<div
				data-museum="floor"
				aria-hidden="true"
				className="absolute inset-x-0 -z-10 bottom-[-8vh] h-[46vh] will-change-transform"
			>
				<Image
					src="/images/placeholders/marble-floor-PLACEHOLDER.svg"
					alt=""
					fill
					sizes="100vw"
					className="object-cover"
				/>
			</div>

			<h2
				data-museum="colonnade-title"
				id="colonnade-title"
				className="relative z-10 mb-[2vh] text-center font-condensed text-[clamp(1.6rem,4.2vmin,3.4rem)] font-semibold uppercase leading-none tracking-[0.02em] text-archive-ink/45"
			>
				Featured projects
			</h2>

			{/* Layer 4 — the colonnade itself. */}
			<div
				data-museum="colonnade"
				className="relative grid h-[58vh] place-items-center will-change-transform [perspective-origin:50%_58%] [perspective:120vmin] [transform-style:preserve-3d]"
			>
				{exhibits.map((exhibit, index) => (
					<button
						key={exhibit.href + exhibit.title}
						type="button"
						data-museum="plinth"
						data-index={index}
						aria-label={`Show ${exhibit.title}`}
						aria-current={index === active ? "true" : undefined}
						onClick={() => setActive(index)}
						className="absolute bottom-0 flex w-[22vmin] cursor-pointer flex-col items-center border-0 bg-transparent p-0 [transform-style:preserve-3d]"
					>
						{/* The exhibit, mounted and standing on the stone. */}
						<div className="relative h-[20vmin] w-[22vmin] overflow-hidden border-[0.4vmin] border-archive-ink bg-archive-paper shadow-[0_1.4vmin_2.4vmin_rgba(17,24,32,0.28)]">
							<Image
								src={exhibit.image}
								alt=""
								fill
								sizes="22vmin"
								className="object-cover"
							/>
						</div>

						{/*
						  * PLACEHOLDER plinth: a simple box of stone, but lit like one.
						  * A single left-to-right value ramp across every course reads as
						  * a cylinder under one light; the repeating hairlines are
						  * fluting. Real stone replaces this later.
						  */}
						<div className="h-[1.4vmin] w-[21vmin] bg-[linear-gradient(90deg,#BDB5A2_0%,#FAF9F6_26%,#EDE7DA_58%,#B6AE9B_100%)]" />
						<div className="h-[26vmin] w-[16vmin] bg-[repeating-linear-gradient(90deg,rgba(17,24,32,0.07)_0_0.12vmin,transparent_0.12vmin_2.2vmin),linear-gradient(90deg,#B4AC99_0%,#F6F4EF_24%,#E8E1D2_56%,#C7BFAC_82%,#A79F8D_100%)]" />
						<div className="h-[1.8vmin] w-[19vmin] bg-[linear-gradient(90deg,#B0A895_0%,#F2F0EB_26%,#E0D9CA_60%,#A9A18F_100%)]" />
						{/* Contact shadow, so the stone meets the floor. */}
						<div className="mt-[0.3vmin] h-[1.2vmin] w-[24vmin] rounded-[50%] bg-[radial-gradient(closest-side,rgba(17,24,32,0.34),transparent)]" />
					</button>
				))}
			</div>

			{/* One title, large. The rest of the catalog lives on the exhibit page. */}
			<div className="relative z-10 mt-[3vh] grid place-items-center px-6 text-center">
				<Link
					href={current.href}
					className="group inline-flex items-baseline gap-[0.25em] font-condensed text-[clamp(2rem,8vmin,6rem)] font-bold uppercase leading-[0.92] tracking-[-0.035em] text-archive-ink no-underline"
				>
					{current.title}
					<ArrowUpRight
						aria-hidden="true"
						className="h-[0.5em] w-[0.5em] shrink-0 transition-transform group-hover:-translate-y-[0.06em] group-hover:translate-x-[0.06em]"
					/>
				</Link>

				<div className="mt-[2.2vh] flex items-center gap-6">
					<button
						type="button"
						onClick={() => go(-1)}
						disabled={active === 0}
						aria-label="Previous exhibit"
						className="grid h-11 w-11 place-items-center rounded-full border border-archive-ink/30 text-archive-ink transition-colors hover:border-archive-brass hover:text-archive-brass disabled:opacity-25"
					>
						<ArrowLeft aria-hidden="true" size={18} />
					</button>
					<span aria-live="polite" className="font-catalog text-[0.7rem] font-semibold tracking-[0.18em] text-archive-drafting">
						{String(active + 1).padStart(2, "0")} / {String(exhibits.length).padStart(2, "0")}
					</span>
					<button
						type="button"
						onClick={() => go(1)}
						disabled={active === exhibits.length - 1}
						aria-label="Next exhibit"
						className="grid h-11 w-11 place-items-center rounded-full border border-archive-ink/30 text-archive-ink transition-colors hover:border-archive-brass hover:text-archive-brass disabled:opacity-25"
					>
						<ArrowRight aria-hidden="true" size={18} />
					</button>
				</div>
			</div>
		</section>
	);
}
