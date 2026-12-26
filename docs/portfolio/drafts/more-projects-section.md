# Draft Archive — Homepage `More projects` Section

Archived from `components/portfolio/SimplePortfolio.tsx` when the homepage was
simplified to flow directly from the 4-row featured Bento grid into a centered
`Show all projects` Liquid-Glass CTA strip and the `Experience.` directory.

> **Git preservation:** The full pre-removal repository state (including tests
> and skeleton layout) is also preserved on git branch
> `draft/more-projects-home`.

## Restoration Notes

To restore the homepage `More projects` shelf into
`components/portfolio/SimplePortfolio.tsx`:

1. Restore imports from `@/lib/archive` (`catalogYear`, `primaryDiscipline`) and
   `./PortfolioSkeleton` (`MediaWellSkeleton`).
2. Restore the constants, helper functions, and `ProjectPlaceholderVisual`
   component below at module scope in `SimplePortfolio.tsx`.
3. Restore `activeFilter` state, `filteredProjects` and `visibleProjects`
   `useMemo` hooks, and `moreCardMotionProps` inside `SimplePortfolio`.
4. Replace the centered `Show all projects` CTA strip below the Bento grid with
   the `<motion.section id="mobile-projects" ...>` JSX block below, and remove
   `domId="mobile-projects"` from the `ada-flagship` `BentoPhysicsItem` if you
   want the mobile dock `Projects` tab to scroll to this shelf instead of the
   featured Bento projects.
5. Restore the 3-card shelf skeleton in `app/loading.tsx`.

---

## Constants & Ranking Helpers

```tsx
const WORK_FILTERS = [
	"All",
	"iOS & macOS",
	"Vision & AI",
	"Robotics & IoT",
] as const;

type WorkFilter = typeof WORK_FILTERS[number];

const FEATURED_BENTO_SLUGS = new Set([
	"ada-penyu",
	"botcil-buddy",
	"dodoro",
	"word-catch",
]);

const MORE_PRIORITY_SLUGS = [
	"albert-dog-robot",
	"sea-turtle-photo-id",
] as const;

const IOS_MACOS_TAGS = new Set([
	"ios",
	"macos",
	"swift",
	"swiftui",
	"core ml",
	"apple vision",
	"core bluetooth",
	"swiftdata",
	"mapkit",
	"avfoundation",
	"naturallanguage",
]);

const VISION_AI_TAGS = new Set([
	"computer vision",
	"ai",
	"artificial intelligence",
	"core ml",
	"apple vision",
	"ml kit",
	"metric learning",
	"deep learning",
	"roboflow",
	"opencv",
	"yolo",
	"tensorflow.js",
	"naturallanguage",
]);

const ROBOTICS_IOT_TAGS = new Set([
	"robotics",
	"iot",
	"esp32",
	"embedded systems",
	"electronics",
	"raspberry pi 4",
	"autonomous navigation",
	"3d printing",
	"core bluetooth",
	"hardware",
]);

const VERIFIED_PROJECT_ARTWORK: Record<
	string,
	{
		src: string;
		mode:
			| "cover-top"
			| "contain"
			| "warm-contain"
			| "cropped-bottom"
			| "botcil";
		alt: string;
	}
> = {
	"ada-penyu": {
		src: "/showcase-assets/01-adapenyu/mac-overview.webp",
		mode: "cover-top",
		alt: "AdaPenyu for Mac analytics workspace",
	},
	"botcil-buddy": {
		src: "/showcase-assets/02-botcil/dashboard-main.png",
		mode: "botcil",
		alt: "Botcil / Buddy macOS dashboard and AI desk companion robot",
	},
	dodoro: {
		src: "/showcase-assets/03-dodoro/dodoro-poster.jpg",
		mode: "cover-top",
		alt: "Dodoro spin-wheel focus timer showcase",
	},
	"on-device-spam-check": {
		src: "/images/projects/spam-check-hero.png",
		mode: "contain",
		alt: "On-Device Spam Check iOS icon",
	},
	"word-catch": {
		src: "/showcase-assets/04-wordcatch/wordcatch-gameplay.png",
		mode: "cropped-bottom",
		alt: "WordCatch bilingual vocabulary iOS gameplay",
	},
	"virtual-button": {
		src: "/showcase-assets/05-other/virtualbutton-wiring.png",
		mode: "contain",
		alt: "VirtualButton ESP32-WROOM GPIO wiring schematic",
	},
};

function projectInitial(title: string): string {
	const match = title.trim().match(/[A-Za-z0-9]/);
	return match ? match[0].toUpperCase() : "P";
}

const INITIAL_MORE_LIMIT = 3;

function matchesWorkFilter(
	project: CatalogProject,
	filter: WorkFilter,
): boolean {
	if (filter === "All") {
		return true;
	}

	const normalizedTags = (project.tags ?? []).map((tag) =>
		tag.trim().toLowerCase(),
	);
	const normalizedPlatform = (project.platform ?? "").toLowerCase();

	if (filter === "iOS & macOS") {
		return (
			normalizedTags.some((tag) => IOS_MACOS_TAGS.has(tag)) ||
			normalizedPlatform.includes("ios") ||
			normalizedPlatform.includes("macos") ||
			normalizedPlatform.includes("ipados")
		);
	}

	if (filter === "Vision & AI") {
		return normalizedTags.some((tag) => VISION_AI_TAGS.has(tag));
	}

	return (
		normalizedTags.some((tag) => ROBOTICS_IOT_TAGS.has(tag)) ||
		normalizedPlatform.includes("iot") ||
		normalizedPlatform.includes("robotics") ||
		normalizedPlatform.includes("embedded") ||
		normalizedPlatform.includes("esp32")
	);
}

function getAllProjectsRank(project: CatalogProject): number {
	const priorityIndex = MORE_PRIORITY_SLUGS.indexOf(
		project.slug as typeof MORE_PRIORITY_SLUGS[number],
	);
	if (priorityIndex !== -1) {
		return priorityIndex;
	}
	if (project.status === "Upcoming") {
		return 30;
	}
	if (FEATURED_BENTO_SLUGS.has(project.slug)) {
		return 20;
	}
	return 10;
}
```

