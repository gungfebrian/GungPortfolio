import {
	BustStageSkeleton,
	SkeletonBlock,
} from "@/components/portfolio/PortfolioSkeleton";

const EXPERIENCE_ROW_KEYS = ["exp-1", "exp-2", "exp-3"] as const;

export default function HomeLoading() {
	return (
		<main
			aria-busy="true"
			aria-label="Loading portfolio"
			className="min-h-svh overflow-x-clip bg-[#F0F0F0] font-jakarta antialiased dark:bg-[#000000]"
		>
			{/* Mobile Header (< lg) */}
			<div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 pb-2 pt-5 sm:px-8 lg:hidden 2xl:max-w-[1680px] min-[1920px]:max-w-[1880px] min-[2400px]:max-w-[2160px]">
				<SkeletonBlock className="h-10 w-36 rounded-full" />
				<SkeletonBlock className="h-10 w-10 rounded-full" />
			</div>

			{/* Asymmetric 12-Column Editorial Bento Skeleton */}
			<section className="mx-auto w-full max-w-[1440px] px-4 pt-4 sm:px-8 lg:px-12 lg:pt-10 2xl:max-w-[1680px] 2xl:px-16 min-[1920px]:max-w-[1880px] min-[2400px]:max-w-[2160px]">
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 2xl:gap-9">
					{/* ROW 1 — Hero (7) + 3D Bust Card (5) */}
					<div className="flex flex-col justify-between px-1 py-2 lg:col-span-7 lg:px-2 lg:py-4">
						{/* Desktop Top Strip */}
						<div className="hidden items-center justify-between gap-3 lg:flex">
							<div className="flex items-center gap-2.5">
								<SkeletonBlock className="h-10 w-[168px] rounded-full" />
								<SkeletonBlock className="h-10 w-[166px] rounded-full" />
							</div>
							<SkeletonBlock className="h-10 w-[76px] rounded-full" />
						</div>

						{/* Center Hero Display Bars */}
						<div className="my-5 space-y-2.5 lg:my-8">
							<SkeletonBlock className="h-10 w-[58%] max-w-[340px] rounded-2xl sm:h-12 xl:h-14 2xl:h-16 2xl:max-w-[400px] min-[1920px]:h-[72px]" />
							<SkeletonBlock className="h-10 w-[76%] max-w-[440px] rounded-2xl sm:h-12 xl:h-14 2xl:h-16 2xl:max-w-[520px] min-[1920px]:h-[72px]" />
							<SkeletonBlock className="h-10 w-[68%] max-w-[400px] rounded-2xl sm:h-12 xl:h-14 2xl:h-16 2xl:max-w-[480px] min-[1920px]:h-[72px]" />
						</div>

						{/* Bottom Proof + Action Strip */}
						<div>
							<div className="mt-6 flex flex-wrap items-center gap-2">
								<SkeletonBlock className="h-7 w-12 rounded-full" />
								<SkeletonBlock className="h-7 w-32 rounded-full" />
								<SkeletonBlock className="h-7 w-40 rounded-full" />
							</div>

							<div className="mt-5 flex flex-wrap items-center gap-2.5">
								<SkeletonBlock className="h-12 w-[132px] rounded-full" />
								<SkeletonBlock className="h-12 w-[144px] rounded-full" />
							</div>

							<SkeletonBlock className="mt-4 h-4 w-64 max-w-full rounded-full" />
						</div>
					</div>

					{/* 3D Bust Studio Card */}
					<div className="relative h-[320px] w-full overflow-hidden rounded-3xl bg-[#D8DDD2] bg-[radial-gradient(circle_at_46%_36%,#EAEBE2_0%,#DCE1D6_68%,#CFD7C9_100%)] ring-1 ring-black/[0.05] dark:bg-[#121514] dark:bg-[radial-gradient(circle_at_50%_40%,#1F2723_0%,#111413_78%,#0C0E0D_100%)] dark:ring-white/10 sm:h-[360px] lg:col-span-5 lg:h-full lg:min-h-[380px] lg:rounded-[32px] 2xl:min-h-[440px] min-[1920px]:min-h-[480px]">
						<BustStageSkeleton />
						<SkeletonBlock
							tone="studio"
							className="absolute right-4 top-4 h-6 w-12 rounded-full"
						/>
					</div>

					{/* ROW 2 — AdaPenyu Always-Dark Card (8) + Press Card (4) */}
					<div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#0E0F12] p-6 ring-1 ring-black/[0.08] dark:bg-[#111215] dark:ring-white/10 lg:col-span-8 lg:rounded-[32px] lg:p-7">
						<SkeletonBlock
							tone="dark"
							className="absolute right-6 top-6 h-7 w-36 rounded-full lg:right-7 lg:top-7"
						/>

						<div className="relative my-1 flex min-h-[300px] w-full flex-1 items-center justify-center pb-2 pt-10 sm:min-h-[364px] sm:pt-8 lg:min-h-[384px] 2xl:min-h-[448px] min-[1920px]:min-h-[490px]">
							<div className="relative flex w-full max-w-[620px] items-end justify-center px-2 2xl:max-w-[760px] min-[1920px]:max-w-[840px]">
								<SkeletonBlock
									tone="dark"
									className="aspect-[1600/978] w-[78%] max-w-[480px] rounded-2xl 2xl:max-w-[580px] min-[1920px]:max-w-[650px]"
								/>
								<SkeletonBlock
									tone="dark"
									className="-ml-10 mb-1 aspect-[680/1400] w-[24%] max-w-[144px] rounded-[26px] 2xl:max-w-[176px] min-[1920px]:max-w-[196px]"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<SkeletonBlock tone="dark" className="h-6 w-32 rounded-lg" />
							<SkeletonBlock
								tone="dark"
								className="h-4 w-64 max-w-full rounded-full"
							/>
						</div>
					</div>

					{/* Press Card */}
					<div className="flex flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#161616] dark:ring-white/10 lg:col-span-4 lg:rounded-[32px] lg:p-7">
						<div className="flex items-center justify-between gap-2">
							<SkeletonBlock className="h-4 w-36 rounded-full" />
							<SkeletonBlock className="h-4 w-10 rounded-full" />
						</div>

						<div className="my-6 space-y-2.5">
							<SkeletonBlock className="h-7 w-[88%] rounded-xl" />
							<SkeletonBlock className="h-7 w-[64%] rounded-xl" />
							<SkeletonBlock className="mt-3 h-4 w-[82%] rounded-full" />
						</div>

						<div className="flex flex-wrap items-center gap-2">
							<SkeletonBlock className="h-8 w-24 rounded-full" />
							<SkeletonBlock className="h-8 w-20 rounded-full" />
							<SkeletonBlock className="h-8 w-24 rounded-full" />
						</div>
					</div>

					{/* ROW 3 & 4 — Dodoro Portrait (4x2) + WordCatch (8) + Botcil (8) */}
					<div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-black/[0.05] dark:bg-[#161616] dark:ring-white/10 lg:col-span-4 lg:row-span-2 lg:rounded-[32px]">
						<SkeletonBlock className="absolute right-6 top-6 h-7 w-24 rounded-full lg:right-7 lg:top-7" />

						<div className="flex w-full flex-1 items-center justify-center pb-2 pt-12 lg:pb-4 lg:pt-14">
							<SkeletonBlock className="aspect-[680/1400] h-[380px] rounded-[36px] sm:h-[420px] lg:h-[510px] 2xl:h-[600px] min-[1920px]:h-[650px]" />
						</div>

						<div className="mt-4 space-y-2">
							<SkeletonBlock className="h-5 w-24 rounded-lg" />
							<SkeletonBlock className="h-4 w-44 rounded-full" />
						</div>
					</div>

					{/* WordCatch Landscape Card */}
					<div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-black/[0.05] dark:bg-[#161616] dark:ring-white/10 lg:col-span-8 lg:rounded-[32px]">
						<SkeletonBlock className="absolute right-6 top-6 h-7 w-32 rounded-full lg:right-7 lg:top-7" />

						<div className="flex min-h-[248px] w-full flex-1 items-center justify-center px-2 pb-2 pt-12 lg:min-h-[268px] lg:px-6 lg:pt-12 2xl:min-h-[316px] min-[1920px]:min-h-[348px]">
							<SkeletonBlock className="aspect-[1400/680] w-full max-w-[490px] rounded-[34px] 2xl:max-w-[580px] min-[1920px]:max-w-[640px]" />
						</div>

						<div className="mt-4 space-y-2">
							<SkeletonBlock className="h-5 w-28 rounded-lg" />
							<SkeletonBlock className="h-4 w-56 max-w-full rounded-full" />
						</div>
					</div>

					{/* Botcil Card */}
					<div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-black/[0.05] dark:bg-[#161616] dark:ring-white/10 lg:col-span-8 lg:rounded-[32px]">
						<SkeletonBlock className="absolute right-8 top-8 z-10 h-7 w-28 rounded-full" />

						<div className="relative flex min-h-[252px] w-full flex-1 items-end justify-center overflow-hidden rounded-2xl bg-[#EAF9FF] px-6 pb-5 pt-14 ring-1 ring-[#9FD8F5] dark:bg-[#0D141E] dark:ring-[#2B3D4F] lg:min-h-[268px] 2xl:min-h-[316px] min-[1920px]:min-h-[348px]">
							<SkeletonBlock className="aspect-[2880/1794] w-[80%] max-w-[430px] rounded-[12px] 2xl:max-w-[520px] min-[1920px]:max-w-[580px]" />
						</div>

						<div className="mt-4 space-y-2">
							<SkeletonBlock className="h-5 w-32 rounded-lg" />
							<SkeletonBlock className="h-4 w-48 rounded-full" />
						</div>
					</div>
				</div>
			</section>

			{/* Show All Projects CTA Strip Skeleton */}
			<div className="mx-auto mt-10 flex w-full max-w-[1440px] justify-center px-4 sm:px-8 lg:mt-12 lg:px-12 2xl:max-w-[1680px] 2xl:px-16 min-[1920px]:max-w-[1880px] min-[2400px]:max-w-[2160px]">
				<SkeletonBlock className="h-12 w-52 rounded-full" />
			</div>

			{/* Experience Directory Skeleton */}
			<section className="mx-auto mt-14 w-full max-w-[1440px] border-t border-black/[0.06] px-4 pb-20 pt-10 dark:border-white/10 sm:px-8 lg:mt-16 lg:px-12 lg:pt-12 2xl:max-w-[1680px] 2xl:px-16 min-[1920px]:max-w-[1880px] min-[2400px]:max-w-[2160px]">
				<SkeletonBlock className="h-9 w-40 rounded-xl" />

				<div className="mt-6 border-t border-black/[0.06] dark:border-white/10">
					{EXPERIENCE_ROW_KEYS.map((key) => (
						<div
							key={key}
							className="grid grid-cols-1 gap-2 border-b border-black/[0.06] py-4 dark:border-white/10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,0.7fr)] lg:items-center lg:gap-6 lg:py-5"
						>
							<div className="flex items-center gap-3">
								<SkeletonBlock className="h-11 w-11 shrink-0 rounded-xl" />
								<div className="space-y-1.5">
									<SkeletonBlock className="h-4 w-40 rounded-full" />
									<SkeletonBlock className="h-3.5 w-32 rounded-full" />
								</div>
							</div>
							<SkeletonBlock className="ml-14 h-4 w-24 rounded-full lg:ml-0" />
							<SkeletonBlock className="ml-14 h-4 w-44 rounded-full lg:ml-0" />
							<SkeletonBlock className="ml-14 h-4 w-28 rounded-full lg:ml-0" />
						</div>
					))}
				</div>
			</section>
		</main>
	);
}
