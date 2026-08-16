/*
 * Shared between the two halves of the doorway transition: the gateway on the
 * homepage sets this flag immediately before navigating, and the arrival on
 * /projects reads it once and clears it.
 *
 * The flag matters because the two halves live on different routes and cannot
 * pass props to each other. Without it, /projects would open from a flash of
 * light for someone who arrived from a bookmark or a search result, which reads
 * as a bug rather than as a threshold.
 */

export const THROUGH_THE_DOOR = "museum:through-the-door";

/** Called by the gateway just before `router.push`. */
export function markWalkedThroughDoor() {
	try {
		sessionStorage.setItem(THROUGH_THE_DOOR, "1");
	} catch {
		// Private browsing or a blocked storage partition. The arrival simply
		// renders without its opening animation, which is a fine fallback.
	}
}

/** Called once by the arrival. Returns true only for a genuine door crossing. */
export function consumeWalkedThroughDoor() {
	try {
		const walked = sessionStorage.getItem(THROUGH_THE_DOOR) === "1";
		if (walked) sessionStorage.removeItem(THROUGH_THE_DOOR);
		return walked;
	} catch {
		return false;
	}
}
