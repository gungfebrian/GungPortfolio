"use client";

import { useEffect, useRef, useState } from "react";
import { ArchiveGateway } from "@/components/portfolio/ArchiveGateway";
import { ChapterHold } from "@/components/portfolio/ChapterHold";
import { ClawdeliusMaximoules } from "@/components/portfolio/ClawdeliusMaximoules";
import { IntroPortal } from "@/components/portfolio/IntroPortal";
import { MuseumChrome } from "@/components/portfolio/MuseumChrome";
import { SelectedSystemsChapter } from "@/components/portfolio/SelectedSystemsChapter";
import { SimplePortfolio } from "@/components/portfolio/SimplePortfolio";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import type { CatalogProject } from "@/lib/archive";
import {
	HOMEPAGE_ROOM_ORDER,
	type PortfolioMode,
	portfolioModeUrl,
	resolvePortfolioMode,
} from "@/lib/portfolio-content";

const HOMEPAGE_ROOMS = {
	entrance: IntroPortal,
	relic: ClawdeliusMaximoules,
	"featured-exhibit": SelectedSystemsChapter,
	"archive-gateway": ArchiveGateway,
} as const;

type PortfolioHomeProps = {
	projects: readonly CatalogProject[];
	hasCustom3dModel?: boolean;
};

export function PortfolioHome({
	projects,
	hasCustom3dModel = false,
}: PortfolioHomeProps) {
	const [mode, setMode] = useState<PortfolioMode>("simple");
	const hasMounted = useRef(false);

	useEffect(() => {
		const syncMode = () => {
			setMode(resolvePortfolioMode(window.location.search));
		};
		syncMode();
		window.addEventListener("popstate", syncMode);
		return () => window.removeEventListener("popstate", syncMode);
	}, []);

	useEffect(() => {
		if (mode !== "creative") return;
		const previousBodyBg = document.body.style.backgroundColor;
		document.documentElement.classList.remove("dark");
		document.body.style.backgroundColor = "#07111A";
		return () => {
			document.body.style.backgroundColor = previousBodyBg;
		};
	}, [mode]);

	useEffect(() => {
		if (!hasMounted.current) {
			hasMounted.current = true;
			return;
		}
		window.scrollTo({ top: 0, behavior: "auto" });
	}, [mode]);

	const switchMode = (next: PortfolioMode) => {
		if (next === mode) return;
		setMode(next);
		window.history.replaceState(
			window.history.state,
			"",
			portfolioModeUrl(window.location.href, next),
		);
		window.scrollTo({ top: 0, behavior: "auto" });
	};

	return (
		<div>
			{/*
			 * Chrome stays outside `#smooth-content` so ScrollSmoother's transform
			 * never becomes its containing block in Creative mode, and a plain
			 * wrapper keeps the route's first child non-fixed for Next auto-scroll.
			 */}
			<MuseumChrome mode={mode} onModeChange={switchMode} />

			{mode === "simple" ? (
				<SimplePortfolio
					projects={projects}
					hasCustom3dModel={hasCustom3dModel}
				/>
			) : (
				<div key="creative">
					<SmoothScroll>
						<main
							id="main-content"
							tabIndex={-1}
							className="portfolio-shell home-shell !bg-archive-obsidian focus:outline-none"
						>
							<h1 className="sr-only">Gung Febrian — engineering portfolio</h1>
							{HOMEPAGE_ROOM_ORDER.map((roomId) => {
								const Room = HOMEPAGE_ROOMS[roomId];
								return <Room key={roomId} />;
							})}
						</main>
						<ChapterHold />
					</SmoothScroll>
				</div>
			)}
		</div>
	);
}
