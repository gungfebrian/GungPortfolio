"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";
import { consumeWalkedThroughDoor } from "@/lib/museum-transition";

gsap.registerPlugin(useGSAP);

/*
 * The far side of the doorway.
 *
 * The gateway on the homepage ends with warm light filling the screen and then
 * navigates. This picks that light up on the new route and opens out of it, so
 * crossing between two separate routes reads as one continuous move through a
 * threshold rather than a page swap.
 *
 * The overlay is always rendered and always starts hidden, which matters for two
 * reasons. The server cannot read `sessionStorage`, so deciding whether to
 * render it during the first client pass produced a hydration mismatch — the
 * server sent nothing and the client swapped in a div. And `useGSAP` runs in a
 * layout effect, so turning the overlay opaque there happens before the browser
 * paints: someone who walked through the door never sees a frame of the page
 * underneath, and someone who arrived from a bookmark never sees the light.
 */

export function DoorwayArrival() {
	const overlayRef = useRef<HTMLDivElement>(null);
	// Effects run twice in development StrictMode. The flag is single-use, so
	// the answer is remembered rather than read again on the second pass.
	const walkedThrough = useRef<boolean | null>(null);

	useGSAP(() => {
		if (walkedThrough.current === null) {
			walkedThrough.current = consumeWalkedThroughDoor();
		}
		if (!walkedThrough.current) return;

		gsap.set(overlayRef.current, { autoAlpha: 1 });

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			gsap.set(overlayRef.current, { autoAlpha: 0 });
			return;
		}

		// Stepping out of the light and letting the room resolve: the glare
		// recedes while the page settles the last of the distance.
		gsap.timeline({ defaults: { ease: "power2.out" } })
			.to(overlayRef.current, { autoAlpha: 0, duration: 0.85 })
			.from('[data-museum="archive-part"]', {
				autoAlpha: 0,
				y: 26,
				duration: 0.7,
				stagger: 0.07,
			}, 0.1);
	});

	return (
		<div
			ref={overlayRef}
			aria-hidden="true"
			className="pointer-events-none invisible fixed inset-0 z-[200] bg-[#F7F4EA] opacity-0"
		/>
	);
}
