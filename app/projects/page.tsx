"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { allProjects } from "contentlayer/generated";
import { Navigation } from "@/components/Nav";
import { Card } from "@/components/ui/Card";
import { Article } from "@/components/ui/Article";
import { ArrowUp, X } from "lucide-react";
import { motion } from "framer-motion";

const AnimatedSectionHeader = ({
	title,
	index,
}: { title: string[]; index: string }) => {
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.05,
				delayChildren: 0.1,
			},
		},
	};

	const letterVariants = {
		hidden: { y: "100%", opacity: 0, filter: "blur(8px)" },
		visible: {
			y: "0%",
			opacity: 1,
			filter: "blur(0px)",
			transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
		},
	};

	return (
		<div className="flex gap-5 mb-12 items-start">
			<motion.div
				className="w-1 bg-gradient-to-b from-white to-transparent shrink-0 rounded-full"
				initial={{ scaleY: 0 }}
				whileInView={{ scaleY: 1 }}
				viewport={{ once: true, margin: "-100px" }}
				transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
				style={{ originY: 0 }}
			/>
			<div className="flex-1">
				<div className="flex items-start justify-between gap-4">
					<motion.div
						variants={containerVariants}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-100px" }}
						className="flex flex-col"
					>
						{title.map((line, lineIdx) => (
							<div key={lineIdx} className="overflow-hidden flex flex-wrap">
								{line.split("").map((char, charIdx) => (
									<motion.span
										key={charIdx}
										variants={letterVariants}
										className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight leading-[1.1] bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent inline-block"
									>
										{char === " " ? "\u00A0" : char}
									</motion.span>
								))}
							</div>
						))}
					</motion.div>
					<div className="text-right shrink-0 pt-2">
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.5 }}
							className="text-[12px] font-mono text-zinc-600 tracking-[0.3em] uppercase font-bold"
						>
							{index} / 03
						</motion.div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default function ProjectsPage() {
	const [views, setViews] = useState<Record<string, number>>({});
	const [searchQuery, setSearchQuery] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [activeFilter, setActiveFilter] = useState("All");
	const [showBackToTop, setShowBackToTop] = useState(false);

	// Fetch views on mount
	useEffect(() => {
		async function fetchViews() {
			try {
				const response = await fetch("/api/views");
				if (response.ok) {
					const data = await response.json();
					setViews(data);
				}
			} catch (error) {
				console.warn("Failed to fetch views");
			}
		}
		fetchViews();
	}, []);

	// Debounce search input
	useEffect(() => {
		const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
		return () => clearTimeout(timer);
	}, [searchQuery]);

	// Back to top visibility
	useEffect(() => {
		const handleScroll = () => {
			setShowBackToTop(window.scrollY > 400);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	// Filter projects by status and search query (SEPARATED LOGIC)
	const filteredProjects = allProjects
		.filter((p) => p.published)
		.filter((p) => {
			// Apply status filter
			if (activeFilter !== "All" && p.status !== activeFilter) return false;

			// Apply search query
			if (!debouncedSearch) return true;
			const query = debouncedSearch.toLowerCase();

			// Format date for search (e.g., "Nov 2025", "2/2/2025", "2025")
			const dateStr = p.date
				? new Date(p.date)
						.toLocaleDateString("en-US", {
							month: "short",
							day: "numeric",
							year: "numeric",
						})
						.toLowerCase()
				: "";
			const yearStr = p.date ? new Date(p.date).getFullYear().toString() : "";

			return (
				p.title.toLowerCase().includes(query) ||
				p.description?.toLowerCase().includes(query) ||
				p.tags?.some((tag) => tag.toLowerCase().includes(query)) ||
				dateStr.includes(query) ||
				yearStr.includes(query)
			);
		})
		.sort((a, b) => {
			// Check Status First
			const isUpcomingA = a.status === "Upcoming";
			const isUpcomingB = b.status === "Upcoming";

			// If A is Upcoming but B is not, push A down (return 1)
			if (isUpcomingA && !isUpcomingB) return 1;
			// If B is Upcoming but A is not, push B down (return -1)
			if (!isUpcomingA && isUpcomingB) return -1;

			// If both have the same status (both Upcoming or both Normal), sort by Date
			if (!a.date) return 1;
			if (!b.date) return -1;
			return new Date(b.date).getTime() - new Date(a.date).getTime();
		});

	// Total published projects count
	const totalProjects = allProjects.filter((p) => p.published).length;

	// Categorize filtered projects
	const bigProjects = filteredProjects.filter(
		(p) =>
			p.slug === "Greenrover" ||
			p.tags?.includes("Featured") ||
			p.tags?.includes("Feature"),
	);

	const iotProjects = filteredProjects.filter(
		(p) =>
			!bigProjects.includes(p) &&
			(p.tags?.some((tag) =>
				["IoT", "Hardware", "Robotics", "Embedded", "Electronics"].includes(
					tag,
				),
			) ||
				p.slug === "skipy" ||
				p.slug === "monsta-can" ||
				p.slug === "dummy-iot"),
	);

	const codeProjects = filteredProjects.filter(
		(p) => !bigProjects.includes(p) && !iotProjects.includes(p),
	);

	return (
		<div className="relative pb-16 bg-gradient-to-tl from-zinc-900 via-zinc-900 to-black min-h-screen">
			<Navigation
				showSearch={true}
				searchQuery={searchQuery}
				setSearchQuery={setSearchQuery}
			/>
			<div className="px-6 pt-20 mx-auto space-y-12 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
				{/* Search Results Count */}
				{(debouncedSearch || activeFilter !== "All") && (
					<div className="text-sm text-zinc-500 -mb-8">
						Showing {filteredProjects.length} of {totalProjects} projects
						{debouncedSearch && ` matching "${debouncedSearch}"`}
						{activeFilter !== "All" && ` (${activeFilter})`}
					</div>
				)}

				{/* Header */}
				<div className="max-w-2xl mx-auto lg:mx-0">
					<motion.h2
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
						className="text-4xl font-bold tracking-tight text-white sm:text-6xl font-display mb-4 bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent"
					>
						Project Arsenal
					</motion.h2>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
						className="text-lg text-zinc-300 leading-relaxed"
					>
						A categorized collection of my engineering milestones.
					</motion.p>
				</div>

				{/* Stats Overview */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					<div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-4 text-center">
						<div className="text-3xl md:text-4xl font-bold text-white font-display">
							{filteredProjects.length}
						</div>
						<div className="text-xs md:text-sm text-zinc-500 mt-1">
							Projects
						</div>
					</div>
					<div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-4 text-center">
						<div className="text-3xl md:text-4xl font-bold text-white font-display">
							{Object.values(views)
								.reduce((a, b) => a + b, 0)
								.toLocaleString()}
						</div>
						<div className="text-xs md:text-sm text-zinc-500 mt-1">
							Total Views
						</div>
					</div>
					<div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-4 text-center">
						<div className="text-3xl md:text-4xl font-bold text-white font-display">
							{
								Array.from(
									new Set(filteredProjects.flatMap((p) => p.tags || [])),
								).length
							}
						</div>
						<div className="text-xs md:text-sm text-zinc-500 mt-1">
							Technologies
						</div>
					</div>
					<div className="group bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-2xl p-4 text-center cursor-default transition-colors hover:bg-zinc-900/80 hover:border-zinc-700/50">
						<div className="text-3xl md:text-4xl font-bold text-white font-display">
							{filteredProjects[0]?.date
								? new Date(filteredProjects[0].date).getFullYear()
								: "N/A"}
						</div>
						<div className="relative h-5 mt-1 overflow-hidden">
							<div className="absolute inset-x-0 top-0 transition-all duration-300 group-hover:-translate-y-full group-hover:opacity-0">
								<div className="text-xs md:text-sm text-zinc-500">Latest</div>
							</div>
							<div className="absolute inset-x-0 top-0 transition-all duration-300 translate-y-full opacity-0 invisible group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible">
								<div className="text-xs md:text-sm text-zinc-300 font-medium">
									{filteredProjects[0]?.date
										? `${new Date(
												filteredProjects[0].date,
										  ).getDate()}, ${new Date(
												filteredProjects[0].date,
										  ).toLocaleString("default", { month: "long" })}`
										: ""}
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Filter Controls */}
				<div>
					<div className="flex items-center gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-hide">
						<span className="text-sm text-zinc-500 mr-2 shrink-0 hidden md:inline">
							Filter:
						</span>
						<div className="flex gap-2 md:gap-3">
							{["All", "Completed", "In Progress", "Upcoming"].map((status) => (
								<button
									key={status}
									onClick={() => setActiveFilter(status)}
									aria-pressed={activeFilter === status}
									className={`px-3 py-1.5 text-xs md:text-sm rounded-full border transition-all duration-200 shrink-0
                    focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900
                    ${
											activeFilter === status
												? "bg-white text-zinc-900 border-white"
												: "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-zinc-200"
										}`}
								>
									{status}
								</button>
							))}
						</div>
					</div>
				</div>

				<div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

				{/* 1. Featured Works Section */}
				{bigProjects.length > 0 && (
					<section
						id="featured-works"
						className="animate-fade-in-up scroll-mt-32"
					>
						<AnimatedSectionHeader title={["Featured", "Works"]} index="01" />
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mx-auto">
							{bigProjects.map((project, index) => (
								<motion.div
									key={project.slug}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: index * 0.1, duration: 0.5 }}
								>
									<Card>
										<Article
											project={project}
											views={views[project.slug] ?? 0}
										/>
									</Card>
								</motion.div>
							))}
						</div>
					</section>
				)}

				{/* 2. IoT Section */}
				{iotProjects.length > 0 && (
					<section
						id="hardware-iot"
						className="mt-20 animate-fade-in-up animation-delay-200 scroll-mt-32"
					>
						<AnimatedSectionHeader title={["Hardware", "& IoT"]} index="02" />
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mx-auto">
							{iotProjects.map((project, index) => (
								<motion.div
									key={project.slug}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: index * 0.1, duration: 0.5 }}
								>
									<Card>
										<Article
											project={project}
											views={views[project.slug] ?? 0}
										/>
									</Card>
								</motion.div>
							))}
						</div>
					</section>
				)}

				{/* 3. Code Section */}
				{codeProjects.length > 0 && (
					<section
						id="software-code"
						className="mt-20 animate-fade-in-up animation-delay-400 scroll-mt-32"
					>
						<AnimatedSectionHeader title={["Software", "& Code"]} index="03" />
						<div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mx-auto">
							{codeProjects.map((project, index) => (
								<motion.div
									key={project.slug}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: index * 0.1, duration: 0.5 }}
								>
									<Card>
										<Article
											project={project}
											views={views[project.slug] ?? 0}
										/>
									</Card>
								</motion.div>
							))}
						</div>
					</section>
				)}

				{/* No Results */}
				{filteredProjects.length === 0 && (
					<div className="py-28 flex flex-col items-center gap-8">
						<p
							className="text-[9rem] md:text-[12rem] font-bold font-display leading-none select-none text-transparent"
							style={{ WebkitTextStroke: "1px rgba(255,255,255,0.06)" }}
						>
							∅
						</p>
						<div className="text-center -mt-8">
							<p className="text-zinc-300 font-medium text-lg">
								Nothing found.
							</p>
							<p className="text-zinc-600 text-sm font-mono mt-1">
								{[
									debouncedSearch && `"${debouncedSearch}"`,
									activeFilter !== "All" && activeFilter,
								]
									.filter(Boolean)
									.join(" · ")}
							</p>
						</div>
						<div className="flex flex-wrap gap-2 justify-center max-w-md">
							{Array.from(
								new Set(
									allProjects
										.filter((p) => p.published)
										.flatMap((p) => p.tags || []),
								),
							)
								.slice(0, 8)
								.map((tag) => (
									<button
										key={tag}
										onClick={() => {
											setSearchQuery(tag);
											setActiveFilter("All");
										}}
										className="px-3 py-1.5 text-xs rounded-full text-zinc-500 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-300 transition-all font-mono
                    focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
									>
										{tag}
									</button>
								))}
						</div>
						<button
							onClick={() => {
								setSearchQuery("");
								setActiveFilter("All");
							}}
							className="flex items-center gap-2 text-xs text-zinc-600 hover:text-zinc-300 font-mono transition-colors
                focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 rounded px-2 py-1"
						>
							<X className="w-3 h-3" />
							clear filters
						</button>
					</div>
				)}
			</div>

			{/* Back to Top Button */}
			<button
				onClick={scrollToTop}
				className={`fixed bottom-8 right-8 p-3 rounded-full bg-zinc-800/80 border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 hover:border-zinc-600 transition-all duration-500 shadow-lg backdrop-blur-sm z-50
          focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900
          ${
						showBackToTop
							? "opacity-100 translate-y-0"
							: "opacity-0 translate-y-10 pointer-events-none"
					}`}
				aria-label="Scroll back to top"
			>
				<ArrowUp className="w-5 h-5" />
			</button>
		</div>
	);
}
