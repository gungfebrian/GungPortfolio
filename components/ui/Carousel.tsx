"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

interface CarouselProps {
	children: React.ReactNode[];
}

const CARD_W = 320;

export const Carousel: React.FC<CarouselProps> = ({ children }) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const activeIndexRef = useRef(0);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const handleScroll = () => {
			const cRect = container.getBoundingClientRect();
			const leftEdge = cRect.left + 24; // 1.5rem padding
			let closest = 0;
			let min = Infinity;

			container.querySelectorAll<HTMLElement>(".carousel-item").forEach((el, i) => {
				const r = el.getBoundingClientRect();
				const dist = Math.abs(r.left - leftEdge);
				if (dist < min) {
					min = dist;
					closest = i;
				}
			});

			if (closest !== activeIndexRef.current) {
				activeIndexRef.current = closest;
				setActiveIndex(closest);
			}
		};

		container.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();
		return () => container.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToIndex = (index: number) => {
		const container = containerRef.current;
		if (!container) return;
		const el = container.querySelectorAll<HTMLElement>(".carousel-item")[index];
		if (!el) return;
		const r = el.getBoundingClientRect();
		const cRect = container.getBoundingClientRect();
		const left = container.scrollLeft + r.left - cRect.left - 24; // align to 1.5rem left edge
		container.scrollTo({ left, behavior: "smooth" });
	};

	return (
		<div className="relative w-full py-6">
			<div
				ref={containerRef}
				className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing items-center gap-5 h-[440px]"
				style={{
					paddingLeft: "1.5rem",
					paddingRight: `max(1.5rem, calc(100% - ${CARD_W}px - 1.5rem))`,
					maskImage: "linear-gradient(to left, transparent 0%, black 18%)",
					WebkitMaskImage: "linear-gradient(to left, transparent 0%, black 18%)",
				}}
			>
				{children.map((child, i) => (
					<motion.div
						key={i}
						className="carousel-item flex-shrink-0 snap-start h-full"
						initial={false}
						animate={{
							scale: i === activeIndex ? 1 : i < activeIndex ? 0.8 : 0.88,
							opacity: i === activeIndex ? 1 : i < activeIndex ? 0 : 0.45,
							filter: i === activeIndex ? "blur(0px)" : i < activeIndex ? "blur(4px)" : "blur(1px)",
						}}
						transition={{ type: "spring", stiffness: 300, damping: 30 }}
						style={{ width: `${CARD_W}px`, transformOrigin: "left center" }}
					>
						{child}
					</motion.div>
				))}
			</div>

			{/* Pagination */}
			<div className="flex justify-center items-center gap-2 mt-4">
				{children.map((_, i) => (
					<motion.button
						key={i}
						onClick={() => scrollToIndex(i)}
						className="h-[3px] rounded-full"
						animate={{
							width: i === activeIndex ? 24 : 6,
							backgroundColor: i === activeIndex ? "#ffffff" : "#3f3f46",
						}}
						transition={{ duration: 0.2 }}
						aria-label={`Go to slide ${i + 1}`}
					/>
				))}
			</div>
		</div>
	);
};
