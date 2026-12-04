"use client";

import dynamic from "next/dynamic";
import {
	Component,
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { GlassPill } from "@/components/portfolio/GlassPill";
import { cn } from "@/lib/utils";

const Gung3DBustCanvas = dynamic(() => import("./Gung3DBustCanvas"), {
	ssr: false,
});

const LIGHT_BUST_SRC = "/images/profile/gung-3d-light.jpg";
const DARK_BUST_SRC = "/images/profile/gung-3d-dark.jpg";

export type Gung3DBustProps = {
	isDark: boolean;
	hasCustomModel?: boolean;
	onOpenAdaPenyu?: () => void;
	variant?: "card" | "stage";
	className?: string;
};

type WebGLErrorBoundaryProps = {
	onError?: () => void;
	children: ReactNode;
};

type WebGLErrorBoundaryState = {
	hasError: boolean;
};

class WebGLErrorBoundary extends Component<
	WebGLErrorBoundaryProps,
	WebGLErrorBoundaryState
> {
	constructor(props: WebGLErrorBoundaryProps) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError(): WebGLErrorBoundaryState {
		return { hasError: true };
	}

	componentDidCatch() {
		this.props.onError?.();
	}

	render() {
		if (this.state.hasError) {
			return null;
		}
		return this.props.children;
	}
}

function detectWebGLSupport(): boolean {
	if (typeof window === "undefined") return false;
	try {
		const canvas = document.createElement("canvas");
		const gl =
			canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ??
			canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
		return Boolean(gl);
	} catch {
		return false;
	}
}

const STAGE_UNDERLAYER_MASK =
	"radial-gradient(ellipse 68% 82% at 50% 50%, #000 58%, rgba(0,0,0,0.85) 76%, transparent 98%)";

export function Gung3DBust({
	isDark,
	hasCustomModel = false,
	onOpenAdaPenyu,
	variant = "card",
	className,
}: Gung3DBustProps): JSX.Element {
	const containerRef = useRef<HTMLDivElement>(null);
	const [inView, setInView] = useState(true);
	const [reducedMotion, setReducedMotion] = useState(false);
	const [webglReady, setWebglReady] = useState<"checking" | "yes" | "no">(
		"checking",
	);
	const [canvasReady, setCanvasReady] = useState(false);

	const isStage = variant === "stage";

	useEffect(() => {
		setWebglReady(detectWebGLSupport() ? "yes" : "no");

		if (typeof window !== "undefined" && "matchMedia" in window) {
			const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
			setReducedMotion(mq.matches);
			const handleChange = (event: MediaQueryListEvent) => {
				setReducedMotion(event.matches);
			};
			mq.addEventListener("change", handleChange);
			return () => mq.removeEventListener("change", handleChange);
		}
		return undefined;
	}, []);

	useEffect(() => {
		const node = containerRef.current;
		if (!node || typeof IntersectionObserver === "undefined") {
			setInView(true);
			return undefined;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (entry) {
					setInView(entry.isIntersecting);
				}
			},
			{ rootMargin: "120px" },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const handleCanvasReady = useCallback(() => {
		setCanvasReady(true);
	}, []);

	const handleWebGLFallback = useCallback(() => {
		setCanvasReady(false);
		setWebglReady("no");
	}, []);

	const showUnderlayer = !canvasReady || webglReady !== "yes";

	return (
		<div
			ref={containerRef}
			role="img"
			aria-label="Interactive 3D matte clay bust of Gung. Move cursor for parallax and lens reflections, drag to tilt, click to bounce."
			className={cn(
				isStage
					? "relative h-full w-full select-none overflow-hidden"
					: "relative h-[304px] sm:h-[320px] w-full overflow-hidden rounded-3xl lg:rounded-[32px] ring-1 ring-black/[0.05] dark:ring-white/10 select-none bg-[#D8DDD2] dark:bg-[#121514] transition-colors duration-500",
				className,
			)}
			style={
				!isStage
					? {
							background: isDark
								? "radial-gradient(circle at 50% 40%, #1F2723 0%, #111413 78%, #0C0E0D 100%)"
								: "radial-gradient(circle at 46% 36%, #EAEBE2 0%, #DCE1D6 68%, #CFD7C9 100%)",
					  }
					: undefined
			}
		>
			{/* Instant Frame-0 Artwork Underlayer + Zero-Flash WebGL-Disabled Fallback */}
			<div
				aria-hidden="true"
				className={cn(
					"pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
					showUnderlayer ? "opacity-100" : "opacity-0",
				)}
				style={
					isStage
						? {
								maskImage: STAGE_UNDERLAYER_MASK,
								WebkitMaskImage: STAGE_UNDERLAYER_MASK,
						  }
						: undefined
				}
			>
				<img
					src={LIGHT_BUST_SRC}
					alt=""
					decoding="async"
					draggable={false}
					className={cn(
						"absolute inset-0 h-full w-full select-none transition-opacity duration-500",
						isStage
							? "scale-[1.04] object-contain object-center"
							: "scale-[1.06] object-cover object-center",
						isDark ? "opacity-0" : "opacity-100",
					)}
				/>
				<img
					src={DARK_BUST_SRC}
					alt=""
					decoding="async"
					draggable={false}
					className={cn(
						"absolute inset-0 h-full w-full select-none transition-opacity duration-500",
						isStage
							? "scale-[1.04] object-contain object-center"
							: "scale-[1.06] object-cover object-center",
						isDark ? "opacity-100" : "opacity-0",
					)}
				/>
			</div>

			{/* Interactive Three.js WebGL 2.5D Clay Shader Layer */}
			{webglReady === "yes" ? (
				<div
					className={cn(
						"relative z-[1] h-full w-full transition-opacity duration-200",
						canvasReady ? "opacity-100" : "opacity-0",
					)}
				>
					<WebGLErrorBoundary onError={handleWebGLFallback}>
						<Gung3DBustCanvas
							isDark={isDark}
							hasCustomModel={hasCustomModel}
							onOpenAdaPenyu={onOpenAdaPenyu}
							variant={variant}
							inView={inView}
							reducedMotion={reducedMotion}
							onReady={handleCanvasReady}
							onContextLost={handleWebGLFallback}
						/>
					</WebGLErrorBoundary>
				</div>
			) : null}

			{/* Card-Only Senbuzy Viewfinder Corners (3 '+' marks — top-right reserved for 3D pill) */}
			{!isStage ? (
				<>
					<span
						aria-hidden="true"
						className="pointer-events-none absolute left-4 top-4 z-10 select-none text-[10px] leading-none text-black/25 dark:text-white/25"
					>
						+
					</span>
					<span
						aria-hidden="true"
						className="pointer-events-none absolute bottom-4 left-4 z-10 select-none text-[10px] leading-none text-black/25 dark:text-white/25"
					>
						+
					</span>
					<span
						aria-hidden="true"
						className="pointer-events-none absolute bottom-4 right-4 z-10 select-none text-[10px] leading-none text-black/25 dark:text-white/25"
					>
						+
					</span>

					<div className="pointer-events-none absolute right-4 top-4 z-10">
						<GlassPill
							as="span"
							tint={isDark ? "dark" : "default"}
							className="h-6 text-[11px] font-medium tracking-tight"
							contentClassName="px-2.5"
						>
							{hasCustomModel ? "3D · Drag" : "3D"}
						</GlassPill>
					</div>
				</>
			) : null}
		</div>
	);
}

export default Gung3DBust;
