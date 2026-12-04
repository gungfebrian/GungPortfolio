"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import type React from "react";
import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { GlassPill } from "./GlassPill";
import "./dousan-glass.css";

/* -------------------------------------------------------------------------- */
/* 1. DarkModeCard                                                            */
/* -------------------------------------------------------------------------- */

export function DarkModeCard({
	isDark,
	onToggle,
}: {
	isDark: boolean;
	onToggle: () => void;
}) {
	const reducedMotion = useReducedMotion();
	const cardRef = useRef<HTMLButtonElement>(null);

	const handleMouseMove = useCallback(
		(event: React.MouseEvent<HTMLButtonElement>) => {
			const el = cardRef.current;
			if (!el) return;
			const rect = el.getBoundingClientRect();
			el.style.setProperty("--fx", `${event.clientX - rect.left}px`);
			el.style.setProperty("--fy", `${event.clientY - rect.top}px`);
		},
		[],
	);

	return (
		<button
			ref={cardRef}
			type="button"
			role="switch"
			aria-checked={isDark}
			onClick={onToggle}
			onMouseMove={handleMouseMove}
			className="group relative flex h-full min-h-[128px] w-full cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-3xl bg-white p-6 text-left font-jakarta transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#161616] lg:rounded-[32px]"
		>
			{isDark && (
				<span
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100",
						reducedMotion
							? "transition-none"
							: "transition-opacity duration-300",
					)}
					style={{
						background:
							"radial-gradient(circle 96px at var(--fx, 50%) var(--fy, 50%), rgba(255, 250, 200, 0.22) 0%, rgba(255, 250, 200, 0.05) 60%, transparent 100%)",
					}}
				/>
			)}

			<span className="relative z-10 text-[18px] font-semibold tracking-[-0.02em] text-[#121212] dark:text-white sm:text-[20px]">
				Night Mode
			</span>

			<GlassPill
				as="div"
				className="relative z-10 h-12 w-[88px] shrink-0"
				contentClassName="relative h-full w-full p-0"
			>
				<motion.span
					aria-hidden="true"
					className="pointer-events-none absolute left-1.5 top-1.5 z-0 h-9 w-9 rounded-full bg-white shadow-md"
					initial={false}
					animate={{ x: isDark ? 40 : 0 }}
					transition={
						reducedMotion
							? { duration: 0 }
							: { type: "spring", stiffness: 500, damping: 24 }
					}
				/>
				<span
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute left-1.5 top-1.5 z-10 flex h-9 w-9 items-center justify-center transition-colors duration-200",
						isDark ? "text-[#9E9E9E]" : "text-[#121212]",
					)}
				>
					<Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
				</span>
				<span
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute right-1.5 top-1.5 z-10 flex h-9 w-9 items-center justify-center transition-colors duration-200",
						isDark ? "text-[#121212]" : "text-[#666666]",
					)}
				>
					<Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
				</span>
			</GlassPill>
		</button>
	);
}

/* -------------------------------------------------------------------------- */
/* 2. BottomViewportBlur                                                      */
/* -------------------------------------------------------------------------- */

export function BottomViewportBlur() {
	return (
		<div className="bottom-gradient-blur" aria-hidden="true">
			<div />
			<div />
			<div />
			<div />
			<div />
		</div>
	);
}
