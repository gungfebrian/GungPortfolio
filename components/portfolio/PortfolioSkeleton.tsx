import { cn } from "@/lib/utils";

export type SkeletonTone = "default" | "dark" | "studio";

const TONE_SURFACE: Record<SkeletonTone, string> = {
	default: "bg-black/[0.06] dark:bg-white/[0.08]",
	dark: "bg-white/[0.08] dark:bg-white/[0.08]",
	studio: "bg-black/[0.07] dark:bg-white/[0.08]",
};

export function SkeletonBlock({
	className,
	tone = "default",
	shimmer = true,
	as = "div",
}: {
	className?: string;
	tone?: SkeletonTone;
	shimmer?: boolean;
	as?: "div" | "span";
}) {
	const Tag = as;
	return (
		<Tag
			aria-hidden="true"
			data-skeleton-tone={tone}
			className={cn(
				"rounded-xl",
				as === "span" && "block",
				shimmer && "skeleton-shimmer",
				TONE_SURFACE[tone],
				className,
			)}
		/>
	);
}

/**
 * Architectural monochrome clay-bust silhouette centered inside the 3D studio
 * stage. Uses one unified continuous SVG silhouette path (zero alpha-overlap
 * seams at the chin or collar), crisp glasses contour, and a soft elliptical
 * pedestal shadow while WebGL streams (or as a calm static fallback when WebGL
 * is unavailable).
 */
export function BustStageSkeleton({
	staticFallback = false,
	className,
}: {
	staticFallback?: boolean;
	className?: string;
}) {
	return (
		<div
			aria-hidden="true"
			className={cn(
				"pointer-events-none relative flex h-full w-full select-none items-center justify-center overflow-hidden",
				className,
			)}
		>
			{/* Subtle studio key aura behind the sculpture */}
			<span className="pointer-events-none absolute top-[14%] h-44 w-44 rounded-full bg-white/35 blur-3xl dark:bg-white/[0.03]" />

			{/* Unified sculpted bust proportion figure */}
			<div className="relative flex translate-y-2 flex-col items-center justify-end">
				<div
					className={cn(
						"relative h-[204px] w-[184px] sm:h-[224px] sm:w-[204px]",
						!staticFallback && "animate-pulse motion-reduce:animate-none",
					)}
				>
					<svg
						viewBox="0 0 204 224"
						fill="none"
						aria-hidden="true"
						className="h-full w-full text-black/[0.08] dark:text-white/[0.085]"
					>
						<title>Sculpted bust silhouette</title>
						{/* Single continuous head + ears + neck + tapered shoulders path (zero overlap seams) */}
						<path
							d="M102 12C127 12 146 28 148 56C151.5 57.5 154 61.5 154 67C154 73 151.2 77.5 147.2 79C144.4 99.5 133.5 114.5 120 120.8V134.5C120 139.2 123.5 143 128.5 144.2C162 151.8 188 172 192 200C193 207.8 187 214 179 214H25C17 214 11 207.8 12 200C16 172 42 151.8 75.5 144.2C80.5 143 84 139.2 84 134.5V120.8C70.5 114.5 59.6 99.5 56.8 79C52.8 77.5 50 73 50 67C50 61.5 52.5 57.5 56 56C58 28 77 12 102 12Z"
							fill="currentColor"
						/>
						{/* Subtle sculpted hair crown contour */}
						<path
							d="M62 49C64.5 26 80 15 102 15C124 15 139.5 26 142 49C131 40 118 36 102 36C86 36 73 40 62 49Z"
							fill="currentColor"
							opacity="0.55"
						/>
						{/* Crisp rounded-rectangular eyeglasses contour */}
						<g className="text-black/[0.17] dark:text-white/[0.18]">
							<rect
								x="66"
								y="62"
								width="29"
								height="20"
								rx="6.5"
								fill="currentColor"
								fillOpacity="0.12"
								stroke="currentColor"
								strokeWidth="2.1"
							/>
							<rect
								x="109"
								y="62"
								width="29"
								height="20"
								rx="6.5"
								fill="currentColor"
								fillOpacity="0.12"
								stroke="currentColor"
								strokeWidth="2.1"
							/>
							<path
								d="M95 70.5C98.2 68.5 105.8 68.5 109 70.5"
								stroke="currentColor"
								strokeWidth="2.1"
								strokeLinecap="round"
							/>
							<path
								d="M58 69H66M138 69H146"
								stroke="currentColor"
								strokeWidth="1.8"
								strokeLinecap="round"
								opacity="0.7"
							/>
						</g>
					</svg>
				</div>

				{/* Soft elliptical pedestal contact shadow */}
				<span className="mt-1.5 block h-[14px] w-[156px] rounded-full bg-black/[0.11] blur-[6px] dark:bg-black/55 sm:w-[174px]" />
			</div>
		</div>
	);
}

/**
 * Clean monochrome internal hardware-screen placeholder rendered strictly with
 * phrasing elements (`<span>`) so it stays valid HTML inside `<button>` Bento
 * cards. Mirrors subtle Apple-style chrome lines inside the bezel aperture so
 * screens never flash blank while poster or video decodes.
 */
