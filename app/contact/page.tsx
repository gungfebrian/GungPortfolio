"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Link from "next/link";
import { useRef } from "react";
import { GalleryWall } from "@/components/portfolio/GalleryWall";
import { MuseumChrome } from "@/components/portfolio/MuseumChrome";

gsap.registerPlugin(useGSAP);

/*
 * Accession: the desk where something new enters the collection.
 *
 * This used to be a Framer Motion grid of glowing social cards. It is now the
 * last room of the museum, on the same wall as the archive — a short invitation
 * and the routes to reach the curator, listed as catalog entries rather than
 * buttons.
 *
 * The addresses are real. Nothing here is a placeholder except the wall.
 */

const ROUTES = [
	{
		label: "Email",
		handle: "gunkfebrian@gmail.com",
		href: "mailto:gunkfebrian@gmail.com",
	},
	{
		label: "LinkedIn",
		handle: "gungfebrian",
		href: "https://linkedin.com/in/gungfebrian",
	},
	{
		label: "GitHub",
		handle: "gungfebrian",
		href: "https://github.com/gungfebrian",
	},
	{
		label: "Instagram",
		handle: "@gunkfebrian",
		href: "https://instagram.com/gunkfebrian",
	},
];

export default function ContactPage() {
	const rootRef = useRef<HTMLElement>(null);

	useGSAP(
		() => {
			const media = gsap.matchMedia();
			media.add("(prefers-reduced-motion: no-preference)", () => {
				gsap.from('[data-museum="accession-part"]', {
					autoAlpha: 0,
					y: 26,
					duration: 0.8,
					stagger: 0.08,
					ease: "power3.out",
				});
			});
			return () => media.revert();
		},
		{ scope: rootRef },
	);

	return (
		<>
			<main
				id="main-content"
				tabIndex={-1}
				ref={rootRef}
				className="relative isolate min-h-svh bg-archive-obsidian text-archive-paper focus:outline-none"
			>
				<GalleryWall />

				<div className="mx-auto w-full max-w-[1280px] px-[6vw] pb-[14vh] pt-[15vh] md:px-[4vw]">
					<p
						data-museum="accession-part"
						className="m-0 font-catalog text-[0.66rem] uppercase leading-none tracking-[0.24em] text-archive-brass"
					>
						Accession
					</p>

					<h1
						data-museum="accession-part"
						className="m-0 mt-[2.4vh] max-w-[14ch] font-condensed text-[clamp(3rem,11vw,9rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em]"
					>
						Write to the curator
					</h1>

					<p
						data-museum="accession-part"
						className="mt-[3vh] max-w-[52ch] font-sans text-[clamp(1rem,1.8vmin,1.2rem)] leading-[1.6] text-archive-paper/65"
					>
						If something here is worth building on — a system, a collaboration,
						a problem that needs perceiving, deciding, and acting — this is the
						desk it comes to.
					</p>

					<ul
						data-museum="accession-part"
						className="m-0 mt-[8vh] grid list-none gap-0 border-t border-archive-paper/15 p-0"
					>
						{ROUTES.map((route) => (
							<li key={route.href} className="border-b border-archive-paper/15">
								<a
									href={route.href}
									aria-label={`${route.label}: ${route.handle}${
										route.href.startsWith("mailto:")
											? ""
											: " (opens in a new tab)"
									}`}
									target={
										route.href.startsWith("mailto:") ? undefined : "_blank"
									}
									rel={
										route.href.startsWith("mailto:")
											? undefined
											: "noopener noreferrer"
									}
									className="group flex min-h-11 flex-col gap-[0.6vmin] py-[2.6vmin] no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-archive-brass sm:flex-row sm:items-baseline sm:justify-between"
								>
									<span className="font-catalog text-[0.66rem] uppercase tracking-[0.2em] text-archive-paper/65">
										{route.label}
									</span>
									<span className="min-w-0 break-words font-condensed text-[clamp(1.4rem,4vmin,2.8rem)] font-semibold uppercase leading-[0.96] tracking-[-0.025em] text-archive-paper transition-colors group-hover:text-archive-brass">
										{route.handle}
										<span
											aria-hidden="true"
											className="ml-[0.4em] text-archive-brass"
										>
											↗
										</span>
									</span>
								</a>
							</li>
						))}
					</ul>

					<div className="mt-[10vh] flex flex-wrap gap-[4vmin]">
						<Link
							href="/projects"
							className="inline-flex min-h-11 items-center gap-2 font-catalog text-[0.66rem] uppercase tracking-[0.18em] text-archive-paper/55 no-underline transition-colors hover:text-archive-brass"
						>
							<span aria-hidden="true">←</span> The archive
						</Link>
						<Link
							href="/"
							className="inline-flex min-h-11 items-center gap-2 font-catalog text-[0.66rem] uppercase tracking-[0.18em] text-archive-paper/55 no-underline transition-colors hover:text-archive-brass"
						>
							<span aria-hidden="true">←</span> The entrance
						</Link>
					</div>
				</div>
			</main>
			<MuseumChrome />
		</>
	);
}
