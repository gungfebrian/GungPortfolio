"use client";

import React, { useMemo, useRef } from "react";
import {
    motion,
    useMotionTemplate,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";

type RevealEffect = "none" | "blur" | "color-morph" | "typewriter";

interface RevealTextScrollProps {
    text: string;
    className?: string;
    revealStart?: number;
    revealEnd?: number;
    edgePct?: number;
    effect?: RevealEffect;
    blurPx?: number;
    fromColor?: string;
    toColor?: string;
    morphStart?: number;
    morphEnd?: number;
    showCaret?: boolean;
}

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export default function RevealTextScroll({
    text,
    className,
    revealStart = 0.85,
    revealEnd = 0.4,
    edgePct = 22,
    effect = "none",
    blurPx = 10,
    fromColor = "#71717a",
    toColor = "#ffffff",
    morphStart = 0.15,
    morphEnd = 0.8,
    showCaret = false,
}: RevealTextScrollProps) {
    const ref = useRef<HTMLDivElement>(null);
    const graphemes = useMemo(() => Array.from(text), [text]);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: [`start ${revealStart}`, `start ${revealEnd}`],
    });

    const smooth = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
        mass: 0.25,
    });

    const progress = smooth;

    const visiblePct = useTransform(progress, [0, 1], [0, 100]);

    const mask = useMotionTemplate`linear-gradient(180deg,
        rgba(0,0,0,0) 0%,
        rgba(0,0,0,0) calc(100% - ${visiblePct}% - ${edgePct}%),
        rgba(0,0,0,1) calc(100% - ${visiblePct}%),
        rgba(0,0,0,1) 100%)`;

    const y = useTransform(progress, [0, 1], [28, 0]);

    const blurMotion = useTransform(progress, [0, 1], [blurPx, 0]);
    const blurFilter = useMotionTemplate`blur(${blurMotion}px)`;

    const morphWindow = useTransform(progress, (value) =>
        clamp01((value - morphStart) / Math.max(1e-6, morphEnd - morphStart)),
    );
    const morphColor = useTransform(morphWindow, [0, 1], [fromColor, toColor]);

    const typedCount = useTransform(progress, (value) =>
        Math.round(clamp01(value) * graphemes.length),
    );
    const typedText = useTransform(typedCount, (count) =>
        graphemes.slice(0, count).join(""),
    );

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{
                y,
                WebkitMaskImage: mask,
                maskImage: mask,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
                filter: effect === "blur" ? blurFilter : "none",
                color: effect === "color-morph" ? morphColor : undefined,
                willChange: "transform, filter, mask-image",
            }}
        >
            {effect === "typewriter" ? (
                <>
                    <motion.span>{typedText}</motion.span>
                    {showCaret && (
                        <motion.span
                            className="ml-1 inline-block h-[0.8em] w-[0.45ch] align-[-0.05em] bg-current"
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        />
                    )}
                </>
            ) : (
                text
            )}
        </motion.div>
    );
}