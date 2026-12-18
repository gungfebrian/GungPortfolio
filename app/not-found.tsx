import { GfMark } from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
import { ArrowLeft, FolderOpen } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
	return (
		<main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#F0F0F0] px-6 py-16 font-jakarta text-[#121212] antialiased dark:bg-[#000000] dark:text-white">
			{/* Subtle architectural studio radial halo */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.72),transparent_60%)] dark:bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.055),transparent_58%)]"
			/>

			<div className="relative z-10 flex max-w-md flex-col items-center text-center">
				<Link
					href="/"
					aria-label="Gung Febrian home"
					className="inline-flex items-center justify-center rounded-xl p-1 text-[#121212] transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:text-white"
				>
					<GfMark className="h-9 w-16" />
				</Link>

				<p className="mt-7 text-[12px] font-medium uppercase tracking-[0.14em] text-[#666666] dark:text-[#8E8E93]">
					Error 404
				</p>

				<h1 className="mt-2 text-[34px] font-semibold leading-[1.08] tracking-[-0.04em] sm:text-[44px]">
					Page not found.
				</h1>

				<p className="mt-3 text-[15px] leading-relaxed text-[#666666] dark:text-[#9E9E9E]">
					The page or project you requested isn’t here or may have moved.
				</p>

				<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
					<Link
						href="/"
						className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
					>
						<GlassPill
							as="span"
							className="h-11"
							contentClassName="gap-2 px-4 text-[13px] font-medium"
						>
							<ArrowLeft
								className="h-4 w-4"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
							<span>Back home</span>
						</GlassPill>
					</Link>

					<Link
						href="/projects"
						className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
					>
						<GlassPill
							as="span"
							className="h-11"
							contentClassName="gap-2 px-4 text-[13px] font-medium"
						>
							<FolderOpen
								className="h-4 w-4"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
							<span>All projects</span>
						</GlassPill>
					</Link>
				</div>
			</div>
		</main>
	);
}
