import Link from "next/link";

/*
 * The homepage carries no navigation bar — a gallery does not hang a menu on
 * the wall. What replaces it is the gallery's name at the top and the two
 * places you can actually go, tucked into the bottom corner.
 *
 * The chrome never changes color because it never needs to: `mix-blend-mode:
 * difference` reads dark against the white wall of Chapter 01 and light once
 * the field turns obsidian, with nothing watching the background.
 */

const CORNER =
	"pointer-events-auto absolute font-catalog text-[0.62rem] font-semibold uppercase leading-none tracking-[0.16em]";

export function MuseumChrome() {
	return (
		<div className="pointer-events-none fixed inset-0 z-50 mix-blend-difference text-white">
			<Link href="/" className={`${CORNER} top-5 left-5 sm:top-7 sm:left-7`}>
				Gung Archived Gallery
			</Link>
			<nav
				aria-label="Primary navigation"
				className={`${CORNER} top-5 right-5 flex gap-5 sm:top-7 sm:right-7`}
			>
				<Link href="/projects" className="hover:text-archive-brass">Projects</Link>
				<Link href="/contact" className="hover:text-archive-brass">Contact</Link>
			</nav>
		</div>
	);
}
