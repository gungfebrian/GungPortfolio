"use client";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Card } from "@/components/ui/Card";
import {
	Download,
	FolderOpen,
	ArrowUpRight,
	Cpu,
	Activity,
	Globe,
} from "lucide-react";

const Scene3D = dynamic(() => import("@/components/3d/Scene3D"), {
	ssr: false,
});

const stats = [
	{ value: "10+", label: "Projects Shipped" },
	{ value: "3+", label: "Years Building" },
	{ value: "5+", label: "Tech Stacks" },
];


const fadeInUp = {
	initial: { opacity: 0, y: 30, filter: "blur(10px)" },
	whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
	viewport: { once: true },
	transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

const About = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});

	const smooth = useSpring(scrollYProgress, {
		stiffness: 80,
		damping: 25,
		restDelta: 0.001,
	});

	// Subtle Parallax
	const watermarkY = useTransform(smooth, [0, 1], ["5%", "-5%"]);
	const photoY = useTransform(smooth, [0, 1], ["3%", "-3%"]);
	const contentY = useTransform(smooth, [0, 1], ["6%", "-6%"]);
	const statsY = useTransform(smooth, [0, 1], ["8%", "-4%"]);
	const sceneY = useTransform(smooth, [0, 1], ["2%", "-2%"]);

	return (
		<section
			ref={sectionRef}
			id="about"
			className="relative w-full pt-40 pb-32 md:pt-56 md:pb-48 overflow-hidden"
		>
			{/* 3D Scene */}
			<motion.div className="absolute inset-0 z-0 opacity-40 pointer-events-none" style={{ y: sceneY }}>
				<Scene3D />
			</motion.div>

			{/* ── Watermark ── */}
			<motion.div
				className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] pointer-events-none select-none"
				style={{ y: watermarkY }}
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 0.03 }}
				viewport={{ once: true }}
				transition={{ duration: 1.5, delay: 0.3 }}
			>
				<span className="text-[25vw] font-display font-black text-white leading-none tracking-tighter whitespace-nowrap">
					GUNG
				</span>
			</motion.div>

			<div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
				{/* ═══════════════════════════════════════
                    MAIN BIO SECTION
                ═══════════════════════════════════════ */}
				<div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center mb-40">
					{/* Profile Photo */}
					<motion.div
						className="lg:col-span-5 relative"
						style={{ y: photoY }}
						initial={{ opacity: 0, scale: 0.9, x: -20 }}
						whileInView={{ opacity: 1, scale: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
					>
						<div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-white/10 shadow-3xl shadow-black/80">
							<div className="absolute inset-0 grayscale contrast-[1.1] hover:grayscale-0 hover:contrast-100 transition-all duration-1000 ease-in-out">
								<Image
									src="/images/profile/Untitled.png"
									alt="Gung Febrian"
									fill
									className="object-cover object-top scale-105 hover:scale-100 transition-transform duration-1000"
									priority
								/>
							</div>
							<div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
							
							<div className="absolute bottom-8 left-8">
								<motion.div 
									className="flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full"
									initial={{ opacity: 0, y: 10 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ delay: 0.6 }}
								>
									<div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
									<span className="text-zinc-300 text-[10px] uppercase tracking-widest font-bold">
										Available for projects
									</span>
								</motion.div>
							</div>
						</div>
					</motion.div>

					{/* Bio Content */}
					<div className="lg:col-span-7 flex flex-col">
						<motion.div
							{...fadeInUp}
							className="flex items-center gap-4 mb-10"
						>
						</motion.div>

						<motion.h2
							{...fadeInUp}
							transition={{ ...fadeInUp.transition, delay: 0.1 }}
							className="text-5xl md:text-7xl lg:text-8xl font-bold text-white font-display leading-[0.9] tracking-tighter mb-10"
						>
							Who is
							<br />
							<span className="text-zinc-600">Gung?</span>
						</motion.h2>

						<div className="space-y-8 mb-12">
							<motion.p
								{...fadeInUp}
								transition={{ ...fadeInUp.transition, delay: 0.2 }}
								className="text-zinc-400 text-lg md:text-2xl leading-relaxed max-w-2xl font-medium"
							>
								I&apos;m a Third-year Computer Engineering student at Sepuluh Nopember Institute of Technology, specializing in architecting reliable and high-performance systems.
							</motion.p>
							<motion.p
								{...fadeInUp}
								transition={{ ...fadeInUp.transition, delay: 0.3 }}
								className="text-zinc-500 text-lg md:text-xl leading-relaxed max-w-xl"
							>
								My work sits at the intersection of software precision, embedded hardware robustness, and human-centric coordination.
							</motion.p>
						</div>

						<motion.div
							{...fadeInUp}
							transition={{ ...fadeInUp.transition, delay: 0.4 }}
							className="flex flex-wrap gap-5"
						>
							<Link
								href="/projects"
								className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-zinc-950 font-bold text-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
							>
								<FolderOpen className="w-4 h-4" />
								<span>View Projects</span>
								<ArrowUpRight className="w-4 h-4 opacity-50 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							</Link>
							<Link
								href="/resume.pdf"
								target="_blank"
								className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl border border-zinc-800 text-zinc-400 font-bold text-sm transition-all duration-300 hover:bg-zinc-900 hover:text-white hover:border-zinc-700 hover:scale-105 active:scale-95"
							>
								<Download className="w-4 h-4" />
								<span>Download CV</span>
							</Link>
						</motion.div>
					</div>
				</div>

				{/* ═══════════════════════════════════════
                    INTEGRATED STATS STRIP
                ═══════════════════════════════════════ */}
				<motion.div
					className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24 py-16 border-y border-white/5 mb-32"
					style={{ y: statsY }}
					initial={{ opacity: 0, scaleX: 0 }}
					whileInView={{ opacity: 1, scaleX: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
				>
					{stats.map((stat, i) => (
						<motion.div 
							key={i} 
							className="flex flex-col"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: 0.5 + i * 0.1 }}
						>
							<span className="text-4xl md:text-5xl font-bold text-white font-display mb-2">
								{stat.value}
							</span>
							<span className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-bold">
								{stat.label}
							</span>
						</motion.div>
					))}
				</motion.div>

				
			</div>
		</section>
	);
};

export default About;
