"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

/*
 * Why the museum did not feel smooth until now.
 *
 * Every chapter was already scrubbed by GSAP, but a scrubbed timeline can only
 * be as smooth as the scroll position driving it, and a native wheel scroll
 * arrives in coarse steps. The animation was landing on those steps, so a
 * camera push that is mathematically continuous still read as chunky.
 *
 * ScrollSmoother puts a real eased value between the wheel and the scroll
 * position, so ScrollTrigger reads a continuous number and every pin, scrub, and
 * parallax layer in the site inherits the smoothing at once.
 *
 * Two constraints this imposes on the page:
 *   1. `position: fixed` elements must live OUTSIDE `#smooth-content`, because
 *      the content wrapper is transformed and a transform creates a containing
 *      block for fixed children. Site chrome is rendered as a sibling.
 *   2. Reduced motion gets no smoother at all — the browser's own scrolling is
 *      the accessible behaviour, and wrapping it would override that.
 */

export function SmoothScroll({ children }: { children: ReactNode }) {
	useGSAP(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const smoother = ScrollSmoother.create({
			wrapper: "#smooth-wrapper",
			content: "#smooth-content",
			// About a fifth of a second of catch-up: enough to take the steps off
			// the wheel without the page feeling like it is sliding on ice.
			smooth: 1.1,
			// Touch devices already scroll smoothly and expect their own inertia.
			smoothTouch: 0,
			normalizeScroll: true,
			ignoreMobileResize: true,
		});

		return () => smoother.kill();
	});

	return (
		<div id="smooth-wrapper">
			<div id="smooth-content">{children}</div>
		</div>
	);
}
