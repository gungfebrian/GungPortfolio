"use client";
import Link from "next/link";
import Particles from "@/components/ui/Particles";
import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useMotionTemplate } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

    // ── Scroll-out = OPPOSITE of entry ──
    // Entry: text rises UP from below (outside → in)
    // Scroll: text flies UP past viewer, zooms IN (in → through)
    const particlesY = useTransform(smooth, [0, 1], ["0%", "-20%"]);
    const particlesOpacity = useTransform(smooth, [0, 0.6], [1, 0]);

    const nameY = useTransform(smooth, [0, 0.6], ["0%", "-80%"]);
    const nameScale = useTransform(smooth, [0, 0.5], [1, 1.5]);
    const nameOpacity = useTransform(smooth, [0.15, 0.4], [1, 0]);
    const nameBlur = useTransform(smooth, [0, 0.5], [0, 16]);

    const taglineY = useTransform(smooth, [0, 0.5], ["0%", "-150%"]);
    const taglineOpacity = useTransform(smooth, [0.08, 0.25], [1, 0]);
    const taglineBlur = useTransform(smooth, [0, 0.4], [0, 10]);

    const ctaY = useTransform(smooth, [0, 0.4], ["0%", "-200%"]);
    const ctaOpacity = useTransform(smooth, [0.05, 0.2], [1, 0]);
    const ctaBlur = useTransform(smooth, [0, 0.35], [0, 8]);

    // Build CSS filter strings from blur values
    const nameFilter = useMotionTemplate`blur(${nameBlur}px)`;
    const taglineFilter = useMotionTemplate`blur(${taglineBlur}px)`;
    const ctaFilter = useMotionTemplate`blur(${ctaBlur}px)`;

    const scrollIndOpacity = useTransform(smooth, [0, 0.05], [1, 0]);

    const line1Y = useTransform(smooth, [0, 1], ["0%", "-50%"]);
    const line2Y = useTransform(smooth, [0, 1], ["0%", "-80%"]);

    return (
        <section
            ref={ref}
            id="home"
            className="relative w-full h-screen overflow-hidden"
        >

            {/* ── Particles background ── */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ y: particlesY, opacity: particlesOpacity }}
            >
                <Particles className="absolute inset-0" quantity={80} />
            </motion.div>

            {/* ── Decorative lines ── */}
            <motion.div
                className="hidden md:block absolute top-[28%] left-[5%] right-[5%] h-px z-[1]"
                style={{ y: line1Y }}
            >
                <motion.div
                    className="w-full h-full bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
            </motion.div>
            <motion.div
                className="hidden md:block absolute top-[72%] left-[5%] right-[5%] h-px z-[1]"
                style={{ y: line2Y }}
            >
                <motion.div
                    className="w-full h-full bg-gradient-to-r from-transparent via-zinc-700/40 to-transparent"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 1.4, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
            </motion.div>

            {/* ═══════════════════════════════════════════
            CENTERED CONTENT — single flex column
            Each child has its own parallax wrapper
        ═══════════════════════════════════════════ */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4">

                {/* ── Name (shrinks + blurs back on scroll) ── */}
                <motion.div
                    className="select-none cursor-default text-center"
                    style={{ y: nameY, scale: nameScale, opacity: nameOpacity, filter: nameFilter }}
                >
                    <motion.div className="overflow-hidden">
                        <motion.h1
                            className="text-[22vw] md:text-[18vw] lg:text-[15vw] font-display font-black leading-[0.82] tracking-[-0.04em] text-white"
                            initial={{ y: "130%", scale: 0.9, filter: "blur(12px)" }}
                            animate={{ y: "0%", scale: 1, filter: "blur(0px)" }}
                            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            GUNG
                        </motion.h1>
                    </motion.div>
                    <motion.div className="overflow-hidden">
                        <motion.h1
                            className="text-[22vw] md:text-[18vw] lg:text-[15vw] font-display font-black leading-[0.82] tracking-[-0.04em] text-white"
                            initial={{ y: "130%", scale: 0.9, filter: "blur(12px)" }}
                            animate={{ y: "0%", scale: 1, filter: "blur(0px)" }}
                            transition={{ duration: 1.4, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                        >
                            FEBRIAN
                        </motion.h1>
                    </motion.div>

                    {/* Ghost stroke */}
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.06, scale: 1 }}
                        transition={{ duration: 2, delay: 1 }}
                    >
                        <div
                            className="text-[22vw] md:text-[18vw] lg:text-[15vw] font-display font-black leading-[0.82] tracking-[-0.04em] text-transparent"
                            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}
                        >
                            GUNG
                        </div>
                        <div
                            className="text-[20vw] md:text-[16vw] lg:text-[13vw] font-display font-black leading-[0.82] tracking-[-0.04em] text-transparent"
                            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}
                        >
                            FEBRIAN
                        </div>
                    </motion.div>
                </motion.div>

                {/* ── Tagline (faster speed) ── */}
                <motion.p
                    className="text-zinc-500 text-sm sm:text-base md:text-xl tracking-wide text-center max-w-lg mt-8 md:mt-10"
                    style={{ y: taglineY, opacity: taglineOpacity, filter: taglineFilter }}
                    initial={{ opacity: 0, y: 50, filter: "blur(8px)", scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                    transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    Leading with vision. Building with{" "}
                    <span className="text-white font-medium">precision.</span>
                </motion.p>

                {/* ── CTAs (fastest speed) ── */}
                <motion.div
                    className="flex items-center gap-5 mt-8 md:mt-10"
                    style={{ y: ctaY, opacity: ctaOpacity, filter: ctaFilter }}
                    initial={{ opacity: 0, y: 40, filter: "blur(6px)", scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                    transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
                        <Link
                            href="/projects"
                            className="px-6 py-3 bg-white text-black rounded-full text-sm font-semibold hover:bg-zinc-200 transition-colors duration-200 shadow-lg shadow-white/10"
                        >
                            View Projects
                        </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
                        <Link
                            href="/contact"
                            className="px-6 py-3 border border-zinc-700 text-zinc-400 rounded-full text-sm font-medium hover:text-white hover:border-zinc-500 transition-all duration-200"
                        >
                            Contact
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* ── Scroll indicator ── */}
            <motion.div
                className="absolute bottom-6 left-1/2 flex flex-col items-center gap-2.5 z-20"
                initial={{ opacity: 0, y: 20, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                transition={{ delay: 1.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ opacity: scrollIndOpacity }}
            >
                <span className="text-[10px] text-zinc-600 uppercase tracking-[0.3em]">
                    Scroll
                </span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ArrowDown className="w-3.5 h-3.5 text-zinc-600" />
                </motion.div>
            </motion.div>

            {/* ── Edge lines ── */}
            <motion.div
                className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-zinc-800/60 to-transparent z-[1]"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 0 }}
            />
            <motion.div
                className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-zinc-800/60 to-transparent z-[1]"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ originY: 0 }}
            />
        </section>
    );
}
