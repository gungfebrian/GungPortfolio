/*
 * The gallery wall, in one place, in either light.
 *
 * Every room in the museum stands on this — the archive, the exhibit room, the
 * curator's note, the accession desk. It existed as four hand-copied blocks and
 * they had already drifted; one component is also one place to change the wall
 * for the whole building at once.
 *
 * IT IS ONE FLAT COLOUR
 *
 * No ceiling glow, no corner vignette, no gradients, and for now no wall plate.
 * Earlier versions had all three, tuned slightly differently per room, and the
 * result was that no two rooms looked like the same building — the wall got
 * lighter or darker depending on which door you came through. A wall is one
 * surface. If a room needs light, that light belongs to an object in the room,
 * never painted onto the background.
 *
 * The colour is the design token itself, applied flat, so what renders is
 * exactly what `DESIGN_SYSTEM.md` documents. The previous build — the bone wall
 * plate under a 90% obsidian scrim — composited to #1D262D, a desaturated slate
 * 22 points off `archive-obsidian` (#07111A) on every channel, which put the
 * whole site in a grey-blue the anti-pattern list rules out.
 *
 * THE RHYTHM RULE THIS SERVES
 *
 * Contrast in this house is structural, not decorative — so no two rooms in a
 * row share a ground. The museum alternates: bone entrance, obsidian arrival,
 * bone hall, obsidian method, bone curator, obsidian archive, bone reading room,
 * obsidian desk. A building that goes dark and stays dark is not a museum, it is
 * a theme.
 *
 * WHEN THE WALL ART COMES BACK
 *
 * `public/images/Background/bg1.png` is the owner's plate and is currently
 * unused by request. Re-introduce it here and nowhere else, and keep the flat
 * token underneath it so the hue cannot drift again.
 */

type Props = {
	/** Which ground this room stands on. Must differ from the room before it. */
	tone?: "dark" | "light";
	/** `fixed` for scrolling rooms so the wall stays put; `absolute` inside a
	 * single-screen section. */
	anchor?: "fixed" | "absolute";
};

export function GalleryWall({ tone = "dark", anchor = "fixed" }: Props) {
	return (
		<div
			aria-hidden="true"
			className={`pointer-events-none ${anchor} inset-0 -z-10 ${
				tone === "dark" ? "bg-archive-obsidian" : "bg-archive-gallery"
			}`}
		/>
	);
}
