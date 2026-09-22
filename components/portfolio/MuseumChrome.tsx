"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/*
 * The site carries no navigation bar — a gallery does not hang a menu on the
 * wall. What replaces it is the gallery's name at the top and the two places you
 * can actually go, tucked into the corners.
 *
 * The chrome never changes color because it never needs to: `mix-blend-mode:
 * difference` reads dark against the white wall of Chapter 01 and light once the
 * field turns obsidian, with nothing watching the background.
 *
 * The wordmark has always linked home, but a wordmark does not *look* like a way
 * out, and in a room with no menu that leaves a visitor stuck. Away from the
 * entrance it becomes an explicit, arrowed way back.
 */

const CORNER =
	"pointer-events-auto absolute font-catalog text-[0.62rem] font-semibold uppercase leading-none tracking-[0.16em]";

export function MuseumChrome() {
	const pathname = usePathname();
	const atEntrance = pathname === "/";

	return (
		<div className="pointer-events-none fixed inset-0 z-50 mix-blend-difference text-white">
			<a href="#main-content" className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-20 focus:z-10 focus:bg-archive-obsidian focus:px-4 focus:py-3 focus:text-archive-paper focus:outline focus:outline-2 focus:outline-archive-brass">
				Skip to content
			</a>
			<Link
				href="/"
				aria-label={atEntrance ? "Gung Archived Gallery" : "Back to the entrance"}
				aria-current={atEntrance ? "page" : undefined}
				className={`${CORNER} group top-2 left-5 flex min-h-11 items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass sm:top-4 sm:left-7`}
			>
				{atEntrance ? (
					<>
						<span className="max-[359px]:hidden">Gung Archived Gallery</span>
						<span className="hidden max-[359px]:inline">Gung</span>
					</>
				) : (
					<>
						<span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
							←
						</span>
						<span className="border-b border-white/45 pb-[0.2em] hover:border-white">
							Entrance
						</span>
					</>
				)}
			</Link>

			<nav
				aria-label="Primary navigation"
				className={`${CORNER} top-2 right-5 flex gap-5 max-[359px]:gap-3 sm:top-4 sm:right-7`}
			>
				<Link
					href="/projects"
					aria-current={pathname?.startsWith("/projects") ? "page" : undefined}
					className="inline-flex min-h-11 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass hover:text-archive-brass"
				>
					Projects
				</Link>
				<Link
					href="/contact"
					aria-current={pathname === "/contact" ? "page" : undefined}
					className="inline-flex min-h-11 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass hover:text-archive-brass"
				>
					Contact
				</Link>
			</nav>
		</div>
	);
}
