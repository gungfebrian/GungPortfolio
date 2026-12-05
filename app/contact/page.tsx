"use client";

import "@/components/portfolio/dousan-glass.css";
import { motion, useReducedMotion } from "framer-motion";
import {
	ArrowLeft,
	ArrowUpRight,
	Check,
	Copy,
	Instagram,
	Mail,
	Moon,
	Sun,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
	GfMark,
	GitHubMark,
	LinkedInMark,
} from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";

const EMAIL = "gunkfebrian@gmail.com";

const SOCIAL_PROFILES = [
	{
		label: "LinkedIn",
		handle: "linkedin.com/in/gungfebrian",
		href: "https://linkedin.com/in/gungfebrian",
		kind: "linkedin" as const,
	},
	{
		label: "GitHub",
		handle: "github.com/gungfebrian",
		href: "https://github.com/gungfebrian",
		kind: "github" as const,
	},
	{
		label: "Instagram",
		handle: "@gunkfebrian",
		href: "https://instagram.com/gunkfebrian",
		kind: "instagram" as const,
	},
];

export default function ContactPage() {
	const reducedMotion = Boolean(useReducedMotion());
	const [isDark, setIsDark] = useState(false);
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		try {
			const stored = window.localStorage.getItem("gung-theme");
			if (stored === "dark") setIsDark(true);
			else if (stored === "light") setIsDark(false);
		} catch {
			// Ignore storage restrictions
		}
	}, []);

	useEffect(() => {
		const bg = isDark ? "#000000" : "#F0F0F0";
		document.documentElement.classList.toggle("dark", isDark);
		document.body.style.backgroundColor = bg;
	}, [isDark]);

	const toggleDark = useCallback(() => {
		setIsDark((prev) => {
			const nextTheme = !prev;
			try {
				window.localStorage.setItem("gung-theme", nextTheme ? "dark" : "light");
			} catch {
				// Ignore storage restrictions
			}
			return nextTheme;
		});
	}, []);

	const handleCopyEmail = useCallback(async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			// Fallback if clipboard API is unavailable
			window.location.href = `mailto:${EMAIL}`;
		}
	}, []);

	return (
		<main
			id="main-content"
			tabIndex={-1}
			className="min-h-screen bg-[#F0F0F0] font-jakarta text-[#121212] transition-colors duration-300 focus:outline-none dark:bg-[#000000] dark:text-white"
		>
			<div className="mx-auto max-w-[880px] px-4 py-6 sm:px-8 lg:py-10">
				{/* Top Bar: Home + Projects + Sliding Sun/Moon Switch */}
				<header className="flex flex-wrap items-center justify-between gap-3">
					<nav
						aria-label="Primary navigation"
						className="flex flex-wrap items-center gap-2.5"
					>
						<GlassPill
							as="a"
							href="/"
							ariaLabel="Back to home"
							className="h-10"
							contentClassName="gap-2 px-3.5 text-[13px] font-medium"
						>
							<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
							<GfMark className="h-4 w-7 shrink-0" />
							<span>Home</span>
						</GlassPill>

						<GlassPill
							as="a"
							href="/projects"
							ariaLabel="Projects"
							className="h-10"
							contentClassName="px-4 text-[13px] font-medium"
						>
							<span>Projects</span>
						</GlassPill>
					</nav>

					<button
						type="button"
						role="switch"
						aria-checked={isDark}
						aria-label={
							isDark ? "Switch to light mode" : "Switch to night mode"
						}
						onClick={toggleDark}
						className="shrink-0 cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
					>
						<GlassPill
							as="span"
							className="h-10 w-[76px]"
							contentClassName="relative h-full w-full p-0"
						>
							<motion.span
								aria-hidden="true"
								className="pointer-events-none absolute left-[5px] top-[5px] z-0 h-[30px] w-[30px] rounded-full bg-white shadow-md"
								initial={false}
								animate={{ x: isDark ? 36 : 0 }}
								transition={
									reducedMotion
										? { duration: 0 }
										: { type: "spring", stiffness: 500, damping: 24 }
								}
							/>
							<span
								aria-hidden="true"
								className={`pointer-events-none absolute left-[5px] top-[5px] z-10 flex h-[30px] w-[30px] items-center justify-center transition-colors duration-200 ${
									isDark ? "text-[#9E9E9E]" : "text-[#121212]"
								}`}
							>
								<Sun
									className="h-3.5 w-3.5"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</span>
							<span
								aria-hidden="true"
								className={`pointer-events-none absolute right-[5px] top-[5px] z-10 flex h-[30px] w-[30px] items-center justify-center transition-colors duration-200 ${
									isDark ? "text-[#121212]" : "text-[#666666]"
								}`}
							>
								<Moon
									className="h-3.5 w-3.5"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</span>
						</GlassPill>
					</button>
				</header>

				{/* Contact Hero */}
				<section className="mt-12 pb-20">
					<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
						Contact
					</p>
					<h1 className="mt-2.5 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#121212] dark:text-white sm:text-[52px]">
						Get in touch.
					</h1>
					<p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-[#555555] dark:text-[#A1A1AA] sm:text-[17px]">
						Open to iOS &amp; macOS engineering roles, applied computer vision
						work, robotics collaborations, and macOS build requests.
					</p>

					{/* Primary Email Card */}
					<div className="mt-10 rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10 sm:p-8">
						<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
							<div className="flex items-center gap-4">
								<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3F3F5] text-[#121212] ring-1 ring-black/[0.05] dark:bg-[#1E1E22] dark:text-white dark:ring-white/10">
									<Mail className="h-5 w-5" aria-hidden="true" />
								</span>
								<div className="min-w-0">
									<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
										Email
									</p>
									<a
										href={`mailto:${EMAIL}`}
										className="mt-0.5 block break-all text-[18px] font-semibold tracking-[-0.02em] text-[#121212] transition-colors hover:text-[#0071E3] dark:text-white dark:hover:text-[#60A5FA] sm:text-[20px]"
									>
										{EMAIL}
									</a>
								</div>
							</div>

							<div className="flex flex-wrap items-center gap-2.5">
								<button
									type="button"
									onClick={handleCopyEmail}
									aria-live="polite"
									className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#F3F3F5] px-4 text-[13px] font-medium text-[#121212] ring-1 ring-black/[0.06] transition-colors hover:bg-[#E8E8EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#1E1E22] dark:text-white dark:ring-white/10 dark:hover:bg-[#27272C]"
								>
									{copied ? (
										<>
											<Check
												className="h-4 w-4 text-[#16A34A] dark:text-[#4ADE80]"
												aria-hidden="true"
											/>
											<span>Copied</span>
										</>
									) : (
										<>
											<Copy className="h-4 w-4" aria-hidden="true" />
											<span>Copy</span>
										</>
									)}
								</button>

								<GlassPill
									as="a"
									href={`mailto:${EMAIL}`}
									tint="green"
									ariaLabel={`Send email to ${EMAIL}`}
									className="h-11"
									contentClassName="gap-1.5 px-5 text-[13px] font-semibold"
								>
									<span>Send Email</span>
									<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
								</GlassPill>
							</div>
						</div>
					</div>

					{/* Profiles List */}
					<div className="mt-5 overflow-hidden rounded-[28px] bg-white ring-1 ring-black/[0.06] dark:bg-[#141416] dark:ring-white/10">
						<ul className="divide-y divide-black/[0.06] dark:divide-white/10">
							{SOCIAL_PROFILES.map((profile) => (
								<li key={profile.href}>
									<a
										href={profile.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`${profile.label}: ${profile.handle} (opens in a new tab)`}
										className="group flex min-h-[76px] items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#F7F7F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0071E3] dark:hover:bg-[#1B1B1F] sm:px-8"
									>
										<span className="flex min-w-0 items-center gap-4">
											<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F3F5] text-[#121212] ring-1 ring-black/[0.05] dark:bg-[#1E1E22] dark:text-white dark:ring-white/10">
												{profile.kind === "linkedin" ? (
													<LinkedInMark className="h-[18px] w-[18px]" />
												) : profile.kind === "github" ? (
													<GitHubMark className="h-[18px] w-[18px]" />
												) : (
													<Instagram
														className="h-[18px] w-[18px]"
														aria-hidden="true"
													/>
												)}
											</span>
											<span className="min-w-0">
												<span className="block text-[15px] font-semibold text-[#121212] transition-colors group-hover:text-[#0071E3] dark:text-white dark:group-hover:text-[#60A5FA]">
													{profile.label}
												</span>
												<span className="block truncate text-[13px] text-[#666666] dark:text-[#9E9E9E]">
													{profile.handle}
												</span>
											</span>
										</span>

										<ArrowUpRight
											className="h-4 w-4 shrink-0 text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#121212] dark:text-[#9E9E9E] dark:group-hover:text-white"
											aria-hidden="true"
										/>
									</a>
								</li>
							))}
						</ul>
					</div>

					{/* Footer */}
					<div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-8 text-[13px] text-[#666666] dark:border-white/10 dark:text-[#9E9E9E]">
						<span>© 2026 Gung Febrian</span>
						<div className="flex items-center gap-5">
							<Link
								href="/projects"
								className="font-medium text-[#121212] hover:text-[#0071E3] dark:text-white dark:hover:text-[#60A5FA]"
							>
								All Projects
							</Link>
							<Link
								href="/"
								className="font-medium text-[#121212] hover:text-[#0071E3] dark:text-white dark:hover:text-[#60A5FA]"
							>
								← Back to portfolio
							</Link>
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}
