"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { createPortal } from "react-dom";
import { parseProjectMarkdown } from "@/lib/project-markdown";
import {
	AppStoreGlossyMark,
	BluetoothMark,
	VisionMark,
} from "@/components/portfolio/BrandIcons";
import { GlassPill } from "@/components/portfolio/GlassPill";
import {
	type CatalogProject,
	buildProjectReferences,
	catalogYear,
	parsePressCitations,
	primaryDiscipline,
} from "@/lib/archive";
import { ADA_PENYU_SPOTLIGHT } from "@/lib/portfolio-content";

type AdaViewId = typeof ADA_PENYU_SPOTLIGHT.views[number]["id"];

export type ProjectSheetProps = {
	projects: readonly CatalogProject[];
	activeSlug: string | null;
	initialAdaViewId?: AdaViewId;
	isDark: boolean;
	onToggleDark: () => void;
	onNavigate: (slug: string) => void;
	onClose: () => void;
};

const DRAWER_EASE = [0.16, 1, 0.3, 1] as const;

const CONTAINED_SHEET_IMAGES = new Set([
	"/images/projects/dodoro-icon.png",
	"/images/projects/spam-check-hero.png",
	"/images/projects/ada-penyu/mac-overview.webp",
	"/images/projects/ROVER2.png",
]);

const DARK_BACKDROP_IMAGES = new Set(["/images/projects/ROVER2.png"]);

const VERIFIED_SHEET_SLUGS = new Set([
	"ada-penyu",
	"dodoro",
	"on-device-spam-check",
]);

function renderInlineMarkdown(text: string): ReactNode[] {
	const tokenPattern =
		/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\)|\*[^*]+\*)/g;
	const tokens = text.split(tokenPattern);

	return tokens.map((token, idx) => {
		if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
			return (
				<strong
					key={`${idx}-b`}
					className="font-semibold text-[#121212] dark:text-white"
				>
					{token.slice(2, -2)}
				</strong>
			);
		}
		if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
			return (
				<code
					key={`${idx}-c`}
					className="rounded-md bg-black/[0.05] px-1.5 py-0.5 font-mono text-[13px] text-[#121212] dark:bg-white/10 dark:text-[#E5E5E5]"
				>
					{token.slice(1, -1)}
				</code>
			);
		}
		const linkMatch = token.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
		if (linkMatch) {
			return (
				<a
					key={`${idx}-a`}
					href={linkMatch[2]}
					target="_blank"
					rel="noopener noreferrer"
					className="font-medium text-[#0071E3] underline decoration-[#0071E3]/40 underline-offset-4 hover:decoration-[#0071E3] dark:text-[#60A5FA] dark:decoration-[#60A5FA]/40"
				>
					{linkMatch[1]}
				</a>
			);
		}
		if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
			return (
				<em key={`${idx}-i`} className="italic">
					{token.slice(1, -1)}
				</em>
			);
		}
		return <span key={`${idx}-t`}>{token}</span>;
	});
}

function isPrimaryReference(label: string, href: string): boolean {
	const normalizedLabel = label.toLowerCase();
	if (normalizedLabel.includes("website") || normalizedLabel.includes("live")) {
		return true;
	}
	return !href.toLowerCase().includes("github.com");
}

