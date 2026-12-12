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
import { BustStageSkeleton } from "@/components/portfolio/PortfolioSkeleton";
import { cn } from "@/lib/utils";

const Gung3DBustCanvas = dynamic(() => import("./Gung3DBustCanvas"), {
	ssr: false,
});

export type Gung3DBustProps = {
	isDark: boolean;
	hasCustomModel?: boolean;
	paused?: boolean;
	onOpenAdaPenyu?: () => void;
	onReady?: () => void;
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

export function Gung3DBust({
	isDark,
	hasCustomModel = false,
	paused = false,
	onOpenAdaPenyu,
	onReady,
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
		const supported = detectWebGLSupport();
		setWebglReady(supported ? "yes" : "no");
		if (!supported) {
			onReady?.();
		}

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
	}, [onReady]);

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
		onReady?.();
	}, [onReady]);

	const handleWebGLFallback = useCallback(() => {
		setCanvasReady(false);
		setWebglReady("no");
		onReady?.();
	}, [onReady]);

	const showStaticFallback = webglReady === "no";

	return (
		<div
			ref={containerRef}
			role="img"
			aria-label="Interactive 3D matte clay bust of Gung. Move cursor for parallax and lens reflections, drag to tilt, click to bounce."
			className={cn(
				isStage
					? "relative h-full w-full select-none overflow-hidden"
					: "relative h-[304px] sm:h-[320px] w-full overflow-hidden rounded-3xl lg:rounded-[32px] ring-1 ring-black/[0.05] dark:ring-white/10 select-none bg-[#D8DDD2] dark:bg-[#121514] bg-[radial-gradient(circle_at_46%_36%,#EAEBE2_0%,#DCE1D6_68%,#CFD7C9_100%)] dark:bg-[radial-gradient(circle_at_50%_40%,#1F2723_0%,#111413_78%,#0C0E0D_100%)] transition-colors duration-500",
				className,
			)}
		>
			{/* Architectural Sculpted Bust Skeleton While 3D Streams (or Calm Static Fallback Without WebGL; zero preloaded raster photos) */}
			<div
				aria-hidden="true"
				className={cn(
					"pointer-events-none absolute inset-0 z-0 transition-opacity duration-300",
					!showStaticFallback && canvasReady ? "opacity-0" : "opacity-100",
				)}
			>
				<BustStageSkeleton staticFallback={showStaticFallback || canvasReady} />
			</div>

			{/* Interactive Three.js WebGL Clay Bust Layer */}
			{webglReady === "yes" ? (
				<div
					className={cn(
						"relative z-[1] h-full w-full transition-opacity duration-300",
						canvasReady ? "opacity-100" : "opacity-0",
					)}
				>
					<WebGLErrorBoundary onError={handleWebGLFallback}>
						<Gung3DBustCanvas
							isDark={isDark}
							hasCustomModel={hasCustomModel}
							paused={paused}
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

			{/* Card-Only 3D Drag Pill */}
			{!isStage ? (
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
			) : null}
		</div>
	);
}

export default Gung3DBust;
