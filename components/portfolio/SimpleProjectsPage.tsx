"use client";

import "./dousan-glass.css";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Moon, Search, Sun, Wrench, X } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { GfMark } from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
import {
	MediaWellSkeleton,
	ProjectSheetSkeleton,
} from "@/components/portfolio/PortfolioSkeleton";
import {
	type CatalogProject,
	catalogYear,
	primaryDiscipline,
} from "@/lib/archive";

const ProjectSheet = dynamic(
	() =>
		import("@/components/portfolio/ProjectSheet").then(
			(mod) => mod.ProjectSheet,
		),
	{
		ssr: false,
		loading: () => <ProjectSheetSkeleton />,
	},
);

const PROJECT_FILTERS = [
	"All",
	"iOS & macOS",
	"Vision & ML",
	"Robotics & IoT",
	"Web & Compute",
] as const;

type ProjectFilter = typeof PROJECT_FILTERS[number];

type ProjectCardMedia = {
	src: string;
	className: string;
	wrapperClassName?: string;
	badgeSrc?: string;
	badgeAlt?: string;
};

const SHOWCASE_CARD_MEDIA: Record<string, ProjectCardMedia> = {
	"ada-penyu": {
		src: "/showcase-assets/01-adapenyu/mac-overview.webp",
		className:
			"object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]",
	},
	"botcil-buddy": {
		src: "/showcase-assets/02-botcil/dashboard-main.png",
		className:
			"object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]",
		wrapperClassName: "bg-[#EAF9FF] dark:bg-[#0D141E]",
	},
	dodoro: {
		src: "/showcase-assets/03-dodoro/dodoro-poster.jpg",
		className:
			"object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]",
	},
	"on-device-spam-check": {
		src: "/images/projects/spam-check-hero.png",
		className:
			"object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]",
	},
	"word-catch": {
		src: "/showcase-assets/04-wordcatch/wordcatch-gameplay.png",
		className:
			"scale-[1.07] object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.1]",
		wrapperClassName: "bg-[#FFF8EB] dark:bg-[#1B1916]",
		badgeSrc: "/showcase-assets/04-wordcatch/wordcatch-real-icon.png",
		badgeAlt: "WordCatch app icon",
	},
	"virtual-button": {
		src: "/showcase-assets/05-other/virtualbutton-wiring.png",
		className:
			"object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]",
		wrapperClassName: "bg-white dark:bg-[#17181C]",
	},
};

function projectInitial(title: string): string {
	const match = title.trim().match(/[A-Za-z0-9]/);
	return match ? match[0].toUpperCase() : "P";
}

function matchesFilter(
	project: CatalogProject,
	filter: ProjectFilter,
): boolean {
	if (filter === "All") return true;
	const discipline = primaryDiscipline(project).toLowerCase();
	const tags = (project.tags ?? []).map((t) => t.toLowerCase());
	const platform = (project.platform ?? "").toLowerCase();

	if (filter === "iOS & macOS") {
		return (
			discipline.includes("ios") ||
			discipline.includes("macos") ||
			platform.includes("ios") ||
			platform.includes("macos") ||
			tags.some((t) => t.includes("swift") || t.includes("ios"))
		);
	}
	if (filter === "Vision & ML") {
		return (
			discipline.includes("vision") ||
			discipline.includes("ai") ||
			discipline.includes("ml") ||
			tags.some(
				(t) =>
					t.includes("vision") ||
					t.includes("core ml") ||
					t.includes("ml") ||
					t.includes("opencv"),
			)
		);
	}
	if (filter === "Robotics & IoT") {
		return (
			discipline.includes("robot") ||
			discipline.includes("embedded") ||
			discipline.includes("iot") ||
			tags.some(
				(t) =>
					t.includes("esp32") ||
					t.includes("ble") ||
					t.includes("iot") ||
					t.includes("robot"),
			)
		);
	}
	return (
		discipline.includes("web") ||
		discipline.includes("compute") ||
		tags.some((t) => t.includes("web") || t.includes("webgpu"))
	);
}

