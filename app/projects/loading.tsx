import { SkeletonBlock } from "@/components/portfolio/PortfolioSkeleton";

const PROJECT_CARD_KEYS = [
	{ id: "proj-1", wideOnly: false },
	{ id: "proj-2", wideOnly: false },
	{ id: "proj-3", wideOnly: false },
	{ id: "proj-4", wideOnly: false },
	{ id: "proj-5", wideOnly: false },
	{ id: "proj-6", wideOnly: false },
	{ id: "proj-7", wideOnly: true },
	{ id: "proj-8", wideOnly: true },
] as const;

const FILTER_PILLS = [
	{ id: "filter-all", widthClass: "w-14" },
	{ id: "filter-apple", widthClass: "w-28" },
	{ id: "filter-vision", widthClass: "w-28" },
	{ id: "filter-robotics", widthClass: "w-32" },
	{ id: "filter-web", widthClass: "w-32" },
] as const;

export default function ProjectsLoading() {
	return (
		<main
			aria-busy="true"
			aria-label="Loading projects"
			className="min-h-screen bg-[#F0F0F0] font-jakarta dark:bg-[#000000]"
		>
			<div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-8 lg:px-12 lg:py-10 2xl:max-w-[1680px] 2xl:px-16 min-[1920px]:max-w-[1880px] min-[2400px]:max-w-[2160px]">
				{/* Top Bar */}
				<header className="flex items-center justify-between gap-4">
					<SkeletonBlock className="h-10 w-[124px] rounded-full" />
					<SkeletonBlock className="h-10 w-[76px] rounded-full" />
				</header>

				{/* Title + Search Controls */}
				<section className="mt-10">
					<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
						<div>
							<SkeletonBlock className="h-4 w-64 max-w-full rounded-full" />
							<SkeletonBlock className="mt-2.5 h-10 w-56 rounded-2xl sm:h-12" />
						</div>

						<SkeletonBlock className="h-11 w-full max-w-sm rounded-full" />
					</div>

					{/* 5 Discipline Filter Pills */}
					<div className="mt-6 flex flex-wrap items-center gap-2">
						{FILTER_PILLS.map((pill) => (
							<SkeletonBlock
								key={pill.id}
								className={`h-9 rounded-full ${pill.widthClass}`}
							/>
						))}
					</div>
				</section>

				{/* Archive Grid */}
				<section className="mt-8 pb-20">
					<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8 min-[1920px]:grid-cols-4">
						{PROJECT_CARD_KEYS.map(({ id, wideOnly }) => (
							<div
								key={id}
								className={`flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06] dark:bg-[#121212] dark:ring-white/10 ${
									wideOnly ? "hidden min-[1920px]:flex" : "flex"
								}`}
							>
								<SkeletonBlock className="aspect-[16/10] w-full rounded-none" />

								<div className="flex flex-1 flex-col justify-between p-6">
									<div>
										<div className="flex items-center justify-between gap-2">
											<SkeletonBlock className="h-3.5 w-24 rounded-full" />
											<SkeletonBlock className="h-3.5 w-10 rounded-full" />
										</div>
										<SkeletonBlock className="mt-2.5 h-5 w-3/4 rounded-lg" />
										<div className="mt-2.5 space-y-1.5">
											<SkeletonBlock className="h-4 w-full rounded-full" />
											<SkeletonBlock className="h-4 w-4/5 rounded-full" />
										</div>
									</div>

									<div className="mt-4 flex flex-wrap gap-1.5">
										<SkeletonBlock className="h-5 w-16 rounded-full" />
										<SkeletonBlock className="h-5 w-20 rounded-full" />
										<SkeletonBlock className="h-5 w-14 rounded-full" />
									</div>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}
