"use client";
import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    MotionValue,
} from "framer-motion";
import { Cpu } from "lucide-react";
import { TextFadeOnScroll } from "@/components/ui/TextFadeOnScroll";
import { RealAppleLogo } from "@/components/icons/AppleLogo";
import { TEDxLogo } from "@/components/icons/TedxLogo";
import { AIESECLogo } from "@/components/icons/AiesecLogo";

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */
const experiences = [
    {
        id: 1,
        num: "01",
        role: "Cohort",
        organization: "Apple Developer Academy",
        period: "Upcoming 2026",
        description:
            "Admitted to the Apple Developer Academy program, focusing on end-to-end iOS product development using Swift and SwiftUI. The program emphasizes design thinking, collaboration, and building real-world applications across the full product lifecycle within the Apple ecosystem.",
        icon: RealAppleLogo,
        accent: "from-zinc-400/20 to-zinc-600/5",
        accentBorder: "rgba(161,161,170,0.3)",
    },
    {
        id: 2,
        num: "02",
        role: "Laboratory Assistant",
        organization: "Computer Engineering Laboratory - ITS",
        period: "M-IoT Laboratory",
        highlights: [
            "Managed ESP32 sensor integration with Python scripts for reliable testing data.",
            "Maintained Raspberry Pi prototypes and updated technical troubleshooting guides.",
        ],
        icon: Cpu,
        accent: "from-emerald-400/15 to-emerald-600/5",
        accentBorder: "rgba(96,165,250,0.25)",
    },
    {
        id: 3,
        num: "03",
        role: "International Relations",
        organization: "AIESEC",
        period: "Team Member",
        highlights: [
            "Facilitated international partnerships within External Relations.",
            "Managed cross-cultural communications with global stakeholders.",
            "Executed social impact projects for community engagement.",
        ],
        icon: AIESECLogo,
        accent: "from-blue-400/15 to-blue-600/5",
        accentBorder: "rgba(52,211,153,0.25)",
    },
    {
        id: 4,
        num: "04",
        role: "Internal Relations",
        organization: "TEDxITS",
        period: "Organizer",
        highlights: [
            "Streamlined communication between speaker, production, and logistics teams.",
            "Ensured operational synergy for seamless large-scale event execution.",
            "Managed internal resources and schedules under strict timelines.",
        ],
        icon: TEDxLogo,
        accent: "from-red-400/15 to-red-600/5",
        accentBorder: "rgba(248,113,113,0.2)",
    },
];

const TOTAL = experiences.length;

/* ═══════════════════════════════════════════
   SCROLL-DRIVEN CARD
   Each card's transforms derive from `activeIndex`,
   a spring-smoothed floating-point value (0 → n-1).
   ═══════════════════════════════════════════ */