export function ProjectSheet({
	projects,
	activeSlug,
	initialAdaViewId,
	isDark,
	onToggleDark,
	onNavigate,
	onClose,
}: ProjectSheetProps) {
	const reducedMotion = useReducedMotion();
	const [mounted, setMounted] = useState(false);
	const [activeAdaViewId, setActiveAdaViewId] = useState<AdaViewId>(
		initialAdaViewId ?? "mac-overview",
	);
	const drawerRef = useRef<HTMLDivElement | null>(null);
	const scrollContainerRef = useRef<HTMLDivElement | null>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);

	const activeIndex = activeSlug
		? projects.findIndex((item) => item.slug === activeSlug)
		: -1;
	const project = activeIndex >= 0 ? projects[activeIndex] : null;
	const isOpen = project !== null;
	const caseStudyBlocks = useMemo(
		() =>
			project ? parseProjectMarkdown(project.markdownBody, project.title) : [],
		[project],
	);
	const totalProjects = projects.length;

	const prevProject =
		activeIndex >= 0 && totalProjects > 0
			? projects[(activeIndex - 1 + totalProjects) % totalProjects]
			: null;
	const nextProject =
		activeIndex >= 0 && totalProjects > 0
			? projects[(activeIndex + 1) % totalProjects]
			: null;

	const handlePrev = useCallback(() => {
		if (!prevProject || totalProjects <= 1) return;
		onNavigate(prevProject.slug);
	}, [onNavigate, prevProject, totalProjects]);

	const handleNext = useCallback(() => {
		if (!nextProject || totalProjects <= 1) return;
		onNavigate(nextProject.slug);
	}, [nextProject, onNavigate, totalProjects]);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!activeSlug) return;
		setActiveAdaViewId(initialAdaViewId ?? "mac-overview");
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollTop = 0;
		}
	}, [activeSlug, initialAdaViewId]);

	useEffect(() => {
		if (!isOpen) return;

		previousFocusRef.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const focusFrame = window.requestAnimationFrame(() => {
			drawerRef.current?.focus();
		});

		return () => {
			window.cancelAnimationFrame(focusFrame);
			document.body.style.overflow = previousOverflow;
			previousFocusRef.current?.focus();
		};
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;

			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}

			const target = event.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === "INPUT" ||
					target.tagName === "TEXTAREA" ||
					target.tagName === "SELECT" ||
					target.isContentEditable)
			) {
				return;
			}

			if (event.key === "ArrowLeft") {
				event.preventDefault();
				handlePrev();
			} else if (event.key === "ArrowRight") {
				event.preventDefault();
				handleNext();
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [handleNext, handlePrev, isOpen, onClose]);

	if (!mounted) {
		return null;
	}

	const isAdaPenyu = project?.slug === ADA_PENYU_SPOTLIGHT.slug;
	const activeAdaView =
		ADA_PENYU_SPOTLIGHT.views.find((view) => view.id === activeAdaViewId) ??
		ADA_PENYU_SPOTLIGHT.views[0];
	const references = project ? buildProjectReferences(project) : [];
	const firstPrimaryIndex = references.findIndex((reference) =>
		isPrimaryReference(reference.label, reference.href),
	);
	const pressCitations = project ? parsePressCitations(project.press) : [];
	const isContainedImage = project?.image
		? CONTAINED_SHEET_IMAGES.has(project.image)
		: false;
	const isDarkBackdrop = project?.image
		? DARK_BACKDROP_IMAGES.has(project.image)
		: false;
	const isPlaceholderSheet = project
		? !VERIFIED_SHEET_SLUGS.has(project.slug)
		: false;
	const indexLabel =
		activeIndex >= 0
			? `${String(activeIndex + 1).padStart(2, "0")} / ${String(
					totalProjects,
			  ).padStart(2, "0")}`
			: "";

	const subBlockInitial = reducedMotion
		? { opacity: 1, y: 0 }
		: { opacity: 0, y: 24 };
	const subBlockTransition = {
		duration: reducedMotion ? 0 : 0.6,
		ease: DRAWER_EASE,
	};

	return createPortal(
		<AnimatePresence>
			{project ? (
				<motion.div
					key="project-sheet-drawer"
					ref={drawerRef}
					role="dialog"
					aria-modal="true"
					aria-labelledby="sheet-title"
					tabIndex={-1}
					initial={{ y: "100%" }}
					animate={{ y: 0 }}
					exit={{ y: "100%" }}
					transition={{
						ease: DRAWER_EASE,
						duration: reducedMotion ? 0 : 0.64,
					}}
					className="fixed inset-0 z-[300] overflow-hidden bg-white font-jakarta text-[#121212] transition-colors duration-300 focus:outline-none dark:bg-[#0A0A0A] dark:text-white"
				>
					{/* Floating Top-Left Index Badge */}
					<div className="fixed left-4 top-6 z-[320] sm:left-8 sm:top-8">
						<GlassPill
							as="div"
							className="h-12"
							contentClassName="px-4 text-[12px] font-medium tabular-nums"
							ariaLabel={`Project ${activeIndex + 1} of ${totalProjects}`}
						>
							<span>{indexLabel}</span>
						</GlassPill>
					</div>

					{/* Floating Top-Right Theme Toggle & Close Button */}
					<div className="fixed right-4 top-6 z-[320] flex items-center gap-3 sm:right-8 sm:top-8">
						<GlassPill
							as="button"
							type="button"
							onClick={onToggleDark}
							ariaLabel={
								isDark ? "Switch to light mode" : "Switch to dark mode"
							}
							ariaPressed={isDark}
							className="h-12 w-12 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							{isDark ? (
								<Sun
									className="h-[18px] w-[18px]"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							) : (
								<Moon
									className="h-[18px] w-[18px]"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							)}
						</GlassPill>

						<GlassPill
							as="button"
							type="button"
							onClick={onClose}
							ariaLabel="Close case study"
							className="h-12 w-12 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<X
								className="h-[18px] w-[18px]"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
						</GlassPill>
					</div>

					{/* Floating Bottom-Right Prev / Next Navigation */}
					<div className="fixed bottom-6 right-4 z-[320] flex items-center gap-3 sm:bottom-8 sm:right-8">
						<GlassPill
							as="button"
							type="button"
							onClick={handlePrev}
							ariaLabel={
								prevProject
									? `Previous project: ${prevProject.title}`
									: "Previous project"
							}
							className="h-12 w-12 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<ArrowLeft
								className="h-[18px] w-[18px]"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
						</GlassPill>

						<GlassPill
							as="button"
							type="button"
							onClick={handleNext}
							ariaLabel={
								nextProject
									? `Next project: ${nextProject.title}`
									: "Next project"
							}
							className="h-12 w-12 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
						>
							<ArrowRight
								className="h-[18px] w-[18px]"
								strokeWidth={1.75}
								aria-hidden="true"
							/>
						</GlassPill>
					</div>

					{/* Scrollable Case Study Content */}
					<div
						ref={scrollContainerRef}
						className="h-full overflow-y-auto px-4 pb-24 pt-24 sm:px-8"
					>
						<motion.article
							key={project.slug}
							initial={
								reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
							}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								duration: reducedMotion ? 0 : 0.5,
								ease: DRAWER_EASE,
							}}
							className="mx-auto max-w-[840px]"
						>
							{/* Metadata Row */}
							<div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#666666] dark:text-[#9E9E9E]">
								<span>{project.platform || primaryDiscipline(project)}</span>
								<span
									aria-hidden="true"
									className="text-black/25 dark:text-white/25"
								>
									·
								</span>
								<span className="tabular-nums">{catalogYear(project)}</span>
								{project.status && (
									<>
										<span
											aria-hidden="true"
											className="text-black/25 dark:text-white/25"
										>
											·
										</span>
										<span>{project.status}</span>
									</>
								)}
							</div>

							{/* Display Title */}
							<h2
								id="sheet-title"
								className="mt-2 text-[32px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#121212] dark:text-white sm:text-[44px]"
							>
								{project.title}
							</h2>

							{/* Summary */}
							{(project.description || project.teaser) && (
								<p className="mt-4 text-[16px] leading-[1.6] text-[#555555] dark:text-[#A1A1AA]">
									{project.description || project.teaser}
								</p>
							)}

							{/* Visual Showcase */}
							{isAdaPenyu ? (
								<div className="mt-8 rounded-3xl bg-[#F3F3F3] p-4 ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10 sm:p-6">
									<div
										role="tabpanel"
										aria-label={activeAdaView.label}
										className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white dark:bg-[#0D0D0D]"
									>
										<Image
											key={activeAdaView.id}
											src={activeAdaView.src}
											alt={activeAdaView.alt}
											fill
											sizes="(max-width: 840px) 100vw, 792px"
											className={
												activeAdaView.id === "website"
													? "object-cover object-top"
													: activeAdaView.aspect === "portrait"
													? "object-contain p-4 drop-shadow-[0_16px_28px_rgba(0,0,0,0.16)] sm:p-6"
													: "object-contain p-4 drop-shadow-[0_16px_28px_rgba(0,0,0,0.14)]"
											}
										/>
									</div>

									<div
										role="tablist"
										aria-label="AdaPenyu screenshots"
										className="mt-4 flex flex-wrap gap-2"
									>
										{ADA_PENYU_SPOTLIGHT.views.map((view) => {
											const isActive = view.id === activeAdaView.id;
											return (
												<button
													key={view.id}
													type="button"
													role="tab"
													aria-selected={isActive}
													onClick={() => setActiveAdaViewId(view.id)}
													className={`inline-flex min-h-12 items-center rounded-full px-4 text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
														isActive
															? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
															: "bg-white text-[#555555] ring-1 ring-black/[0.06] hover:text-[#121212] dark:bg-[#1E1E1E] dark:text-[#A1A1AA] dark:ring-white/10 dark:hover:text-white"
													}`}
												>
													{view.label}
												</button>
											);
										})}
									</div>
								</div>
							) : isPlaceholderSheet ? (
								<div className="relative mt-8 flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-3xl bg-[#F4F4F2] bg-[radial-gradient(#D1D1CB_1px,transparent_1px)] [background-size:20px_20px] p-6 text-center ring-1 ring-black/[0.06] dark:bg-[#121315] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] dark:ring-white/10 sm:p-8">
									<div
										aria-hidden="true"
										className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-black/[0.08] dark:border-white/[0.09] sm:inset-6"
									/>
									<div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#121212] shadow-sm ring-1 ring-black/[0.07] dark:bg-[#1B1C20] dark:text-white dark:ring-white/10">
										{project.slug === "virtual-button" ? (
											<BluetoothMark className="h-5 w-5" />
										) : (
											<VisionMark className="h-5 w-5" />
										)}
									</div>
									<div className="relative inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-medium leading-none text-[#121212] shadow-sm ring-1 ring-black/[0.06] dark:bg-[#1C1C1F] dark:text-white/90 dark:ring-white/10">
										<span>
											{project.platform || primaryDiscipline(project)}
										</span>
										{project.status && (
											<>
												<span
													aria-hidden="true"
													className="text-black/25 dark:text-white/25"
												>
													·
												</span>
												<span className="text-[#666666] dark:text-[#9E9E9E]">
													{project.status}
												</span>
											</>
										)}
									</div>
									<p className="relative text-[13px] font-medium text-[#666666] dark:text-[#9E9E9E]">
										Visual preview coming
									</p>
								</div>
							) : project.image ? (
								<div
									className={`relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-3xl ring-1 ring-black/[0.06] dark:ring-white/10 ${
										isDarkBackdrop
											? "bg-[#141416]"
											: "bg-[#F3F3F3] dark:bg-[#141414]"
									}`}
								>
									<Image
										src={project.image}
										alt={`${project.title} preview`}
										fill
										sizes="(max-width: 840px) 100vw, 840px"
										className={
											isContainedImage ? "object-contain p-4" : "object-cover"
										}
									/>
								</div>
							) : null}

							{/* Direct Links Row */}
							{references.length > 0 && (
								<motion.div
									initial={subBlockInitial}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={subBlockTransition}
									className="mt-8 flex flex-wrap gap-3"
								>
									{references.map((reference, index) => {
										const isAppStore =
											reference.href.includes("apps.apple.com") ||
											reference.label.toLowerCase().includes("app store");
										return (
											<GlassPill
												key={reference.href}
												as="a"
												href={reference.href}
												target="_blank"
												rel="noopener noreferrer"
												tint={index === firstPrimaryIndex ? "green" : "default"}
												className="h-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
												contentClassName="gap-2 px-5 text-[14px] font-medium"
											>
												{isAppStore && (
													<AppStoreGlossyMark className="h-[22px] w-[22px] shrink-0 drop-shadow-[0_2px_6px_rgba(12,94,224,0.45)]" />
												)}
												<span>{reference.label}</span>
												<span aria-hidden="true">↗</span>
											</GlassPill>
										);
									})}
								</motion.div>
							)}

							{/* Highlights */}
							{project.highlights && project.highlights.length > 0 && (
								<motion.section
									aria-label="Project highlights"
									initial={subBlockInitial}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={subBlockTransition}
									className="mt-8 border-t border-black/10 pt-8 dark:border-white/10"
								>
									<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
										Highlights
									</p>
									<ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[#121212] dark:text-[#E5E5E5]">
										{project.highlights.map((item) => (
											<li key={item} className="flex items-start gap-3">
												<span
													aria-hidden="true"
													className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/30 dark:bg-white/35"
												/>
												<span>{item}</span>
											</li>
										))}
									</ul>
								</motion.section>
							)}

							{/* Press Citations */}
							{pressCitations.length > 0 && (
								<motion.section
									aria-label="In the press"
									initial={subBlockInitial}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.15 }}
									transition={subBlockTransition}
									className="mt-8 border-t border-black/10 pt-8 dark:border-white/10"
								>
									<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
										In the press
									</p>
									<ul className="mt-4 space-y-3">
										{pressCitations.map((item) => (
											<li key={item.href}>
												<a
													href={item.href}
													target="_blank"
													rel="noopener noreferrer"
													className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-[#F3F3F3] px-4 py-3 ring-1 ring-black/[0.06] transition-colors hover:bg-[#EAEAEA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#141414] dark:ring-white/10 dark:hover:bg-[#1C1C1C]"
												>
													<span className="flex min-w-0 flex-wrap items-center gap-3">
														<span className="inline-flex shrink-0 items-center rounded-full bg-white px-3 py-1 text-[12px] font-semibold leading-[1.33] text-[#121212] ring-1 ring-black/[0.06] dark:bg-[#222222] dark:text-white dark:ring-white/10">
															{item.outlet}
														</span>
														<span className="text-[14px] leading-[1.5] text-[#555555] transition-colors group-hover:text-[#121212] dark:text-[#A1A1AA] dark:group-hover:text-white">
															{item.title}
														</span>
													</span>
													<span
														aria-hidden="true"
														className="shrink-0 text-[15px] text-[#666666] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#121212] dark:text-[#9E9E9E] dark:group-hover:text-white"
													>
														↗
													</span>
												</a>
											</li>
										))}
									</ul>
								</motion.section>
							)}

							{/* Technical Case Study */}
							{caseStudyBlocks.length > 0 && (
								<motion.section
									aria-label="Technical case study"
									initial={subBlockInitial}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.08 }}
									transition={subBlockTransition}
									className="mt-8 border-t border-black/10 pt-8 dark:border-white/10"
								>
									<p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
										Technical Case Study
									</p>
									<div className="mt-5 space-y-4">
										{caseStudyBlocks.map((block, blockIdx) => {
											if (block.type === "heading") {
												if (block.level === 2) {
													return (
														<h3
															key={`b-${blockIdx}`}
															className="pt-3 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#121212] first:pt-0 dark:text-white"
														>
															{block.text}
														</h3>
													);
												}
												return (
													<h4
														key={`b-${blockIdx}`}
														className="pt-2 text-[15px] font-semibold leading-[1.4] tracking-[-0.01em] text-[#121212] dark:text-white"
													>
														{block.text}
													</h4>
												);
											}

											if (block.type === "paragraph") {
												return (
													<p
														key={`b-${blockIdx}`}
														className="text-[15px] leading-[1.7] text-[#444444] dark:text-[#C4C4C9]"
													>
														{renderInlineMarkdown(block.text)}
													</p>
												);
											}

											if (block.type === "list") {
												const ListTag = block.ordered ? "ol" : "ul";
												return (
													<ListTag
														key={`b-${blockIdx}`}
														className={
															block.ordered
																? "list-decimal space-y-2.5 pl-5 text-[15px] leading-[1.65] text-[#444444] dark:text-[#C4C4C9]"
																: "space-y-2.5 text-[15px] leading-[1.65] text-[#444444] dark:text-[#C4C4C9]"
														}
													>
														{block.items.map((item, itemIdx) => (
															<li
																key={`li-${itemIdx}`}
																className={
																	block.ordered
																		? "pl-1"
																		: "flex items-start gap-3"
																}
															>
																{!block.ordered && (
																	<span
																		aria-hidden="true"
																		className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black/25 dark:bg-white/30"
																	/>
																)}
																<span>{renderInlineMarkdown(item)}</span>
															</li>
														))}
													</ListTag>
												);
											}

											return (
												<div
													key={`b-${blockIdx}`}
													className="overflow-x-auto rounded-2xl bg-[#F6F6F7] ring-1 ring-black/[0.06] dark:bg-[#141414] dark:ring-white/10"
												>
													<table className="w-full min-w-[420px] border-collapse text-left text-[13px]">
														<thead>
															<tr className="border-b border-black/[0.06] bg-black/[0.02] text-[#121212] dark:border-white/10 dark:bg-white/[0.03] dark:text-white">
																{block.headers.map((header, hIdx) => (
																	<th
																		key={`h-${hIdx}`}
																		className="px-4 py-3 font-semibold"
																	>
																		{renderInlineMarkdown(header)}
																	</th>
																))}
															</tr>
														</thead>
														<tbody className="divide-y divide-black/[0.05] text-[#444444] dark:divide-white/10 dark:text-[#C4C4C9]">
															{block.rows.map((row, rIdx) => (
																<tr key={`r-${rIdx}`}>
																	{row.map((cell, cIdx) => (
																		<td
																			key={`c-${cIdx}`}
																			className="px-4 py-3 align-top"
																		>
																			{renderInlineMarkdown(cell)}
																		</td>
																	))}
																</tr>
															))}
														</tbody>
													</table>
												</div>
											);
										})}
									</div>
								</motion.section>
							)}
						</motion.article>
					</div>
				</motion.div>
			) : null}
		</AnimatePresence>,
		document.body,
	);
}
