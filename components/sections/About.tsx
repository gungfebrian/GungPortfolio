"use client";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Card } from '@/components/ui/Card';
import { Download, FolderOpen, ArrowUpRight, Cpu, Activity, Globe } from "lucide-react";

const Scene3D = dynamic(() => import("@/components/3d/Scene3D"), { ssr: false });

const stats = [
    { value: "10+", label: "Projects Shipped" },
    { value: "3+", label: "Years Building" },
    { value: "5+", label: "Tech Stacks" },
];

const skills = [
    { icon: Cpu, title: "Engineering & Systems", desc: "End-to-end systems across software, IoT, and data-driven prototypes." },
    { icon: Activity, title: "Execution & Discipline", desc: "Measurable progress through shipping, testing, and refinement." },
    { icon: Globe, title: "Global Perspective", desc: "Leading and coordinating across diverse, cross-functional teams." },
];

const About = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

    // Parallax layers — each at different depth
    const watermarkY = useTransform(smooth, [0, 1], ["10%", "-10%"]);
    const photoY = useTransform(smooth, [0, 1], ["6%", "-6%"]);
    const contentY = useTransform(smooth, [0, 1], ["12%", "-12%"]);
    const statsY = useTransform(smooth, [0, 1], ["18%", "-8%"]);
    const skillsY = useTransform(smooth, [0, 1], ["15%", "-10%"]);
    const sceneY = useTransform(smooth, [0, 1], ["3%", "-3%"]);

    return (
        <section
            ref={sectionRef}
            id="about"
            className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden"
        >
            {/* 3D Scene */}
            <motion.div className="absolute inset-0 z-0" style={{ y: sceneY }}>
                <Scene3D />
            </motion.div>

            {/* ── Massive watermark "GUNG" (Filled style, better fit) ── */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] pointer-events-none select-none"
                style={{ y: watermarkY }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.04 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
            >
                <span className="text-[18vw] md:text-[20vw] font-display font-black text-white leading-none tracking-tighter whitespace-nowrap">
                    ABCDEFG
                </span>
            </motion.div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12">

                {/* ═══════════════════════════════════════
                    ROW 1 — Section label + Photo + Bio
                ═══════════════════════════════════════ */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-24 md:mb-32">

                    {/* Left column — Photo (5 cols) */}
                    <motion.div
                        className="lg:col-span-5 relative group"
                        style={{ y: photoY }}
                        initial={{ opacity: 0, x: -80, scale: 0.85, filter: "blur(12px)" }}
                        whileInView={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {/* Glow */}
                        <div className="absolute -inset-6 bg-gradient-to-br from-white/8 to-zinc-500/10 blur-3xl opacity-0 group-hover:opacity-60 transition-all duration-700" />

                        {/* Photo frame */}
                        <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
                            <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700">
                                <Image
                                    src="/images/profile/Untitled.png"
                                    alt="Gung Febrian"
                                    fill
                                    className="object-cover object-top"
                                    priority
                                />
                            </div>

                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                            {/* Bottom info */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <p className="text-zinc-400 text-xs uppercase tracking-[0.2em] mb-2">
                                        ITS &apos;23 — Computer Engineering
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                        <span className="text-zinc-300 text-sm">Open to opportunities</span>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Accent line */}
                            <motion.div
                                className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-white/60 via-white/20 to-transparent"
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                style={{ transformOrigin: "top" }}
                            />
                        </div>

                        {/* Floating stat badges over photo */}
                        <motion.div
                            className="absolute -right-4 md:-right-8 top-8 z-20"
                            style={{ y: statsY }}
                            initial={{ opacity: 0, scale: 0.3, x: 40, rotate: -10 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.7 }}
                        >
                            <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/60 rounded-xl px-5 py-4 shadow-2xl shadow-black/50">
                                <div className="text-2xl font-bold text-white font-display">9+</div>
                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Projects</div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute -right-2 md:-right-6 bottom-24 z-20"
                            style={{ y: statsY }}
                            initial={{ opacity: 0, scale: 0.3, x: 40, rotate: 10 }}
                            whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.9 }}
                        >
                            <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-700/60 rounded-xl px-5 py-4 shadow-2xl shadow-black/50">
                                <div className="text-2xl font-bold text-white font-display">2+</div>
                                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Years</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right column — Bio (7 cols) */}
                    <motion.div
                        className="lg:col-span-7 flex flex-col justify-center"
                        style={{ y: contentY }}
                    >
                        {/* Section tag */}
                        <motion.div
                            className="flex items-center gap-3 mb-8"
                            initial={{ opacity: 0, x: -40, filter: "blur(4px)" }}
                            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="h-px w-12 bg-zinc-600" />
                            <span className="text-zinc-500 text-xs uppercase tracking-[0.3em] font-medium">About Me</span>
                        </motion.div>

                        {/* Title */}
                        <motion.h2
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-display leading-[0.95] mb-8"
                            initial={{ opacity: 0, y: 60, scale: 0.92, filter: "blur(16px)" }}
                            whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Who is<br />
                            <span className="text-zinc-500">Gung?</span>
                        </motion.h2>

                        {/* Body */}
                        <motion.p
                            className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl mb-6"
                            initial={{ opacity: 0, y: 35, filter: "blur(6px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        >
                            I&apos;m a Third year Computer Engineering at Sepuluh Nopember Institute of Technology student that focused on building reliable systems
                        </motion.p>
                        <motion.p
                            className="text-zinc-500 text-base md:text-lg leading-relaxed max-w-xl mb-10"
                            initial={{ opacity: 0, y: 35, filter: "blur(6px)" }}
                            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                            at the intersection of software, embedded hardware, and people.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            className="flex flex-wrap gap-4"
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                                <Link
                                    href="/projects"
                                    className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-zinc-900 font-semibold text-sm hover:bg-zinc-100 transition-all duration-300 shadow-lg shadow-white/10"
                                >
                                    <FolderOpen className="w-4 h-4" />
                                    View Projects
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </Link>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                                <Link
                                    href="/resume.pdf"
                                    target="_blank"
                                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-zinc-700 text-zinc-400 font-medium text-sm hover:text-white hover:border-zinc-500 hover:bg-zinc-900/50 transition-all duration-300"
                                >
                                    <Download className="w-4 h-4" />
                                    Download CV
                                </Link>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* ═══════════════════════════════════════
                    ROW 2 — Skill cards strip (same Card as Beyond the Code)
                ═══════════════════════════════════════ */}
                <motion.div
                    className="grid md:grid-cols-3 gap-6"
                    style={{ y: skillsY }}
                >
                    {skills.map((skill, i) => {
                        const Icon = skill.icon;
                        return (
                            <motion.div
                                key={skill.title}
                                initial={{ opacity: 0, y: 60, scale: 0.85, filter: "blur(10px)" }}
                                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                                viewport={{ once: true }}
                                transition={{ type: "spring", stiffness: 100, damping: 18, delay: 0.2 * i }}
                            >
                                <Card>
                                    <div className="p-6 md:p-8">
                                        <motion.div
                                            className="flex-shrink-0 w-14 h-14 rounded-xl bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center mb-5"
                                            whileHover={{ scale: 1.1, rotate: 8 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                        >
                                            <Icon className="w-6 h-6 text-zinc-300" />
                                        </motion.div>
                                        <h3 className="text-lg font-bold text-zinc-100 font-display mb-2">
                                            {skill.title}
                                        </h3>
                                        <p className="text-sm text-zinc-500 leading-relaxed">
                                            {skill.desc}
                                        </p>
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default About;

