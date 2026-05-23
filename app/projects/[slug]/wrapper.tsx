"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
	Github,
	Link as LinkIcon,
	Eye,
	ArrowLeft,
	Layers,
	Code,
	Image as ImageIcon,
	ChevronLeft,
	ChevronRight,
	Calendar,
	Monitor,
	Cpu,
	ArrowUpRight,
	Trophy,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Mdx } from "@/components/ui/Mdx";
import { ReportView } from "./view";

type Props = {
	project: {
		slug: string;
		title: string;
		description: string;
		date?: string;
		url?: string;
		repository?: string;
		image?: string;
		tags?: string[];
		platform?: string;
		status?: "Completed" | "In Progress" | "Upcoming";
		highlights?: string[];
		body: { code: string };
	};
	views: number;
};

export function ProjectWrapper({ project, views }: Props) {
	const [activeTab, setActiveTab] = useState<"story" | "blueprint" | "visuals">(
		"story",
	);

	// Gallery Logic
	const images = project.image ? [project.image] : [];
	const [currentImageIndex, setCurrentImageIndex] = useState(0);

	const nextImage = () => {
		setCurrentImageIndex((prev) => (prev + 1) % images.length);
	};

	const prevImage = () => {
		setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
	};

	// Status Logic
	const status = project.status || "Completed";

	const statusStyles = {
		Completed:
			"bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]",
		"In Progress":
			"bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]",
		Upcoming: "bg-zinc-800/50 text-zinc-400 border-zinc-700 shadow-none",
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 md:bg-black/90 backdrop-blur-xl p-0 md:p-6 lg:p-12 animate-in fade-in duration-500">
			{/* Background Ambience */}
			<div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
				{project.image && (
					<Image
						src={project.image}
						alt="bg"
						fill
						className="object-cover opacity-10 blur-3xl scale-150"
					/>
				)}
			</div>

			<ReportView slug={project.slug} />

			{/* THE MAIN CONTAINER */}
			<motion.div
				initial={{ opacity: 0, scale: 0.95, y: 20 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
				className="relative z-10 w-full max-w-7xl h-full md:h-[92vh] bg-zinc-950 border-x md:border border-zinc-800/50 md:rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden ring-1 ring-white/5"
			>
				{/* Modern Navbar */}
				<div className="flex flex-col md:flex-row items-center justify-between border-b border-zinc-800/40 bg-zinc-950/80 backdrop-blur-2xl p-4 md:px-8 shrink-0 gap-4 md:gap-0 z-20">
					<div className="flex items-center gap-6 w-full md:w-auto">
						<Link
							href="/projects"
							className="group flex items-center justify-center w-11 h-11 rounded-2xl bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800/50 shadow-inner"
						>
							<ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
						</Link>
						<div className="flex flex-col">
							<span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em] font-bold">
								Case Study
							</span>
							<span className="font-bold text-zinc-100 truncate max-w-[180px] md:max-w-xs text-xl font-display tracking-tight">
								{project.title}
							</span>
						</div>
					</div>

					{/* Center Tabs */}
					<div className="w-full md:w-auto">
						<div className="flex items-center p-1.5 bg-zinc-900/50 border border-zinc-800/50 rounded-[1.25rem] shadow-inner mx-auto md:mx-0 backdrop-blur-md">
							<TabButton
								active={activeTab === "story"}
								onClick={() => setActiveTab("story")}
								icon={<Layers className="w-4 h-4" />}
								label="Overview"
							/>
							<TabButton
								active={activeTab === "blueprint"}
								onClick={() => setActiveTab("blueprint")}
								icon={<Code className="w-4 h-4" />}
								label="Technical"
							/>
							<TabButton
								active={activeTab === "visuals"}
								onClick={() => setActiveTab("visuals")}
								icon={<ImageIcon className="w-4 h-4" />}
								label="Visuals"
							/>
						</div>
					</div>

					{/* Action Buttons */}
					<div className="hidden md:flex items-center gap-3">
						{project.repository && (
							<Link
								target="_blank"
								href={`https://github.com/${project.repository}`}
								className="flex items-center justify-center w-11 h-11 rounded-2xl bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800/50"
								title="View Repository"
							>
								<Github className="w-5 h-5" />
							</Link>
						)}
						{project.url && (
							<Link
								target="_blank"
								href={project.url}
								className="px-6 py-2.5 bg-white text-black rounded-2xl text-sm font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-lg shadow-white/5 active:scale-95"
							>
								Launch <ArrowUpRight className="w-3.5 h-3.5" />
							</Link>
						)}
					</div>
				</div>

				{/* CONTENT SCROLL AREA */}
				<div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar bg-zinc-950 relative">
					<AnimatePresence mode="wait">
						{/* TAB 1: OVERVIEW */}
						{activeTab === "story" && (
							<motion.div
								key="story"
								initial={{ opacity: 0, y: 15 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -15 }}
								transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
							>
								{/* Hero Visual */}
								<div className="relative h-[40vh] md:h-[55vh] w-full overflow-hidden group">
									{project.image ? (
										<Image
											src={project.image}
											alt={project.title}
											fill
											className="object-cover transition-transform duration-1000 group-hover:scale-105"
											priority
										/>
									) : (
										<div className="w-full h-full bg-zinc-900 flex items-center justify-center text-zinc-800 font-display text-9xl select-none">
											{project.title[0]}
										</div>
									)}
									{/* Gradient Overlay */}
									<div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
									<div className="absolute inset-0 bg-gradient-to-r from-zinc-950/60 via-transparent to-transparent hidden md:block" />

									{/* Float Content over Image */}
									<div className="absolute bottom-0 left-0 w-full p-8 md:p-16 lg:p-20">
										<motion.div
											initial={{ opacity: 0, x: -20 }}
											animate={{ opacity: 1, x: 0 }}
											transition={{ duration: 0.8, delay: 0.2 }}
											className="max-w-5xl"
										>
											<h1 className="text-5xl md:text-8xl font-bold text-white font-display mb-6 tracking-tight bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent pb-2">
												{project.title}
											</h1>
											<div className="flex flex-wrap items-center gap-8 text-zinc-400 font-mono text-xs uppercase tracking-widest">
												<span className="flex items-center gap-2.5">
													<Eye className="w-4 h-4 text-zinc-600" />
													<span className="text-zinc-200">
														{Intl.NumberFormat("en-US", {
															notation: "compact",
														}).format(views)}
													</span>{" "}
													Views
												</span>
												{project.date && (
													<span className="flex items-center gap-2.5">
														<Calendar className="w-4 h-4 text-zinc-600" />
														<span className="text-zinc-200">
															{new Date(project.date).getFullYear()}
														</span>
													</span>
												)}
												<span className="flex items-center gap-2.5">
													<Monitor className="w-4 h-4 text-zinc-600" />
													<span className="text-zinc-200">
														{project.platform || "Standard"}
													</span>
												</span>
											</div>
										</motion.div>
									</div>
								</div>

								{/* Main Details Section */}
								<div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-20 pb-20">
									{/* Highlights Grid */}
									{project.highlights && project.highlights.length > 0 && (
										<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 -mt-10 mb-20 relative z-20">
											{project.highlights.map((highlight, i) => (
												<motion.div
													key={i}
													initial={{ opacity: 0, y: 20 }}
													animate={{ opacity: 1, y: 0 }}
													transition={{ delay: 0.3 + i * 0.1 }}
													className="group p-6 rounded-3xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800/50 shadow-2xl hover:border-zinc-700 transition-all"
												>
													<div className="flex items-center gap-4">
														<div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors shadow-inner">
															<Trophy className="w-5 h-5" />
														</div>
														<p className="font-bold text-zinc-100 text-lg leading-tight tracking-tight">
															{highlight}
														</p>
													</div>
												</motion.div>
											))}
										</div>
									)}

									{/* Content Grid */}
									<div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
										{/* Left Side: Narrative */}
										<div className="lg:col-span-8">
											<h3 className="text-2xl font-bold text-white font-display mb-8 flex items-center gap-4">
												<span className="w-1.5 h-8 bg-gradient-to-b from-white to-transparent rounded-full" />
												The Story
											</h3>
											<p className="text-xl md:text-2xl text-zinc-400 leading-relaxed font-light mb-12">
												{project.description}
											</p>

											{/* Mobile CTA */}
											<div className="flex flex-col gap-4 md:hidden">
												{project.url && (
													<Link
														href={project.url}
														className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-white text-black font-bold text-sm shadow-xl"
													>
														Launch Project <ArrowUpRight className="w-4 h-4" />
													</Link>
												)}
												{project.repository && (
													<Link
														href={`https://github.com/${project.repository}`}
														className="flex items-center justify-center gap-3 py-4 rounded-2xl bg-zinc-900 text-white border border-zinc-800 font-bold text-sm"
													>
														<Github className="w-4 h-4" /> Source Code
													</Link>
												)}
											</div>
										</div>

										{/* Right Side: Metadata Cards */}
										<div className="lg:col-span-4 flex flex-col gap-8">
											<div className="p-8 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/40 backdrop-blur-sm">
												<span className="block text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-[0.2em] font-bold">
													Status
												</span>
												<div
													className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full text-sm font-bold border transition-all ${statusStyles[status]}`}
												>
													<span className="relative flex h-2.5 w-2.5">
														<span
															className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
																status === "Completed"
																	? "bg-emerald-400"
																	: status === "In Progress"
																	? "bg-blue-400"
																	: "bg-zinc-400"
															}`}
														/>
														<span
															className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
																status === "Completed"
																	? "bg-emerald-500"
																	: status === "In Progress"
																	? "bg-blue-500"
																	: "bg-zinc-500"
															}`}
														/>
													</span>
													{status}
												</div>
											</div>

											<div className="p-8 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/40 backdrop-blur-sm group">
												<span className="block text-[10px] font-mono text-zinc-600 mb-4 uppercase tracking-[0.2em] font-bold">
													Tech Stack
												</span>
												<div className="flex flex-wrap gap-2.5">
													{project.tags?.map((tag) => (
														<span
															key={tag}
															className="px-4 py-1.5 bg-zinc-900 text-zinc-400 text-xs rounded-xl border border-zinc-800/60 font-mono transition-colors hover:text-white hover:border-zinc-700"
														>
															{tag}
														</span>
													))}
												</div>
											</div>
										</div>
									</div>
								</div>
							</motion.div>
						)}

						{/* TAB 2: TECHNICAL DETAILS */}
						{activeTab === "blueprint" && (
							<motion.div
								key="blueprint"
								initial={{ opacity: 0, y: 15 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -15 }}
								transition={{ duration: 0.4 }}
								className="max-w-5xl mx-auto p-8 md:p-16 lg:p-20"
							>
								{/* Technical Header Card */}
								<div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
									{project.repository && (
										<Link
											href={`https://github.com/${project.repository}`}
											target="_blank"
											className="md:col-span-7 group relative p-10 bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-500 rounded-[2.5rem] transition-all duration-500 overflow-hidden flex flex-col justify-between"
										>
											<div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-110 transition-all duration-700">
												<Github className="w-48 h-48" />
											</div>
											<div className="relative z-10">
												<div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors">
													<Github className="w-7 h-7" />
												</div>
												<h4 className="text-2xl font-bold text-white font-display mb-3">
													Open Source
												</h4>
												<p className="text-zinc-400 leading-relaxed mb-6 max-w-sm">
													View the complete source code, documentation, and
													contribution history on GitHub.
												</p>
											</div>
											<div className="inline-flex items-center gap-2.5 text-sm font-bold text-white bg-zinc-800/50 w-fit px-5 py-2.5 rounded-full border border-zinc-700/50 group-hover:bg-white group-hover:text-black transition-all">
												Explore Repository <ArrowUpRight className="w-4 h-4" />
											</div>
										</Link>
									)}

									<div className="md:col-span-5 p-10 bg-zinc-900/20 border border-zinc-800/50 rounded-[2.5rem] flex flex-col justify-between">
										<div>
											<div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6">
												<Cpu className="w-7 h-7 text-zinc-400" />
											</div>
											<h4 className="text-2xl font-bold text-white font-display mb-3">
												Specifications
											</h4>
											<ul className="space-y-4">
												<li className="flex items-center justify-between text-sm">
													<span className="text-zinc-500 font-mono">
														Platform
													</span>
													<span className="text-zinc-200 font-bold">
														{project.platform || "Web"}
													</span>
												</li>
												<li className="flex items-center justify-between text-sm">
													<span className="text-zinc-500 font-mono">
														Status
													</span>
													<span className="text-zinc-200 font-bold">
														{status}
													</span>
												</li>
												<li className="flex items-center justify-between text-sm">
													<span className="text-zinc-500 font-mono">Stack</span>
													<span className="text-zinc-200 font-bold">
														{project.tags?.length || 0} Technologies
													</span>
												</li>
											</ul>
										</div>
									</div>
								</div>

								<div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-20" />

								{/* MDX Body */}
								<div className="max-w-3xl mx-auto">
									<article className="prose prose-zinc prose-invert prose-lg prose-quoteless w-full max-w-none prose-headings:font-display prose-headings:tracking-tight prose-p:text-zinc-400 prose-p:leading-relaxed prose-strong:text-white prose-strong:font-bold prose-code:text-zinc-200 prose-code:bg-zinc-900/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-pre:rounded-3xl prose-pre:p-6 prose-a:text-white prose-a:no-underline hover:prose-a:underline">
										<Mdx code={project.body.code} />
									</article>
								</div>
							</motion.div>
						)}

						{/* TAB 3: VISUAL GALLERY */}
						{activeTab === "visuals" && (
							<motion.div
								key="visuals"
								initial={{ opacity: 0, scale: 0.98 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 1.02 }}
								transition={{ duration: 0.4 }}
								className="h-full flex flex-col p-6 md:p-12 lg:p-16"
							>
								{images.length > 0 ? (
									<div className="flex-1 relative flex items-center justify-center bg-zinc-900/30 rounded-[3rem] border border-zinc-800/50 overflow-hidden group shadow-inner">
										<AnimatePresence mode="wait">
											<motion.div
												key={currentImageIndex}
												initial={{ opacity: 0 }}
												animate={{ opacity: 1 }}
												exit={{ opacity: 0 }}
												transition={{ duration: 0.5 }}
												className="absolute inset-0"
											>
												<Image
													src={images[currentImageIndex]}
													alt="Project Screenshot"
													fill
													className="object-contain p-8 md:p-16"
												/>
											</motion.div>
										</AnimatePresence>

										{images.length > 1 && (
											<>
												<button
													onClick={prevImage}
													className="absolute left-8 p-4 bg-black/60 text-white rounded-2xl hover:bg-white hover:text-black backdrop-blur-xl transition-all active:scale-90 border border-white/10"
												>
													<ChevronLeft className="w-7 h-7" />
												</button>
												<button
													onClick={nextImage}
													className="absolute right-8 p-4 bg-black/60 text-white rounded-2xl hover:bg-white hover:text-black backdrop-blur-xl transition-all active:scale-90 border border-white/10"
												>
													<ChevronRight className="w-7 h-7" />
												</button>
												<div className="absolute bottom-10 px-6 py-2.5 bg-black/70 rounded-full text-xs font-mono font-bold text-zinc-300 backdrop-blur-2xl border border-white/10 shadow-2xl">
													{currentImageIndex + 1} / {images.length}
												</div>
											</>
										)}
									</div>
								) : (
									<div className="flex flex-col items-center justify-center h-full text-zinc-600 gap-6">
										<div className="w-24 h-24 rounded-[2rem] bg-zinc-900/50 border border-zinc-800 flex items-center justify-center">
											<ImageIcon className="w-10 h-10 opacity-30" />
										</div>
										<p className="font-mono text-sm tracking-widest uppercase">
											No additional imagery found
										</p>
									</div>
								)}
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</motion.div>
		</div>
	);
}

function TabButton({
	active,
	onClick,
	icon,
	label,
}: {
	active: boolean;
	onClick: () => void;
	icon: React.ReactNode;
	label: string;
}) {
	return (
		<button
			onClick={onClick}
			className={`flex items-center gap-2.5 px-6 py-2.5 rounded-[1rem] text-sm font-bold transition-all duration-500 whitespace-nowrap ${
				active
					? "bg-zinc-800 text-white shadow-xl ring-1 ring-white/10"
					: "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
			}`}
		>
			<span className={`${active ? "text-white" : "text-zinc-600"}`}>
				{icon}
			</span>{" "}
			<span>{label}</span>
		</button>
	);
}
