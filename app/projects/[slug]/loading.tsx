import { SkeletonBlock } from "@/components/portfolio/PortfolioSkeleton";

export default function ProjectDetailLoading() {
	return (
		<main
			aria-busy="true"
			aria-label="Loading project documentation"
			className="min-h-screen bg-white font-jakarta dark:bg-[#0A0A0A]"
		>
			<div className="mx-auto w-full max-w-[980px] px-4 py-6 sm:px-8 lg:py-10 2xl:max-w-[1160px]">
				{/* Top Bar */}
				<header className="flex flex-wrap items-center justify-between gap-3">
					<div className="flex flex-wrap items-center gap-2.5">
						<SkeletonBlock className="h-10 w-[124px] rounded-full" />
						<SkeletonBlock className="h-10 w-[108px] rounded-full" />
					</div>
					<SkeletonBlock className="h-10 w-[76px] rounded-full" />
				</header>

				{/* Hero Header + Showcase + MDX Skeleton */}
				<article className="mt-10 pb-20">
					<header>
						<div className="flex flex-wrap items-start justify-between gap-4">
							<div className="min-w-0 flex-1">
								<SkeletonBlock className="h-4 w-56 max-w-full rounded-full" />
								<SkeletonBlock className="mt-2.5 h-10 w-3/4 max-w-[480px] rounded-2xl sm:h-14" />
							</div>
							<SkeletonBlock className="mt-2 h-9 w-24 shrink-0 rounded-full" />
						</div>

						<div className="mt-4 max-w-[66ch] space-y-2.5">
							<SkeletonBlock className="h-4 w-full rounded-full" />
							<SkeletonBlock className="h-4 w-4/5 rounded-full" />
						</div>

						<div className="mt-5 flex flex-wrap gap-2">
							<SkeletonBlock className="h-6 w-20 rounded-full" />
							<SkeletonBlock className="h-6 w-24 rounded-full" />
							<SkeletonBlock className="h-6 w-16 rounded-full" />
							<SkeletonBlock className="h-6 w-24 rounded-full" />
						</div>

						<div className="mt-7 flex flex-wrap gap-3">
							<SkeletonBlock className="h-11 w-36 rounded-full" />
							<SkeletonBlock className="h-11 w-32 rounded-full" />
						</div>
					</header>

					{/* Grand Visual Showcase Well */}
					<section className="mt-9">
						<SkeletonBlock className="min-h-[340px] w-full rounded-[28px] sm:min-h-[540px]" />
					</section>

					{/* MDX Documentation Text Bars */}
					<section className="mt-10 border-t border-black/[0.08] pt-8 dark:border-white/10">
						<SkeletonBlock className="mb-6 h-3.5 w-44 rounded-full" />
						<SkeletonBlock className="h-6 w-52 rounded-lg" />
						<div className="mt-4 space-y-3">
							<SkeletonBlock className="h-4 w-full rounded-full" />
							<SkeletonBlock className="h-4 w-11/12 rounded-full" />
							<SkeletonBlock className="h-4 w-5/6 rounded-full" />
							<SkeletonBlock className="h-4 w-full rounded-full" />
							<SkeletonBlock className="h-4 w-3/4 rounded-full" />
						</div>
					</section>
				</article>
			</div>
		</main>
	);
}
