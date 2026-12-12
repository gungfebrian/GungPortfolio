import { SkeletonBlock } from "@/components/portfolio/PortfolioSkeleton";

const PROFILE_ROW_KEYS = ["profile-1", "profile-2", "profile-3"] as const;

export default function ContactLoading() {
	return (
		<main
			aria-busy="true"
			aria-label="Loading contact page"
			className="min-h-screen bg-[#F0F0F0] font-jakarta dark:bg-[#000000]"
		>
			<div className="mx-auto max-w-[880px] px-4 py-6 sm:px-8 lg:py-10">
				{/* Top Bar */}
				<header className="flex flex-wrap items-center justify-between gap-3">
					<div className="flex flex-wrap items-center gap-2.5">
						<SkeletonBlock className="h-10 w-[124px] rounded-full" />
						<SkeletonBlock className="h-10 w-[92px] rounded-full" />
					</div>
					<SkeletonBlock className="h-10 w-[76px] rounded-full" />
				</header>

				{/* Contact Hero */}
				<section className="mt-12 pb-20">
					<SkeletonBlock className="h-3.5 w-20 rounded-full" />
					<SkeletonBlock className="mt-3 h-10 w-64 rounded-2xl sm:h-14" />
					<div className="mt-4 max-w-[56ch] space-y-2.5">
						<SkeletonBlock className="h-4 w-full rounded-full" />
						<SkeletonBlock className="h-4 w-3/4 rounded-full" />
					</div>

					{/* Primary Email Card */}
					<div className="mt-10 rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-8">
						<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
							<div className="flex items-center gap-4">
								<SkeletonBlock className="h-12 w-12 shrink-0 rounded-2xl" />
								<div className="space-y-2">
									<SkeletonBlock className="h-3.5 w-14 rounded-full" />
									<SkeletonBlock className="h-6 w-52 rounded-lg" />
								</div>
							</div>

							<div className="flex flex-wrap items-center gap-2.5">
								<SkeletonBlock className="h-11 w-24 rounded-full" />
								<SkeletonBlock className="h-11 w-32 rounded-full" />
							</div>
						</div>
					</div>

					{/* 3 Profile Rows */}
					<div className="mt-5 overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10">
						<ul className="divide-y divide-black/[0.06] dark:divide-white/10">
							{PROFILE_ROW_KEYS.map((key) => (
								<li
									key={key}
									className="flex min-h-[76px] items-center justify-between gap-4 px-6 py-4 sm:px-8"
								>
									<div className="flex items-center gap-4">
										<SkeletonBlock className="h-10 w-10 shrink-0 rounded-xl" />
										<div className="space-y-2">
											<SkeletonBlock className="h-4 w-24 rounded-full" />
											<SkeletonBlock className="h-3.5 w-44 rounded-full" />
										</div>
									</div>
									<SkeletonBlock className="h-4 w-4 shrink-0 rounded-full" />
								</li>
							))}
						</ul>
					</div>
				</section>
			</div>
		</main>
	);
}
