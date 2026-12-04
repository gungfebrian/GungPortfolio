"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { PortfolioMode } from "@/lib/portfolio-content";

/*
 * The museum carries no navigation bar — a gallery does not hang a menu on the
 * wall. What replaces it is the gallery's name at the top and the two places you
 * can actually go, tucked into the corners.
 *
 * The chrome never changes color because it never needs to: `mix-blend-mode:
 * difference` reads dark against the white wall of Chapter 01 and light once the
 * field turns obsidian, with nothing watching the background.
 *
 * In Simple mode on `/`, the chrome renders nothing: desktop Bento carries zero
 * top navbar (identity, links, and Night Mode live natively inside the Bento
 * canvas), and mobile renders its own compact header + floating glass dock
 * inside `SimplePortfolio`. Creative stays owner-only via `/admin` or
 * `/?mode=creative`, which exposes the quiet `← Simple` exit control.
 */

const CORNER =
	"pointer-events-auto absolute font-catalog text-[0.62rem] font-semibold uppercase leading-none tracking-[0.16em]";

type MuseumChromeProps = {
	mode?: PortfolioMode;
	onModeChange?: (mode: PortfolioMode) => void;
};

export function MuseumChrome({ mode, onModeChange }: MuseumChromeProps = {}) {
	const pathname = usePathname();
	const atEntrance = pathname === "/";
	const activeMode: PortfolioMode = mode ?? "creative";

	if (onModeChange && activeMode === "simple") {
		return null;
	}

	return (
		<div className="pointer-events-none fixed inset-0 z-50 mix-blend-difference text-white">
			<a
				href="#main-content"
				className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-20 focus:z-10 focus:bg-archive-obsidian focus:px-4 focus:py-3 focus:text-archive-paper focus:outline focus:outline-2 focus:outline-archive-brass"
			>
				Skip to content
			</a>
			<Link
				href={atEntrance && onModeChange ? "/?mode=creative" : "/"}
				aria-label={
					atEntrance ? "Gung Archived Gallery" : "Back to the entrance"
				}
				aria-current={atEntrance ? "page" : undefined}
				className={`${CORNER} group left-4 top-2 flex min-h-12 items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass sm:left-8 sm:top-4`}
			>
				{atEntrance ? (
					<>
						<span className="max-[359px]:hidden">Gung Archived Gallery</span>
						<span className="hidden max-[359px]:inline">Gung</span>
					</>
				) : (
					<>
						<span
							aria-hidden="true"
							className="transition-transform duration-300 group-hover:-translate-x-1"
						>
							←
						</span>
						<span className="border-b border-white/45 pb-[0.2em] hover:border-white">
							Entrance
						</span>
					</>
				)}
			</Link>

			{onModeChange && (
				<button
					type="button"
					onClick={() => onModeChange("simple")}
					className={`${CORNER} group left-1/2 top-12 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 border-0 bg-transparent px-2 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass sm:top-4`}
				>
					<span
						aria-hidden="true"
						className="transition-transform duration-300 group-hover:-translate-x-1"
					>
						←
					</span>
					<span className="border-b border-white/45 pb-[0.2em] group-hover:border-white">
						Simple
					</span>
				</button>
			)}

			<nav
				aria-label="Primary navigation"
				className={`${CORNER} right-4 top-2 flex gap-4 max-[359px]:gap-3 sm:right-8 sm:top-4 sm:gap-6`}
			>
				<Link
					href="/projects"
					aria-current={pathname?.startsWith("/projects") ? "page" : undefined}
					className="inline-flex min-h-12 items-center hover:text-archive-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass"
				>
					Projects
				</Link>
				<Link
					href="/contact"
					aria-current={pathname === "/contact" ? "page" : undefined}
					className="inline-flex min-h-12 items-center hover:text-archive-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-archive-brass"
				>
					Contact
				</Link>
			</nav>
		</div>
	);
}
