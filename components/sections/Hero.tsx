"use client";
import Link from "next/link";
import Particles from "@/components/ui/Particles";
import { ArrowDown } from "lucide-react";
import {
	motion,
	useScroll,
	useTransform,
	useSpring,
	useMotionTemplate,
} from "framer-motion";
import { useRef } from "react";
import { useMousePosition } from "@/lib/mouse";

export default function Hero() {
	const ref = useRef<HTMLDivElement>(null);
	const mousePosition = useMousePosition();
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"],
	});

	const smooth = useSpring(scrollYProgress, {
		stiffness: 80,
		damping: 25,
		restDelta: 0.001,
	});

	// Spotlight movement
	const mouseX = useSpring(mousePosition.x, { stiffness: 150, damping: 30 });
	const mouseY = useSpring(mousePosition.y, { stiffness: 150, damping: 30 });
	const spotlightBackground = useMotionTemplate`radial-gradient(650px at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.07), transparent 80%)`;

	// ── Scroll-out = OPPOSITE of entry ──
	const particlesY = useTransform(smooth, [0, 1], ["0%", "-20%"]);
	const particlesOpacity = useTransform(smooth, [0, 0.6], [1, 0]);

	const nameY = useTransform(smooth, [0, 0.6], ["0%", "-60%"]);
	const nameScale = useTransform(smooth, [0, 0.5], [1, 1.2]);
	const nameOpacity = useTransform(smooth, [0.15, 0.4], [1, 0]);
	const nameBlur = useTransform(smooth, [0, 0.5], [0, 12]);

	const taglineY = useTransform(smooth, [0, 0.5], ["0%", "-120%"]);
	const taglineOpacity = useTransform(smooth, [0.08, 0.25], [1, 0]);
	const taglineBlur = useTransform(smooth, [0, 0.4], [0, 8]);

	const ctaY = useTransform(smooth, [0, 0.4], ["0%", "-180%"]);
	const ctaOpacity = useTransform(smooth, [0.05, 0.2], [1, 0]);
	const ctaBlur = useTransform(smooth, [0, 0.35], [0, 6]);

	const nameFilter = useMotionTemplate`blur(${nameBlur}px)`;
	const taglineFilter = useMotionTemplate`blur(${taglineBlur}px)`;
	const ctaFilter = useMotionTemplate`blur(${ctaBlur}px)`;

	const scrollIndOpacity = useTransform(smooth, [0, 0.05], [1, 0]);

	const line1Y = useTransform(smooth, [0, 1], ["0%", "-40%"]);
	const line2Y = useTransform(smooth, [0, 1], ["0%", "-70%"]);

	const firstName = "GUNG";
	const lastName = "FEBRIAN";

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.08,
				delayChildren: 0.2,
			},
		},
	};

	const letterVariants = {
		hidden: { y: "130%", opacity: 0, filter: "blur(12px)", scale: 0.8 },
		visible: {
			y: "0%",
			opacity: 1,
			filter: "blur(0px)",
			scale: 1,
			transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
		},
	};

	return (
		<section
			ref={ref}
			id="home"
			className="relative w-full h-screen overflow-hidden"
		>
			{/* ── Spotlight ── */}
			<motion.div
				className="pointer-events-none absolute inset-0 z-0"
				style={{ background: spotlightBackground }}
			/>

			{/* ── Particles background ── */}
			<motion.div
				className="absolute inset-0 z-0"
				style={{ y: particlesY, opacity: particlesOpacity }}
			>
				<Particles className="absolute inset-0" quantity={80} />
			</motion.div>

			<div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4">
				{/* ── Name ── */}
				<motion.div
					className="select-none cursor-default text-center flex flex-col items-center relative"
					style={{
						y: nameY,
						scale: nameScale,
						opacity: nameOpacity,
						filter: nameFilter,
					}}
				>
					<motion.div
						className="flex overflow-hidden"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						{firstName.split("").map((letter, i) => (
							<motion.span
								key={i}
								variants={letterVariants}
								className="text-[18vw] md:text-[14vw] lg:text-[12vw] font-display font-black leading-[0.8] tracking-[-0.04em] bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent inline-block"
							>
								{letter}
							</motion.span>
						))}
					</motion.div>
					<motion.div
						className="flex overflow-hidden"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						{lastName.split("").map((letter, i) => (
							<motion.span
								key={i}
								variants={letterVariants}
								className="text-[18vw] md:text-[14vw] lg:text-[12vw] font-display font-black leading-[0.8] tracking-[-0.04em] bg-gradient-to-b from-white via-white to-zinc-500 bg-clip-text text-transparent inline-block"
							>
								{letter}
							</motion.span>
						))}
					</motion.div>

					{/* Subtle Ghost Glow */}
					<motion.div
						className="absolute inset-0 pointer-events-none -z-10 blur-3xl"
						initial={{ opacity: 0 }}
						animate={{ opacity: 0.12 }}
						transition={{ duration: 2, delay: 1 }}
					>
						<div className="text-[18vw] md:text-[14vw] lg:text-[12vw] font-display font-black leading-[0.8] tracking-[-0.04em] text-white/50">
							{firstName}
						</div>
						<div className="text-[18vw] md:text-[14vw] lg:text-[12vw] font-display font-black leading-[0.8] tracking-[-0.04em] text-white/50">
							{lastName}
						</div>
					</motion.div>
				</motion.div>

			
				{/* ── CTAs ── */}
				<motion.div
					className="flex items-center gap-6 mt-10 md:mt-12"
					style={{ y: ctaY, opacity: ctaOpacity, filter: ctaFilter }}
					initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
					animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
					transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
				>
					<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
						<Link
							href="/projects"
							className="px-8 py-4 bg-white text-black rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors duration-200 shadow-xl shadow-white/5"
						>
							View Projects
						</Link>
					</motion.div>
					<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
						<Link
							href="/contact"
							className="px-8 py-4 border border-zinc-800 text-zinc-400 rounded-full text-sm font-semibold hover:text-white hover:border-zinc-600 transition-all duration-200"
						>
							Get in touch
						</Link>
					</motion.div>
				</motion.div>
			</div>

			{/* ── Scroll indicator ── */}
			<motion.div
				className="absolute bottom-8 left-1/2 flex flex-col items-center gap-3 z-20"
				initial={{ opacity: 0, y: 20, x: "-50%" }}
				animate={{ opacity: 1, y: 0, x: "-50%" }}
				transition={{ delay: 1.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
				style={{ opacity: scrollIndOpacity }}
			>
				<span className="text-[10px] text-zinc-600 uppercase tracking-[0.4em] font-medium">
					Scroll
				</span>
				<motion.div
					animate={{ y: [0, 8, 0] }}
					transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
				>
					<ArrowDown className="w-4 h-4 text-zinc-700" />
				</motion.div>
			</motion.div>

			{/* ── Edge lines ── */}
			<motion.div
				className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-zinc-800/40 to-transparent z-[1]"
				initial={{ scaleY: 0 }}
				animate={{ scaleY: 1 }}
				transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
				style={{ originY: 0 }}
			/>
			<motion.div
				className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-zinc-800/40 to-transparent z-[1]"
				initial={{ scaleY: 0 }}
				animate={{ scaleY: 1 }}
				transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
				style={{ originY: 0 }}
			/>
		</section>
	);
}