---

## `ProjectPlaceholderVisual` Component

```tsx
/**
 * Clean real-asset preview or minimalist single-letter initial monogram
 * (`S` for Sentinel, `G` for Green Rover, `H` for Hydra, etc.) for cards
 * without dedicated photography.
 */
function ProjectPlaceholderVisual({ project }: { project: CatalogProject }) {
	const verified = VERIFIED_PROJECT_ARTWORK[project.slug];
	const verifiedSrc = verified?.src;
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		setLoaded(false);
	}, [verifiedSrc]);

	if (verified) {
		const imageFadeClass = loaded ? "opacity-100" : "opacity-0";

		if (verified.mode === "cover-top") {
			return (
				<span className="relative block h-full w-full overflow-hidden rounded-2xl bg-[#F3F3F3] ring-1 ring-black/[0.05] dark:bg-[#141414] dark:ring-white/10">
					<MediaWellSkeleton loaded={loaded} />
					<Image
						src={verified.src}
						alt={verified.alt}
						fill
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
						onLoad={() => setLoaded(true)}
						onError={() => setLoaded(true)}
						className={`object-cover object-top transition-[transform,opacity] duration-300 group-hover:scale-[1.03] ${imageFadeClass}`}
					/>
				</span>
			);
		}

		if (verified.mode === "botcil") {
			return (
				<span className="relative block h-full w-full overflow-hidden rounded-2xl bg-[#EAF9FF] ring-1 ring-[#9FD8F5] dark:bg-[#0D141E] dark:ring-[#2B3D4F]">
					<MediaWellSkeleton loaded={loaded} />
					<Image
						src={verified.src}
						alt={verified.alt}
						fill
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
						onLoad={() => setLoaded(true)}
						onError={() => setLoaded(true)}
						className={`object-cover object-top transition-[transform,opacity] duration-300 group-hover:scale-[1.03] ${imageFadeClass}`}
					/>
				</span>
			);
		}

		if (verified.mode === "cropped-bottom") {
			return (
				<span className="relative block h-full w-full overflow-hidden rounded-2xl bg-[#FFF8EB] ring-1 ring-black/[0.05] dark:bg-[#1B1916] dark:ring-white/10">
					<MediaWellSkeleton loaded={loaded} />
					<Image
						src={verified.src}
						alt={verified.alt}
						fill
						sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
						onLoad={() => setLoaded(true)}
						onError={() => setLoaded(true)}
						className={`scale-[1.07] object-cover object-bottom transition-[transform,opacity] duration-300 group-hover:scale-[1.1] ${imageFadeClass}`}
					/>
				</span>
			);
		}

		return (
			<span
				className={`relative block h-full w-full overflow-hidden rounded-2xl ring-1 ring-black/[0.05] dark:ring-white/10 ${
					verified.mode === "warm-contain"
						? "bg-[#FAF8F4] dark:bg-[#191817]"
						: "bg-white dark:bg-[#17181C]"
				}`}
			>
				<MediaWellSkeleton loaded={loaded} />
				<Image
					src={verified.src}
					alt={verified.alt}
					fill
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
					onLoad={() => setLoaded(true)}
					onError={() => setLoaded(true)}
					className={`object-contain p-5 transition-[transform,opacity] duration-300 group-hover:scale-[1.03] ${imageFadeClass}`}
				/>
			</span>
		);
	}

	return (
		<span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F3F3F1] ring-1 ring-black/[0.05] dark:bg-[#16171A] dark:ring-white/[0.08]">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.85),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_68%)]"
			/>
			<span
				aria-hidden="true"
				className="relative select-none text-[60px] font-semibold leading-none tracking-[-0.05em] text-[#121212]/80 transition-transform duration-300 group-hover:scale-105 dark:text-white/85 sm:text-[66px]"
			>
				{projectInitial(project.title)}
			</span>
		</span>
	);
}
```

