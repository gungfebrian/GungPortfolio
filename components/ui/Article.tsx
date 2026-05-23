"use client";

import type { Project } from "@/.contentlayer/generated";
import Link from "next/link";
import Image from "next/image";
import { Eye, ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
	project: Project;
	views: number;
	compact?: boolean;
};

export const Article: React.FC<Props> = ({ project, views, compact = false }) => {
	return (
		<Link href={`/projects/${project.slug}`} className="block group/article h-full">
			<article
				className={`relative h-full flex flex-col ${compact ? "p-4" : "p-6 md:p-8"}`}
			>
				{/* Image */}
				<div
					className={`relative w-full overflow-hidden border border-zinc-800/50 group-hover/article:border-zinc-700/50 transition-all duration-500 shadow-lg ${
						compact ? "aspect-[16/10] rounded-xl" : "aspect-[16/10] rounded-2xl"
					}`}
				>
					{project.image ? (
						<Image
							src={project.image}
							alt={project.title}
							fill
							className="object-cover transition-transform duration-700 ease-out group-hover/article:scale-105 group-hover/article:brightness-110"
						/>
					) : (
						<div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
							<span className="text-4xl font-black text-zinc-800 font-display">
								{project.title[0]}
							</span>
						</div>
					)}
					<div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent opacity-60 group-hover/article:opacity-40 transition-opacity duration-500" />

					{/* View count */}
					<div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 flex items-center gap-1.5">
						<Eye className="w-3 h-3 text-zinc-400" />
						<span className="text-[10px] font-bold text-zinc-200 font-mono tracking-wider">
							{Intl.NumberFormat("en-US", { notation: "compact" }).format(views)}
						</span>
					</div>
				</div>

				{/* Content */}
				<div className={`flex flex-col flex-1 ${compact ? "mt-4" : "mt-6"}`}>
					{/* Status + Date */}
					<div className="flex items-center gap-3 mb-3">
						{project.status && (
							<div className="flex items-center gap-1.5">
								<span className="relative flex h-1.5 w-1.5">
									<span
										className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
											project.status === "Completed"
												? "bg-emerald-400"
												: project.status === "In Progress"
												? "bg-blue-400"
												: "bg-zinc-400"
										}`}
									/>
									<span
										className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
											project.status === "Completed"
												? "bg-emerald-500"
												: project.status === "In Progress"
												? "bg-blue-500"
												: "bg-zinc-500"
										}`}
									/>
								</span>
								<span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest font-mono">
									{project.status}
								</span>
							</div>
						)}
						{project.date && (
							<div className="flex items-center gap-1.5 text-zinc-600">
								<Calendar className="w-3 h-3" />
								<span className="text-[9px] font-bold uppercase tracking-widest font-mono">
									{new Date(project.date).getFullYear()}
								</span>
							</div>
						)}
					</div>

					{/* Title */}
					<h2
						className={`font-bold text-white font-display tracking-tight group-hover/article:text-white transition-colors duration-300 ${
							compact ? "text-lg leading-snug mb-3 line-clamp-2" : "text-2xl md:text-3xl mb-4"
						}`}
					>
						{project.title}
					</h2>

					{/* Description — hidden in compact */}
					{!compact && (
						<p className="text-sm md:text-base text-zinc-400 group-hover/article:text-zinc-300 transition-colors duration-300 line-clamp-3 leading-relaxed mb-6 font-light">
							{project.teaser || project.description}
						</p>
					)}

					{/* Tags + CTA */}
					<div
						className={`mt-auto border-t border-zinc-800/60 flex items-center justify-between gap-3 ${
							compact ? "pt-3" : "pt-5"
						}`}
					>
						<div className="flex flex-wrap gap-1.5 overflow-hidden max-h-6">
							{project.tags?.slice(0, compact ? 2 : 3).map((tag) => (
								<span
									key={tag}
									className="text-[9px] px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-500 border border-zinc-800/50 group-hover/article:border-zinc-700/50 group-hover/article:text-zinc-400 transition-all font-mono font-bold uppercase tracking-wider"
								>
									{tag}
								</span>
							))}
						</div>

						<motion.div
							whileHover={{ x: 3 }}
							className="flex items-center gap-1.5 text-white text-[10px] font-bold uppercase tracking-widest whitespace-nowrap shrink-0"
						>
							View
							<ArrowRight className="w-3.5 h-3.5" />
						</motion.div>
					</div>
				</div>
			</article>
		</Link>
	);
};