export function DeviceScreenSkeleton({
	tone = "dark",
	variant = "iphone-portrait",
	visible = true,
	className,
}: {
	tone?: "dark" | "light";
	variant?: "mac" | "iphone-portrait" | "iphone-landscape";
	visible?: boolean;
	className?: string;
}) {
	const isDarkTone = tone === "dark";
	const stageBg = isDarkTone ? "bg-[#0E0F12]" : "bg-[#FAF8F4]";
	const barSurface = isDarkTone
		? "bg-white/[0.08] dark:bg-white/[0.08]"
		: "bg-black/[0.065] dark:bg-black/[0.065]";
	const softSurface = isDarkTone
		? "bg-white/[0.05] dark:bg-white/[0.05]"
		: "bg-black/[0.04] dark:bg-black/[0.04]";
	const hairline = isDarkTone ? "border-white/[0.07]" : "border-black/[0.06]";
	const shimmerClass = visible ? "skeleton-shimmer" : undefined;

	return (
		<span
			aria-hidden="true"
			data-skeleton-tone={tone}
			className={cn(
				"pointer-events-none absolute inset-0 z-0 flex flex-col overflow-hidden transition-opacity duration-300",
				stageBg,
				visible ? "opacity-100" : "opacity-0",
				className,
			)}
		>
			{variant === "mac" ? (
				<>
					{/* Subtle macOS monochrome menu strip */}
					<span
						className={cn(
							"flex h-[7%] w-full shrink-0 items-center justify-between border-b px-[4%]",
							hairline,
						)}
					>
						<span className="flex items-center gap-[6px]">
							<span
								className={cn(
									"block h-[6px] w-[26px] rounded-full",
									barSurface,
									shimmerClass,
								)}
							/>
							<span
								className={cn(
									"block h-[6px] w-[18px] rounded-full",
									softSurface,
								)}
							/>
						</span>
						<span
							className={cn("block h-[6px] w-[32px] rounded-full", softSurface)}
						/>
					</span>

					{/* Split sidebar + primary workspace well */}
					<span className="flex flex-1 gap-[3%] p-[3.5%]">
						<span className="flex w-[22%] flex-col gap-[8%]">
							<span
								className={cn(
									"block h-[10%] w-[72%] rounded-md",
									barSurface,
									shimmerClass,
								)}
							/>
							<span
								className={cn(
									"block h-[7%] w-[88%] rounded-full",
									softSurface,
									shimmerClass,
								)}
							/>
							<span
								className={cn(
									"block h-[7%] w-[64%] rounded-full",
									softSurface,
									shimmerClass,
								)}
							/>
							<span
								className={cn(
									"block h-[7%] w-[78%] rounded-full",
									softSurface,
									shimmerClass,
								)}
							/>
						</span>

						<span className="flex flex-1 flex-col gap-[6%]">
							<span className="grid h-[26%] grid-cols-2 gap-[4%]">
								<span
									className={cn(
										"block h-full w-full rounded-lg",
										barSurface,
										shimmerClass,
									)}
								/>
								<span
									className={cn(
										"block h-full w-full rounded-lg",
										softSurface,
										shimmerClass,
									)}
								/>
							</span>
							<span
								className={cn(
									"block flex-1 rounded-xl",
									barSurface,
									shimmerClass,
								)}
							/>
						</span>
					</span>
				</>
			) : variant === "iphone-landscape" ? (
				<span className="relative flex h-full w-full items-center gap-[4%] px-[5%] py-[6%]">
					{/* Subtle left-edge Dynamic Island pill */}
					<span
						className={cn(
							"block h-[30%] w-[2.4%] shrink-0 rounded-full",
							barSurface,
						)}
					/>
					<span
						className={cn(
							"block h-full flex-1 rounded-2xl",
							barSurface,
							shimmerClass,
						)}
					/>
					<span className="flex h-full w-[26%] flex-col justify-between py-[4%]">
						<span
							className={cn(
								"block h-[16%] w-[75%] rounded-full",
								barSurface,
								shimmerClass,
							)}
						/>
						<span
							className={cn(
								"block h-[42%] w-full rounded-xl",
								softSurface,
								shimmerClass,
							)}
						/>
						<span
							className={cn(
								"block h-[16%] w-[88%] rounded-full",
								barSurface,
								shimmerClass,
							)}
						/>
					</span>
					<span
						className={cn(
							"absolute bottom-[3.5%] left-1/2 block h-[3px] w-[24%] -translate-x-1/2 rounded-full",
							softSurface,
						)}
					/>
				</span>
			) : (
				<span className="flex h-full w-full flex-col px-[8%] pb-[6%] pt-[5%]">
					{/* Subtle top Dynamic Island capsule */}
					<span
						className={cn(
							"mx-auto block h-[3.2%] w-[30%] rounded-full",
							barSurface,
						)}
					/>
					{/* Navigation title line */}
					<span
						className={cn(
							"mt-[12%] block h-[4.5%] w-[56%] rounded-full",
							barSurface,
							shimmerClass,
						)}
					/>
					{/* Primary app stage card */}
					<span
						className={cn(
							"mt-[8%] block h-[40%] w-full rounded-2xl",
							barSurface,
							shimmerClass,
						)}
					/>
					{/* Secondary metric / list bars */}
					<span
						className={cn(
							"mt-[8%] block h-[10%] w-full rounded-xl",
							softSurface,
							shimmerClass,
						)}
					/>
					<span
						className={cn(
							"mt-[4.5%] block h-[10%] w-[82%] rounded-xl",
							softSurface,
							shimmerClass,
						)}
					/>
					{/* Bottom tab bar pill */}
					<span
						className={cn(
							"mx-auto mt-auto block h-[6%] w-[76%] rounded-full",
							barSurface,
							shimmerClass,
						)}
					/>
				</span>
			)}
		</span>
	);
}