---

## Component State, Memos & Motion Props

```tsx
const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");

const filteredProjects = useMemo(() => {
	const list = projects.filter((project) =>
		matchesWorkFilter(project, activeFilter),
	);
	if (activeFilter === "All") {
		return [...list].sort(
			(a, b) => getAllProjectsRank(a) - getAllProjectsRank(b),
		);
	}
	return list;
}, [projects, activeFilter]);

const visibleProjects = useMemo(() => {
	if (activeFilter !== "All") return filteredProjects;
	return filteredProjects.slice(0, INITIAL_MORE_LIMIT);
}, [activeFilter, filteredProjects]);

const moreCardMotionProps = {
	whileHover: reducedMotion ? undefined : { y: -4 },
	whileTap: reducedMotion ? undefined : { scale: 0.98 },
	transition: {
		type: "spring" as const,
		stiffness: 320,
		damping: 24,
	},
};
```

---

## `More projects` JSX Section

```tsx
{/* Lower Band 1 — Compact More Projects Shelf */}
<motion.section
	id="mobile-projects"
	aria-labelledby="more-projects-heading"
	className="mx-auto mt-14 max-w-[1440px] scroll-mt-6 px-4 sm:px-8 lg:mt-16 lg:px-12"
	{...sectionRevealProps}
>
	<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
		<h2
			id="more-projects-heading"
			className="text-[28px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#121212] dark:text-white sm:text-[32px]"
		>
			{activeFilter === "All" ? "More projects" : activeFilter}
		</h2>

		<div
			role="group"
			aria-label="Filter projects by discipline"
			className="flex flex-wrap items-center gap-2"
		>
			{WORK_FILTERS.map((option) => {
				const isActive = activeFilter === option;
				return (
					<button
						key={option}
						type="button"
						aria-pressed={isActive}
						onClick={() => setActiveFilter(option)}
						className={`inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] ${
							isActive
								? "bg-[#121212] text-white dark:bg-white dark:text-[#121212]"
								: "bg-white text-[#666666] ring-1 ring-black/[0.05] hover:text-[#121212] dark:bg-[#161616] dark:text-[#9E9E9E] dark:ring-white/10 dark:hover:text-white"
						}`}
					>
						{option}
					</button>
				);
			})}
		</div>
	</div>

	<div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
		{visibleProjects.map((project) => (
			<motion.button
				key={project.slug}
				type="button"
				onClick={() => openProjectBySlug(project.slug)}
				{...moreCardMotionProps}
				className="group flex min-w-0 cursor-pointer flex-col rounded-3xl bg-white p-4 text-left ring-1 ring-black/[0.05] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] dark:bg-[#161616] dark:ring-white/10 lg:rounded-[32px]"
			>
				<span className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl">
					<ProjectPlaceholderVisual project={project} />
				</span>

				<span className="mt-3 flex w-full items-center justify-between gap-2 text-[12px] font-medium text-[#666666] dark:text-[#9E9E9E]">
					<span className="truncate">
						{project.platform || primaryDiscipline(project)}
					</span>
					<span className="shrink-0 tabular-nums">
						{catalogYear(project)}
					</span>
				</span>

				<span className="mt-2 block truncate text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#121212] dark:text-white">
					{project.title}
				</span>

				{(project.teaser || project.description) && (
					<span className="mt-1 block truncate text-[14px] leading-[1.45] text-[#666666] dark:text-[#9E9E9E]">
						{project.teaser || project.description}
					</span>
				)}
			</motion.button>
		))}
	</div>

	{activeFilter === "All" &&
		filteredProjects.length > INITIAL_MORE_LIMIT && (
			<div className="mt-6 flex justify-center">
				<Link
					href="/projects"
					className="inline-flex rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
				>
					<GlassPill
						as="span"
						className="h-12"
						contentClassName="gap-1.5 px-6 text-[14px] font-medium"
					>
						<span>Show all projects ({projects.length})</span>
						<span aria-hidden="true" className="opacity-60">
							↗
						</span>
					</GlassPill>
				</Link>
			</div>
		)}
</motion.section>
```
