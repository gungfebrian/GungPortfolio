"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import RevealTextScroll from '@/components/ui/RevealTextScroll';

const milestones = [
    {
        year: "2023",
        title: "The Beginning",
        description: "Curiosity led me into engineering… learning by building my first real things.",
        highlight: "First Steps"
    },
    {
        year: "2023",
        title: "Building Foundation",
        description: "Deployed real IoT projects in messy conditions… noise, power issues, and edge cases forced better architecture",
        highlight: "System Thinking"
    },
    {
        year: "2024",
        title: "Growth & Impact",
        description: "Started getting involved in organizations… learning to work with people, take ownership, and grow beyond writing code alone.",
        highlight: "Shared Impact"
    },
    {
        year: "2025",
        title: "Breaking Boundaries",
        description: "Integrated embedded hardware, computer vision, and full stack applications.",
        highlight: "Engineering meets Reliability, structure, and maintainability"
    },
    {
        year: "2026",
        title: "Next Chapter",
        description: "Apple Developer Academy. iOS ecosystem mastery. Building the future and so on.",
        highlight: "The journey continues..."
    }
];

function Milestone({ milestone, index }: { milestone: typeof milestones[0], index: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
    const isLeft = index % 2 === 0;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 50, filter: "blur(8px)" }}
            transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1]
            }}
            className={`relative flex items-start gap-8 mb-16 last:mb-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
        >
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                <motion.div
                    className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-zinc-700 flex items-center justify-center"
                    initial={{ scale: 0, borderColor: "rgb(63 63 70)" }}
                    animate={isInView ? {
                        scale: 1,
                        borderColor: "rgb(161 161 170)",
                    } : {
                        scale: 0,
                        borderColor: "rgb(63 63 70)"
                    }}
                    transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <motion.div
                        className="rounded-full bg-white"
                        initial={{ width: 0, height: 0 }}
                        animate={isInView ? { width: 12, height: 12 } : { width: 0, height: 0 }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                    />
                </motion.div>
            </div>

            {/* Content */}
            <div className={`ml-16 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                <motion.span
                    className="inline-block text-zinc-500 text-sm font-mono mb-2"
                    initial={{ opacity: 0, x: isLeft ? 20 : -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isLeft ? 20 : -20 }}
                    transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                    {milestone.year}
                </motion.span>

                <h3 className="text-xl md:text-3xl font-bold text-white font-display mb-3 min-h-[1.2em]">
                    <RevealTextScroll
                        text={milestone.title}
                        revealStart={0.95}
                        revealEnd={0.5}
                        edgePct={0}
                        effect="typewriter"
                        className="inline-block"
                    />
                </h3>

                <div className="text-zinc-400 text-base mb-4 leading-relaxed min-h-[3em]">
                    <RevealTextScroll
                        text={milestone.description}
                        revealStart={0.9}
                        revealEnd={0.4}
                        edgePct={0}
                        effect="typewriter"
                        showCaret
                        className="inline"
                    />
                </div>

                <motion.p
                    className={`text-zinc-300 text-sm italic ${isLeft ? 'border-l-2 md:border-l-0 md:border-r-2 border-zinc-700 pl-4 md:pr-4 md:pl-0' : 'border-l-2 border-zinc-700 pl-4'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    &quot;{milestone.highlight}&quot;
                </motion.p>
            </div>
        </motion.div>
    );
}

export default function Journey() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

    // Parallax layers
    const headerY = useTransform(smooth, [0, 1], ["30%", "-10%"]);
    const timelineY = useTransform(smooth, [0, 1], ["15%", "-8%"]);
    const progressWidth = useTransform(smooth, [0.1, 0.9], ["0%", "100%"]);
    const lineGrow = useTransform(smooth, [0.05, 0.5], [0, 1]);

    return (
        <section
            ref={containerRef}
            className="relative w-full py-20 md:py-32 px-6 md:px-12 overflow-hidden"
        >
            <div className="max-w-6xl mx-auto">
                {/* Header — moves slower (background feel) */}
                <motion.div
                    style={{ y: headerY }}
                    initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center mb-20"
                >
                    <motion.p
                        className="text-zinc-500 text-sm uppercase tracking-[0.3em] mb-4"
                        initial={{ opacity: 0, letterSpacing: "0.1em" }}
                        whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        The Story So Far
                    </motion.p>
                    <motion.h2
                        className="text-3xl md:text-6xl font-bold text-white font-display mb-4"
                        initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    >
                        My Journey

                    </motion.h2>
                    <motion.p
                        className="text-zinc-500 text-sm italic"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        A story shaped by curiosity, challenges, and growth.
                    </motion.p>
                </motion.div>

                {/* Progress bar — scroll-linked */}
                <div className="relative h-1 bg-zinc-800 rounded-full mb-16 overflow-hidden">
                    <motion.div
                        className="absolute h-full bg-gradient-to-r from-zinc-500 to-white rounded-full"
                        style={{ width: progressWidth }}
                    />
                </div>

                {/* Timeline container — moves faster (foreground feel) */}
                <motion.div className="relative" style={{ y: timelineY }}>
                    {/* Vertical line that grows */}
                    <motion.div
                        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-zinc-800 md:-translate-x-1/2 origin-top"
                        style={{ scaleY: lineGrow }}
                    />

                    {milestones.map((milestone, index) => (
                        <Milestone key={`${milestone.year}-${index}`} milestone={milestone} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
