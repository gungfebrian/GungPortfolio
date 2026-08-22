"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HomepageChapter } from "@/lib/portfolio-content";

type Props = {
	searchQuery?: string;
	onSearchChange?: (value: string) => void;
	chapters?: readonly HomepageChapter[];
};

export function CreativeNav({ searchQuery, onSearchChange, chapters }: Props) {
	const [activeHref, setActiveHref] = useState<HomepageChapter["href"] | undefined>(
		chapters?.[0]?.href,
	);

	useEffect(() => {
		if (!chapters?.length) return;
		setActiveHref(chapters[0].href);

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const chapter = chapters.find(({ href }) => href === `#${entry.target.id}`);
					if (chapter) setActiveHref(chapter.href);
				}
			},
			{ rootMargin: "-35% 0px -55%", threshold: 0 },
		);

		for (const chapter of chapters) {
			const element = document.getElementById(chapter.href.slice(1));
			if (element) observer.observe(element);
		}

		return () => observer.disconnect();
	}, [chapters]);

	return (
		<header className="portfolio-nav" aria-label="Primary navigation">
			<Link href="/" className="portfolio-wordmark">
				Gung Febrian
			</Link>

			{chapters && (
				<nav className="museum-chapter-nav" aria-label="Homepage chapters">
					{chapters.map((chapter) => (
						<Link
							key={chapter.id}
							href={chapter.href}
							aria-current={activeHref === chapter.href ? "location" : undefined}
						>
							<span>{chapter.id}</span>
							<strong>{chapter.label}</strong>
						</Link>
					))}
				</nav>
			)}

			<div className="portfolio-nav-cluster">
				{onSearchChange && (
					<label className="portfolio-search">
						<span className="sr-only">Search projects</span>
						<Search aria-hidden="true" size={15} strokeWidth={1.8} />
						<input
							value={searchQuery}
							onChange={(event) => onSearchChange(event.target.value)}
							placeholder="Search work"
						/>
					</label>
				)}
				<nav className="portfolio-nav-pill">
					<Link href="/projects">Projects</Link>
					{!chapters && <Link href="/#entrance">Entrance</Link>}
					<Link href="/contact">Contact</Link>
					<Link className="portfolio-nav-dot" href="/contact" aria-label="Contact Gung Febrian">
						<span />
					</Link>
				</nav>
			</div>
		</header>
	);
}
