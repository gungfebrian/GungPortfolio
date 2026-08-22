/*
 * The owner's frame plates, and where the picture actually goes inside them.
 *
 * These are real gilt frames photographed with a transparent centre, so the
 * artwork has to be positioned into the hole rather than simply bordered. The
 * insets below were measured off the alpha channel — walking out from the centre
 * of each PNG until the first opaque pixel — rather than eyeballed, because the
 * openings are NOT centred and NOT the aspect ratio you would guess.
 *
 * `FrameHorizontal` is the landscape plate, and its opening is 1.563:1, not 3:2.
 * Anything that has to fly into the frame — the register plates in the archive —
 * must use OPENING_RATIO too, or the flight distorts the picture on the way in.
 *
 * If a frame plate is ever re-exported, re-measure it. The measuring snippet is
 * recorded in docs/museum/DECISIONS.md.
 */

export type FramePlate = {
	src: string;
	/** Aspect ratio of the whole PNG, used to reserve its box. */
	plateRatio: string;
	/** Percentage insets from each edge of the PNG to the opening. */
	opening: { left: string; top: string; right: string; bottom: string };
};

/** Landscape gilt frame — the one used for examining a work. */
export const FRAME_HORIZONTAL: FramePlate = {
	src: "/images/Frame/FrameHorizontal.png",
	plateRatio: "1200 / 675",
	opening: { left: "28.17%", top: "22.67%", right: "24.42%", bottom: "23.41%" },
};

/**
 * Portrait gilt frame with a crest — used for the curator's own portrait, which
 * is the only portrait-shaped subject in the building. Its opening is 0.72:1 and
 * the sitter's cut-out is 997×1334 (0.747:1), close enough that `object-cover`
 * crops a few pixels of background rather than any of the figure.
 */
export const FRAME_PORTRAIT: FramePlate = {
	src: "/images/Frame/Frame2.png",
	plateRatio: "736 / 1308",
	opening: { left: "19.43%", top: "28.52%", right: "19.7%", bottom: "23.93%" },
};

/**
 * The aspect ratio of `FRAME_HORIZONTAL`'s opening, as a Tailwind-friendly
 * fraction. Both the examination artwork and the archive register plate use it.
 */
export const OPENING_RATIO = "569 / 364";
