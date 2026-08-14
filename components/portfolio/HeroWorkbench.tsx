"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function HeroWorkbench() {
	const rootRef = useRef<HTMLElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const dragOrigin = useRef({ x: 0, y: 0, pointerX: 0, pointerY: 0 });
	const xTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
	const yTo = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

	useGSAP(
		(context, contextSafe) => {
			gsap.registerPlugin(ScrollTrigger);
			const media = gsap.matchMedia();

			media.add(
				{
					desktop: "(min-width: 900px)",
					reduceMotion: "(prefers-reduced-motion: reduce)",
				},
				(mediaContext) => {
					const { desktop, reduceMotion } = mediaContext.conditions as {
						desktop: boolean;
						reduceMotion: boolean;
					};

					if (!reduceMotion) {
						const intro = gsap.timeline({
							defaults: { duration: 0.9, ease: "power3.out" },
							scrollTrigger: {
								trigger: rootRef.current,
								start: "top 78%",
								once: true,
							},
						});
						intro
							.from(".hero-word", { yPercent: 115, autoAlpha: 0, stagger: 0.08 })
							.from(".workbench-stage", { scale: 0.88, autoAlpha: 0 }, "<0.15")
							.from(".floating-specimen", { y: 28, autoAlpha: 0, stagger: 0.08 }, "<0.1")
							.from(".tech-note", { autoAlpha: 0, x: -10, stagger: 0.05 }, "<0.2");

						if (desktop) {
							gsap.to(".workbench-stage", {
								y: -34,
								ease: "none",
								scrollTrigger: {
									trigger: rootRef.current,
									start: "top top",
									end: "bottom top",
									scrub: 0.8,
								},
							});
						}
					}
				},
			);

			xTo.current = gsap.quickTo(stageRef.current, "x", {
				duration: 0.28,
				ease: "power3.out",
			});
			yTo.current = gsap.quickTo(stageRef.current, "y", {
				duration: 0.28,
				ease: "power3.out",
			});

			const resetStage = () => {
				xTo.current?.(0);
				yTo.current?.(0);
				stageRef.current?.classList.remove("is-dragging");
			};
			const release = contextSafe?.(resetStage) ?? resetStage;

			return () => {
				media.revert();
				release();
			};
		},
		{ scope: rootRef },
	);

	const beginDrag = (event: React.PointerEvent<HTMLDivElement>) => {
		if (window.matchMedia("(max-width: 899px)").matches) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		dragOrigin.current = {
			x: Number(gsap.getProperty(stageRef.current, "x")) || 0,
			y: Number(gsap.getProperty(stageRef.current, "y")) || 0,
			pointerX: event.clientX,
			pointerY: event.clientY,
		};
		stageRef.current?.classList.add("is-dragging");
	};

	const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
		if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
		const nextX = dragOrigin.current.x + event.clientX - dragOrigin.current.pointerX;
		const nextY = dragOrigin.current.y + event.clientY - dragOrigin.current.pointerY;
		xTo.current?.(gsap.utils.clamp(-120, 120, nextX));
		yTo.current?.(gsap.utils.clamp(-70, 70, nextY));
	};

	const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
		if (event.currentTarget.hasPointerCapture(event.pointerId)) {
			event.currentTarget.releasePointerCapture(event.pointerId);
		}
		xTo.current?.(0);
		yTo.current?.(0);
		stageRef.current?.classList.remove("is-dragging");
	};

	return (
		<section ref={rootRef} className="portfolio-hero" aria-label="I build systems that see, think, and move">
			<header className="chapter-two-catalog">
				<span>Collection B / Applied systems</span>
				<strong>Archive tray 01</strong>
			</header>
			<h2 className="hero-copy hero-copy-left" id="home-title">
				<span className="hero-line-mask"><span className="hero-word">I build</span></span>
				<span className="hero-line-mask"><span className="hero-word">systems</span></span>
			</h2>
			<div className="hero-copy hero-copy-see">
				<div className="hero-line-mask"><span className="hero-word">that see,</span></div>
			</div>
			<div className="hero-copy hero-copy-think">
				<div className="hero-line-mask"><span className="hero-word">think,</span></div>
			</div>
			<div className="hero-copy hero-copy-move">
				<div className="hero-line-mask"><span className="hero-word">and move.</span></div>
			</div>

			<div className="tech-note note-drag">Drag anywhere</div>
			<div className="tech-note note-feature">Feature<br />matching</div>
			<div className="tech-note note-identity">Identity<br />#ST-2317</div>
			<div className="tech-note note-control">Embedded<br />control loop</div>
			<div className="tech-note note-state">State machine<br />trace</div>

			<div className="floating-specimen specimen-top" aria-hidden="true">
				<Image src="/images/projects/graph.png" alt="" fill sizes="180px" />
			</div>
			<div className="floating-specimen specimen-code" aria-hidden="true">
				<Image src="/images/projects/detect.png" alt="" fill sizes="170px" />
			</div>
			<div className="floating-specimen specimen-robot" aria-hidden="true">
				<Image src="/images/projects/ROVER2.png" alt="" fill sizes="150px" />
			</div>
			<div className="floating-specimen specimen-board" aria-hidden="true">
				<Image src="/images/projects/sentinel.jpg" alt="" fill sizes="160px" />
			</div>

			<div
				ref={stageRef}
				className="workbench-stage"
				onPointerDown={beginDrag}
				onPointerMove={moveDrag}
				onPointerUp={endDrag}
				onPointerCancel={endDrag}
			>
				<div className="workbench-stage-header">
					<div>
						<Link href="/projects/sea-turtle-photo-id">Sea Turtle Photo-ID</Link>
						<p>Computer Vision</p>
					</div>
					<span>Python · PyTorch · OpenCV</span>
				</div>
				<div className="workbench-media">
					<Image
						src="/images/projects/turtle-contact-sheet.png"
						alt="Three sea turtle photographs used for individual identification experiments"
						fill
						priority
						sizes="(max-width: 899px) 92vw, 560px"
					/>
				</div>
				<div className="workbench-drag-label">Drag to explore the work</div>
			</div>
		</section>
	);
}
