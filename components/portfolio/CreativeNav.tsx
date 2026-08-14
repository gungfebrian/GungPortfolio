"use client";

import { Search } from "lucide-react";
import Link from "next/link";

type Props = {
	searchQuery?: string;
	onSearchChange?: (value: string) => void;
};

export function CreativeNav({ searchQuery, onSearchChange }: Props) {
	return (
		<header className="portfolio-nav" aria-label="Primary navigation">
			<Link href="/" className="portfolio-wordmark">
				Gung Febrian
			</Link>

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
					<Link href="/#about">About</Link>
					<Link href="/contact">Contact</Link>
					<Link className="portfolio-nav-dot" href="/contact" aria-label="Contact Gung Febrian">
						<span />
					</Link>
				</nav>
			</div>
		</header>
	);
}
