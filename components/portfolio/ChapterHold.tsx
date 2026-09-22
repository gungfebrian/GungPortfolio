"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * One room at a time.
 *
 * The museum is a sequence of full-screen rooms, and free scrolling meant most
 * of the time you were looking at the bottom half of one and the top half of the
 * next. Half a hall above half a hero is not a view of anything, and it is the
 * single thing that most made the site read as a web page with sections rather
 * than a building with rooms.
 *
 * WHY PINNING AND NOT SNAPPING
 *
 * Snapping was tried first — a global ScrollTrigger with `snap` over the whole
 * page — and it fought ScrollSmoother for the scroll position and yanked the
 * page to the top from anywhere. Two things owning one scroll value do not
 * negotiate. See docs/museum/DECISIONS.md.
 *
 * Pinning does not argue with the smoother, it is the thing the smoother is
 * built to cooperate with. Each room is held at the top of the viewport for a
 * measured distance, so it fills the screen for its whole turn and the next room
 * only begins once this one has finished. The half-and-half state is removed by
 * construction rather than corrected after the fact.
 *
 * WHAT IT DELIBERATELY SKIPS
 *
 * - Chapters that already pin themselves. The entrance runs its own pinned
 *   camera push, and pinning a pin is how you get a room that never lets go.
 *   Mark those with `data-chapter-self-pinned`.
 * - Compact screens, where a pinned room plus a soft keyboard is a trap.
 * - Reduced motion, which gets the plain document.
 *
 * Chapters opt in with `data-chapter`, so re-ordering rooms in `app/page.tsx`
 * needs no change here.
 */

export function ChapterHold() {
	useGSAP(() => {
		const media = gsap.matchMedia();

		/* Query the state to animate in, never the state to skip — a matchMedia
		 * condition that does not match never runs its callback. See DECISIONS.md. */
		media.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
			const rooms = gsap.utils
				.toArray<HTMLElement>("[data-chapter]")
				.filter((room) => !room.hasAttribute("data-chapter-self-pinned"));

			const triggers = rooms.map((room) =>
				ScrollTrigger.create({
					trigger: room,
					start: "top top",
					/*
					 * How long the room holds. Short enough that scrolling still feels
					 * like scrolling, long enough that the room is unambiguously the
					 * only thing on screen before the next one arrives.
					 */
					end: "+=70%",
					pin: true,
					pinSpacing: true,
					anticipatePin: 1,
					invalidateOnRefresh: true,
				}),
			);
			// Pins were created by several React components. Refresh in document
			// order after all layout effects, including downstream chapter pins.
			const refresh = requestAnimationFrame(() => {
				ScrollTrigger.sort();
				ScrollTrigger.refresh();
			});

			return () => {
				cancelAnimationFrame(refresh);
				for (const trigger of triggers) trigger.kill();
			};
		});

		return () => media.revert();
	});

	return null;
}