const SwipeCard = ({
    index,
    activeIndex,
    exp,
}: {
    index: number;
    activeIndex: MotionValue<number>;
    exp: (typeof experiences)[0];
}) => {
    const IconComponent = exp.icon;

    /* ── Derived transforms ── */
    const y = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < -1) return 650;
        if (d < 0) return d * -650;
        // Keep last card at 0 once active, so it doesn't drift up
        if (index === 3) return 0;
        return d * -30;
    });

    const scale = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < 0) return 1;
        return Math.max(0.82, 1 - d * 0.06);
    });

    const opacity = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < -1.2) return 0;
        if (d < 0) return Math.min(1, 1.2 + d);
        return Math.max(0.3, 1 - d * 0.25);
    });

    const rotateX = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < -0.5) return 8;
        if (d < 0) return d * -16;
        return d * -2;
    });

    const brightness = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d <= 0) return 1;
        return Math.max(0.45, 1 - d * 0.18);
    });

    const zIndex = useTransform(activeIndex, (v: number) => {
        return TOTAL + 10 - Math.round(Math.abs(v - index));
    });

    return (
        <motion.div
            className="w-full"
            style={{
                y,
                scale,
                opacity,
                rotateX,
                zIndex,
                filter: useTransform(brightness, (b) => `brightness(${b})`),
                transformOrigin: "top center",
                willChange: "transform, opacity, filter",
                gridRow: 1,
                gridColumn: 1,
            }}
        >
            {/* ── Card shell ── */}
            <div
                className="relative rounded-3xl border border-zinc-700/40 backdrop-blur-xl overflow-clip"
                style={{
                    background:
                        "linear-gradient(160deg, rgba(39,39,42,0.95) 0%, rgba(24,24,27,0.98) 100%)",
                    boxShadow:
                        "0 25px 60px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)",
                }}
            >
                {/* Top accent glow */}
                <div
                    className="absolute top-0 left-0 right-0 h-[1px]"
                    style={{
                        background: `linear-gradient(90deg, transparent 0%, ${exp.accentBorder} 50%, transparent 100%)`,
                    }}
                />
                <div
                    className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-b ${exp.accent} to-transparent pointer-events-none`}
                />

                <div className="relative p-5 md:p-10">
                    {/* Top row: Number + Title + Icon (far right) */}
                    <div className="flex items-start justify-between mb-4 md:mb-6">
                        {/* Left: Number + Title info */}
                        <div className="flex items-start gap-3 md:gap-4 flex-1 min-w-0">
                            {/* Number badge */}
                            <div className="flex flex-col items-center gap-1.5 md:gap-2 pt-1">
                                <span className="text-2xl md:text-4xl font-black text-zinc-700/60 font-mono leading-none tracking-tighter select-none">
                                    {exp.num}
                                </span>
                                <div className="w-[1px] h-6 md:h-8 bg-gradient-to-b from-zinc-700/40 to-transparent" />
                            </div>

                            {/* Title + Org */}
                            <div className="min-w-0">
                                <h3 className="text-lg md:text-2xl font-bold text-zinc-100 font-display leading-tight">
                                    {exp.role}
                                </h3>
                                <p className="text-zinc-500 text-xs md:text-sm mt-0.5 md:mt-1">
                                    {exp.organization}
                                </p>
                                <span className="inline-block text-zinc-500 font-mono text-[10px] md:text-[11px] px-2 py-0.5 md:px-2.5 md:py-1 bg-zinc-800/60 rounded-md border border-zinc-700/30 mt-2">
                                    {exp.period}
                                </span>
                            </div>
                        </div>

                        {/* Right: Icon (top-right like reference) */}
                        <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-zinc-800/50 border border-zinc-700/40 flex items-center justify-center ml-4 md:ml-6">
                            <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-zinc-400" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="pl-10 md:pl-14">
                        {exp.description ? (
                            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                                {exp.description}
                            </p>
                        ) : (
                            <ul className="space-y-2.5">
                                {exp.highlights?.map((h, i) => (
                                    <li
                                        key={i}
                                        className="text-zinc-400 text-sm md:text-base leading-relaxed flex items-start gap-3"
                                    >
                                        <span className="inline-block w-1 h-1 rounded-full bg-zinc-600 mt-2.5 flex-shrink-0" />
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};


/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */
const BeyondTheCode = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll → which card is "active" (floating point 0 to n-1)
    const rawActive = useTransform(scrollYProgress, [0.08, 0.92], [0, TOTAL - 1]);
    const activeIndex = useSpring(rawActive, {
        stiffness: 80,
        damping: 25,
        restDelta: 0.001,
    });

    // Subtitle fades out when cards arrive, title stays
    const subtitleOpacity = useTransform(scrollYProgress, [0, 0.04, 0.12], [1, 1, 0]);

    return (
        <section
            ref={containerRef}
            id="experience"
            className="relative w-full"
            style={{ height: `${(TOTAL + 1) * 100}vh` }}
        >
            {/* Sticky viewport — everything pinned */}
            <div className="sticky top-0 h-screen flex flex-col items-center px-4 md:px-8">

                {/* ── HEADER — centered above cards, text fade on scroll ── */}
                <div className="w-full max-w-5xl pt-32 pb-2 md:pb-4 text-center flex-shrink-0 z-20">
                    <TextFadeOnScroll
                        className="mb-4 md:mb-6"
                        revealStart={0.95}
                        revealEnd={0.65}
                        edgePct={30}
                        blur
                        blurPx={6}
                        offsetY={20}
                    >
                        <h2 className="text-4xl md:text-8xl font-bold text-white tracking-tighter">
                            Beyond{" "}
                            <span className="text-zinc-500">the</span>{" "}
                            Code
                        </h2>
                    </TextFadeOnScroll>

                    <TextFadeOnScroll
                        revealStart={0.9}
                        revealEnd={0.55}
                        edgePct={20}
                        offsetY={20}
                    >
                        <p className="text-zinc-500 text-sm max-w-md mx-auto leading-relaxed">
                            Technical skills build products, but leadership builds legacies.
                        </p>
                    </TextFadeOnScroll>
                </div>

                {/* ── CARD STACK — fills remaining viewport, wider ── */}
                <div
                    className="relative z-10 w-full max-w-5xl flex-1 grid items-center"
                    style={{ perspective: "1200px" }}
                >
                    {experiences.map((exp, i) => (
                        <SwipeCard
                            key={exp.id}
                            index={i}
                            activeIndex={activeIndex}
                            exp={exp}
                        />
                    ))}
                </div>

                {/* Bottom padding */}
                <div className="flex-shrink-0 h-6 md:h-10" />
            </div>
        </section>
    );
};

export default BeyondTheCode;