/**
 * Smooth shimmer overlay for image/video media wells. Disables shimmer and
 * fades out cleanly once loaded (`opacity-0 pointer-events-none`). Uses
 * `<span>` so it remains valid inside `<button>` cards.
 */
export function MediaWellSkeleton({
	loaded,
	tone = "default",
	className,
}: {
	loaded: boolean;
	tone?: SkeletonTone;
	className?: string;
}) {
	return (
		<span
			aria-hidden="true"
			data-skeleton-tone={tone}
			className={cn(
				"pointer-events-none absolute inset-0 z-10 block transition-opacity duration-300",
				!loaded && "skeleton-shimmer",
				TONE_SURFACE[tone],
				loaded ? "opacity-0" : "opacity-100",
				className,
			)}
		/>
	);
}

/**
 * Exact full-bleed skeleton matching `ProjectSheet` coordinates (`z-[300]`,
 * top floating `h-11` pills, `max-w-[980px] pt-24`, grand `aspect-[16/10]`
 * showcase well, and case-study detail lines) used as the `next/dynamic`
 * loading fallback with zero CLS.
 */
export function ProjectSheetSkeleton() {
	return (
		<div
			role="status"
			aria-label="Loading case study"
			className="fixed inset-0 z-[300] overflow-hidden bg-white font-jakarta dark:bg-[#0A0A0A]"
		>
			{/* Floating Top-Left Index Badge + More Pill */}
			<div className="fixed left-4 top-6 z-[320] flex items-center gap-2.5 sm:left-8 sm:top-8">
				<SkeletonBlock className="h-11 w-[74px] rounded-full" />
				<SkeletonBlock className="h-11 w-[84px] rounded-full" />
			</div>

			{/* Floating Top-Right Theme Switch + Close Pill */}
			<div className="fixed right-4 top-6 z-[320] flex items-center gap-2.5 sm:right-8 sm:top-8">
				<SkeletonBlock className="h-11 w-[78px] rounded-full" />
				<SkeletonBlock className="h-11 w-11 rounded-full" />
			</div>

			{/* Floating Bottom-Right Prev / Next Pills */}
			<div className="fixed bottom-6 right-4 z-[320] flex items-center gap-3 sm:bottom-8 sm:right-8">
				<SkeletonBlock className="h-12 w-12 rounded-full" />
				<SkeletonBlock className="h-12 w-12 rounded-full" />
			</div>

			{/* Scrollable Case Study Content Skeleton */}
			<div className="h-full overflow-y-auto px-4 pb-24 pt-24 sm:px-8">
				<div className="mx-auto max-w-[980px]">
					<div className="flex flex-wrap items-start justify-between gap-4">
						<div className="min-w-0 flex-1">
							<SkeletonBlock className="h-4 w-44 rounded-full" />
							<SkeletonBlock className="mt-3 h-10 w-3/4 max-w-[460px] rounded-2xl sm:h-12" />
						</div>
						<SkeletonBlock className="mt-2 h-9 w-24 shrink-0 rounded-full" />
					</div>

					<div className="mt-4 max-w-[66ch] space-y-2.5">
						<SkeletonBlock className="h-4 w-full rounded-full" />
						<SkeletonBlock className="h-4 w-4/5 rounded-full" />
					</div>

					{/* Grand Visual Showcase Well */}
					<SkeletonBlock className="mt-10 aspect-[16/10] w-full rounded-[28px]" />

					<div className="mt-5 flex flex-col items-center gap-3.5">
						<SkeletonBlock className="h-11 w-64 rounded-full" />
						<SkeletonBlock className="h-3.5 w-72 max-w-full rounded-full" />
					</div>

					{/* Action Pills */}
					<div className="mt-8 flex flex-wrap gap-3">
						<SkeletonBlock className="h-12 w-36 rounded-full" />
						<SkeletonBlock className="h-12 w-32 rounded-full" />
					</div>

					{/* Detail Lines */}
					<div className="mt-8 border-t border-black/10 pt-8 dark:border-white/10">
						<SkeletonBlock className="h-3.5 w-28 rounded-full" />
						<div className="mt-4 space-y-3">
							<SkeletonBlock className="h-4 w-full rounded-full" />
							<SkeletonBlock className="h-4 w-11/12 rounded-full" />
							<SkeletonBlock className="h-4 w-5/6 rounded-full" />
							<SkeletonBlock className="h-4 w-3/4 rounded-full" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
