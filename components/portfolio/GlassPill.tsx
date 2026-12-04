"use client";

import type React from "react";
import { cn } from "@/lib/utils";
import "./dousan-glass.css";

export type GlassPillProps = {
	as?: "button" | "a" | "div" | "span";
	href?: string;
	target?: string;
	rel?: string;
	type?: "button" | "submit";
	onClick?: React.MouseEventHandler;
	tint?: "default" | "dark" | "green";
	className?: string;
	contentClassName?: string;
	ariaLabel?: string;
	ariaPressed?: boolean;
	children: React.ReactNode;
};

export function GlassPill({
	as = "button",
	href,
	target,
	rel,
	type = "button",
	onClick,
	tint = "default",
	className,
	contentClassName,
	ariaLabel,
	ariaPressed,
	children,
}: GlassPillProps) {
	const isInteractive = as === "button" || as === "a";

	const rootClassName = cn(
		"glass-pill-root font-jakarta",
		tint === "dark" && "glass-pill-dark",
		tint === "green" && "glass-pill-green",
		className,
	);

	const surfaceClassName = cn(
		"glass-pill-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]",
		isInteractive && "cursor-pointer select-none no-underline",
	);

	const resolvedContentClassName = cn("glass-pill-content", contentClassName);

	const handleNonInteractiveKeyDown = (
		event: React.KeyboardEvent<HTMLElement>,
	) => {
		if (!onClick) return;
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			onClick(event as unknown as React.MouseEvent<HTMLElement>);
		}
	};

	if (as === "span") {
		return (
			<span className={rootClassName}>
				<span className="glass-pill-shadow" aria-hidden="true" />
				<span
					onClick={
						onClick as React.MouseEventHandler<HTMLSpanElement> | undefined
					}
					onKeyDown={onClick ? handleNonInteractiveKeyDown : undefined}
					aria-label={ariaLabel}
					className={surfaceClassName}
				>
					<span className={resolvedContentClassName}>{children}</span>
				</span>
			</span>
		);
	}

	if (as === "div") {
		return (
			<div className={rootClassName}>
				<span className="glass-pill-shadow" aria-hidden="true" />
				<div
					onClick={
						onClick as React.MouseEventHandler<HTMLDivElement> | undefined
					}
					onKeyDown={onClick ? handleNonInteractiveKeyDown : undefined}
					aria-label={ariaLabel}
					className={surfaceClassName}
				>
					<div className={resolvedContentClassName}>{children}</div>
				</div>
			</div>
		);
	}

	if (as === "a") {
		const resolvedRel =
			rel ?? (target === "_blank" ? "noopener noreferrer" : undefined);

		return (
			<div className={rootClassName}>
				<span className="glass-pill-shadow" aria-hidden="true" />
				{/* rome-ignore lint/a11y/useValidAnchor: polymorphic GlassPill renders an anchor when callers pass href */}
				<a
					href={href}
					target={target}
					rel={resolvedRel}
					onClick={
						onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined
					}
					aria-label={ariaLabel}
					className={surfaceClassName}
				>
					<span className={resolvedContentClassName}>{children}</span>
				</a>
			</div>
		);
	}

	return (
		<div className={rootClassName}>
			<span className="glass-pill-shadow" aria-hidden="true" />
			<button
				type={type}
				onClick={
					onClick as React.MouseEventHandler<HTMLButtonElement> | undefined
				}
				aria-label={ariaLabel}
				aria-pressed={ariaPressed}
				className={surfaceClassName}
			>
				<span className={resolvedContentClassName}>{children}</span>
			</button>
		</div>
	);
}

export default GlassPill;
