"use client";

import { CreativeNav } from "@/components/portfolio/CreativeNav";
import { matchesProjectQuery } from "@/lib/portfolio";
import { allProjects } from "contentlayer/generated";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const filters = ["All", "AI", "Robotics", "Physical Computing"] as const;

function matchesFilter(tags: string[] | undefined, filter: (typeof filters)[number]) {
	if (filter === "All") return true;
	const normalized = (tags ?? []).map((tag) => tag.toLowerCase());
	if (filter === "AI") {
		return normalized.some((tag) => ["ai", "computer vision", "metric learning", "deep learning"].includes(tag));
	}
	if (filter === "Robotics") {
		return normalized.some((tag) => ["robotics", "hardware", "embedded"].includes(tag));
	}
	return normalized.some((tag) => ["iot", "electronics", "esp32", "physical computing"].includes(tag));
}

export default function ProjectsPage() {
	const [searchQuery, setSearchQuery] = useState("");
	const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

	const projects = useMemo(
		() =>
			allProjects
				.filter((project) => project.published)
				.filter((project) => matchesProjectQuery(project, searchQuery))
				.filter((project) => matchesFilter(project.tags, activeFilter))
				.sort((a, b) => {
					const featuredA = a.tags?.includes("Featured") ? 1 : 0;
					const featuredB = b.tags?.includes("Featured") ? 1 : 0;
					if (featuredA !== featuredB) return featuredB - featuredA;
					return new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime();
				}),
		[activeFilter, searchQuery],
	);

	return (
		<main className="portfolio-shell projects-shell">
			<CreativeNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />

			<section className="projects-intro">
				<p className="projects-kicker">Engineering log · 2025—2026</p>
				<h1>
					Systems built to <span>see, think, and move.</span>
				</h1>
				<p className="projects-summary">
					A working archive across computer vision, software, embedded systems,
					and robotics. The newest entries are pulled from my current Notion research.
				</p>
			</section>

			<div className="project-filter-row" aria-label="Filter projects">
				{filters.map((filter) => (
					<button
						key={filter}
						onClick={() => setActiveFilter(filter)}
						aria-pressed={activeFilter === filter}
					>
						{filter}
					</button>
				))}
			</div>

			<section className="project-log" aria-live="polite">
				<div className="project-log-header">
					<span>{String(projects.length).padStart(2, "0")} systems</span>
					<span>Newest evidence first</span>
				</div>
				{projects.length === 0 ? (
					<div className="project-empty">
						<h2>No matching systems.</h2>
						<button onClick={() => { setSearchQuery(""); setActiveFilter("All"); }}>
							Clear filters
						</button>
					</div>
				) : (
					projects.map((project, index) => (
						<Link key={project.slug} href={`/projects/${project.slug}`} className="project-log-row">
							<span className="project-log-number">{String(index + 1).padStart(2, "0")}</span>
							<div className="project-log-title">
								<span>{project.status}</span>
								<h2>{project.title}</h2>
								<p>{project.teaser || project.description}</p>
							</div>
							<div className="project-log-image">
								{project.image ? (
									<Image
										src={project.image}
										alt=""
										fill
										priority={index === 0}
										sizes="260px"
									/>
								) : (
									<div className="project-image-fallback">Image coming later</div>
								)}
							</div>
							<div className="project-log-meta">
								<span>{project.platform || project.tags?.[0] || "Experiment"}</span>
								<time>{project.date ? new Date(project.date).getFullYear() : "—"}</time>
								<ArrowRight aria-hidden="true" size={20} />
							</div>
						</Link>
					))
				)}
			</section>
		</main>
	);
}