function ProjectCardThumbnail({
	cardMedia,
	title,
}: {
	cardMedia: ProjectCardMedia;
	title: string;
}) {
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		setLoaded(false);
	}, [cardMedia.src]);

	return (
		<>
			<MediaWellSkeleton loaded={loaded} />
			<Image
				src={cardMedia.src}
				alt={title}
				fill
				sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1919px) 33vw, 25vw"
				onLoad={() => setLoaded(true)}
				onError={() => setLoaded(true)}
				className={`${cardMedia.className} transition-[transform,opacity] ${
					loaded ? "opacity-100" : "opacity-0"
				}`}
			/>
			{cardMedia.badgeSrc && (
				<span className="pointer-events-none absolute bottom-3 left-3 z-20 block h-9 w-9 overflow-hidden rounded-[10px] shadow-md ring-2 ring-white/95 dark:ring-[#121212]">
					<Image
						src={cardMedia.badgeSrc}
						alt={cardMedia.badgeAlt ?? ""}
						fill
						sizes="36px"
						className="object-cover"
					/>
				</span>
			)}
		</>
	);
}

export function SimpleProjectsPage({
	projects,
}: {
	projects: CatalogProject[];
}) {
	const reducedMotion = Boolean(useReducedMotion());
	const [isDark, setIsDark] = useState(false);
	const [themeHydrated, setThemeHydrated] = useState(false);
	const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
	const [query, setQuery] = useState("");
	const [activeSlug, setActiveSlug] = useState<string | null>(null);

	useEffect(() => {
		try {
			const stored = window.localStorage.getItem("gung-theme");
			if (stored === "dark") setIsDark(true);
			else if (stored === "light") setIsDark(false);
		} catch {
			// Ignore storage restrictions
		} finally {
			setThemeHydrated(true);
		}
	}, []);

	useEffect(() => {
		if (!themeHydrated) return;
		const bg = isDark ? "#000000" : "#F0F0F0";
		document.documentElement.classList.toggle("dark", isDark);
		document.body.style.backgroundColor = bg;
	}, [isDark, themeHydrated]);

	const toggleDark = useCallback(() => {
		setIsDark((prev) => {
			const next = !prev;
			try {
				window.localStorage.setItem("gung-theme", next ? "dark" : "light");
			} catch {
				// Ignore storage restrictions
			}
			return next;
		});
	}, []);

	const projectsBySlug = useMemo(
		() => new Map(projects.map((p) => [p.slug, p])),
		[projects],
	);

	const syncProjectUrl = useCallback(
		(slug: string | null, mode: "push" | "replace") => {
			if (typeof window === "undefined") return;
			const url = new URL(window.location.href);
			if (slug) url.searchParams.set("project", slug);
			else url.searchParams.delete("project");
			const nextHref = `${url.pathname}${url.search}${url.hash}`;
			if (mode === "push") {
				window.history.pushState({ project: slug }, "", nextHref);
			} else {
				window.history.replaceState({ project: slug }, "", nextHref);
			}
		},
		[],
	);

	useEffect(() => {
		const syncFromLocation = () => {
			const slug = new URLSearchParams(window.location.search).get("project");
			setActiveSlug(slug && projectsBySlug.has(slug) ? slug : null);
		};
		syncFromLocation();
		window.addEventListener("popstate", syncFromLocation);
		return () => window.removeEventListener("popstate", syncFromLocation);
	}, [projectsBySlug]);

	const openProject = useCallback(
		(slug: string) => {
			if (!projectsBySlug.has(slug)) return;
			syncProjectUrl(slug, activeSlug ? "replace" : "push");
			setActiveSlug(slug);
		},
		[activeSlug, projectsBySlug, syncProjectUrl],
	);

	const handleNavigate = useCallback(
		(slug: string) => {
			syncProjectUrl(slug, "replace");
			setActiveSlug(slug);
		},
		[syncProjectUrl],
	);

	const handleClose = useCallback(() => {
		syncProjectUrl(null, "replace");
		setActiveSlug(null);
	}, [syncProjectUrl]);

	const filteredProjects = useMemo(() => {
		const trimmed = query.trim().toLowerCase();
		return projects.filter((project) => {
			if (!matchesFilter(project, activeFilter)) return false;
			if (!trimmed) return true;
			const haystack = [
				project.title,
				project.description,
				project.teaser,
				project.platform,
				catalogYear(project),
				...(project.tags ?? []),
			]
				.filter(Boolean)
				.join(" ")
				.toLowerCase();
			return haystack.includes(trimmed);
		});
	}, [projects, activeFilter, query]);

	return (
		<>
			<main
				id="main-content"
				tabIndex={-1}
				className="min-h-screen bg-[#F0F0F0] font-jakarta text-[#121212] transition-colors duration-300 focus:outline-none dark:bg-[#000000] dark:text-white"
			>
				<div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-8 lg:px-12 lg:py-10 2xl:max-w-[1680px] 2xl:px-16 min-[1920px]:max-w-[1880px] min-[2400px]:max-w-[2160px]">
					{/* Top Bar: Back Home Capsule + Sliding Sun/Moon Switch */}
					<header className="flex items-center justify-between gap-4">
						<div className="flex items-center gap-2.5">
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
						</div>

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

					{/* Title + Filter & Search Controls */}
					<section className="mt-10">
						<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
							<div>
								<p className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
									<span>Complete Archive · {projects.length} projects</span>
									<span aria-hidden="true" className="opacity-40">
										·
									</span>
									<span className="inline-flex items-center gap-1.5 normal-case tracking-normal text-[#666666] dark:text-[#9E9E9E]">
										<Wrench
											className="h-3.5 w-3.5 shrink-0 opacity-65"
											strokeWidth={1.75}
											aria-hidden="true"
										/>
										Portfolio in progress
									</span>
								</p>
								<h1 className="mt-2 text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#121212] dark:text-white sm:text-[48px]">
									All Projects.
								</h1>
							</div>

							{/* Search Bar */}
							<div className="relative w-full max-w-sm">
								<Search
									className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666] dark:text-[#9E9E9E]"
									aria-hidden="true"
								/>
								<input
									type="search"
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="Search projects, stack, year..."
									aria-label="Search projects"
									className="h-11 w-full rounded-full bg-white pl-11 pr-10 text-[14px] text-[#121212] ring-1 ring-black/[0.06] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#0071E3] dark:bg-[#121212] dark:text-white dark:ring-white/10 dark:placeholder:text-[#71717A]"
								/>
								{query && (
									<button
										type="button"
										onClick={() => setQuery("")}
										aria-label="Clear search"
										className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#666666] hover:text-[#121212] dark:text-[#9E9E9E] dark:hover:text-white"
									>
										<X className="h-3.5 w-3.5" aria-hidden="true" />
									</button>
								)}
							</div>
						</div>

						{/* Filter Pills */}
						<div
							role="tablist"
							aria-label="Filter projects by discipline"
							className="mt-6 flex flex-wrap items-center gap-2"
						>
							{PROJECT_FILTERS.map((filter) => {
								const isActive = activeFilter === filter;
								return (
									<button
										key={filter}
										type="button"
										role="tab"
										aria-selected={isActive}
										onClick={() => setActiveFilter(filter)}
										className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
											isActive
												? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
												: "bg-white text-[#555555] ring-1 ring-black/[0.06] hover:text-[#121212] dark:bg-[#121212] dark:text-[#A1A1AA] dark:ring-white/10 dark:hover:text-white"
										}`}
									>
										{filter}
									</button>
								);
							})}
						</div>
					</section>

					{/* Full Project Grid */}
					<section aria-label="Project list" className="mt-8 pb-20">
						{filteredProjects.length === 0 ? (
							<div className="rounded-[28px] bg-white p-12 text-center ring-1 ring-black/[0.06] dark:bg-[#121212] dark:ring-white/10">
								<p className="text-[16px] font-semibold text-[#121212] dark:text-white">
									No matching projects
								</p>
								<p className="mt-2 text-[14px] text-[#666666] dark:text-[#9E9E9E]">
									Try clearing your search or switching discipline filters.
								</p>
								<button
									type="button"
									onClick={() => {
										setQuery("");
										setActiveFilter("All");
									}}
									className="mt-5 cursor-pointer rounded-full bg-[#121212] px-5 py-2 text-[13px] font-medium text-white dark:bg-white dark:text-[#121212]"
								>
									Reset filters
								</button>
							</div>
						) : (
							<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8 min-[1920px]:grid-cols-4">
								{filteredProjects.map((project) => {
									const cardMedia = SHOWCASE_CARD_MEDIA[project.slug];
									const discipline = primaryDiscipline(project);
									const year = catalogYear(project);
									const summary = project.teaser || project.description || "";

									return (
										<button
											key={project.slug}
											type="button"
											onClick={() => openProject(project.slug)}
											className="group flex cursor-pointer flex-col overflow-hidden rounded-[28px] bg-white text-left ring-1 ring-black/[0.06] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#121212] dark:ring-white/10"
										>
											<div
												className={`relative aspect-[16/10] w-full overflow-hidden ${
													cardMedia?.wrapperClassName ??
													"bg-[#F3F3F1] dark:bg-[#16171A]"
												}`}
											>
												{cardMedia ? (
													<ProjectCardThumbnail
														cardMedia={cardMedia}
														title={project.title}
													/>
												) : (
													<div className="relative flex h-full w-full items-center justify-center bg-[#F3F3F1] dark:bg-[#16171A]">
														<span
															aria-hidden="true"
															className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.85),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.06),transparent_68%)]"
														/>
														<span
															aria-hidden="true"
															className="relative select-none text-[64px] font-semibold leading-none tracking-[-0.05em] text-[#121212]/80 transition-transform duration-300 group-hover:scale-105 dark:text-white/85"
														>
															{projectInitial(project.title)}
														</span>
													</div>
												)}
											</div>

											<div className="flex flex-1 flex-col justify-between p-6">
												<div>
													<div className="flex items-center justify-between gap-2 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
														<span>{discipline}</span>
														<span className="tabular-nums">{year}</span>
													</div>
													<h2 className="mt-2 text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#121212] transition-colors group-hover:text-[#0071E3] dark:text-white dark:group-hover:text-[#60A5FA]">
														{project.title}
													</h2>
													{summary && (
														<p className="mt-2 line-clamp-2 text-[14px] leading-[1.55] text-[#666666] dark:text-[#9E9E9E]">
															{summary}
														</p>
													)}
												</div>

												{project.tags && project.tags.length > 0 && (
													<div className="mt-4 flex flex-wrap gap-1.5">
														{project.tags.slice(0, 3).map((tag) => (
															<span
																key={tag}
																className="rounded-full bg-[#F3F3F3] px-2.5 py-0.5 text-[11px] font-medium text-[#555555] dark:bg-[#1E1E22] dark:text-[#A1A1AA]"
															>
																{tag}
															</span>
														))}
													</div>
												)}
											</div>
										</button>
									);
								})}
							</div>
						)}

						<div className="mt-14 flex items-center justify-between border-t border-black/[0.06] pt-8 text-[13px] text-[#666666] dark:border-white/10 dark:text-[#9E9E9E]">
							<span>© 2026 Gung Febrian</span>
							<Link
								href="/"
								className="font-medium text-[#121212] hover:text-[#0071E3] dark:text-white dark:hover:text-[#60A5FA]"
							>
								← Back to portfolio
							</Link>
						</div>
					</section>
				</div>
			</main>

			{activeSlug !== null && (
				<ProjectSheet
					projects={projects}
					activeSlug={activeSlug}
					isDark={isDark}
					onToggleDark={toggleDark}
					onNavigate={handleNavigate}
					onClose={handleClose}
				/>
			)}
		</>
	);
}
