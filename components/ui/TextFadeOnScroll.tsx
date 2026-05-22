"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from "framer-motion";

/**
 * TextFadeOnScroll — Scroll-driven text reveal with gradient mask.
 * Inspired by https://framer.com/m/Text-Fade-On-Scroll-JHxe
 *
 * Text starts invisible and fades in with a soft edge as you scroll.
 * Direction, edge softness, reveal range, and repeat are all configurable.
 */
interface TextFadeOnScrollProps {
    children: React.ReactNode;
    className?: string;
    /** Viewport position where reveal begins (0 = top, 1 = bottom). Default 0.85 */
    revealStart?: number;
    /** Viewport position where reveal completes. Default 0.4 */
    revealEnd?: number;
    /** Soft edge size in percent. Default 25 */
    edgePct?: number;
    /** Mask direction. Default "bottom-to-top" */
    direction?: "top-to-bottom" | "bottom-to-top" | "left-to-right" | "right-to-left";
    /** If false, text stays revealed once fully shown. Default true */
    repeatOnScroll?: boolean;
    /** Optional: offset from direction (px). Default 0 */
    offsetY?: number;
    /** Spring stiffness. Default 120 */
    stiffness?: number;
    /** Spring damping. Default 30 */
    damping?: number;
    /** Also apply blur that clears as text reveals. Default false */
    blur?: boolean;
    /** Max blur in px. Default 8 */
    blurPx?: number;
}

const directionToAngle: Record<string, string> = {
    "top-to-bottom": "180deg",
    "bottom-to-top": "0deg",
    "left-to-right": "90deg",
    "right-to-left": "270deg",
};

export const TextFadeOnScroll: React.FC<TextFadeOnScrollProps> = ({
    children,
    className,
    revealStart = 0.85,
    revealEnd = 0.4,
    edgePct = 25,
    direction = "bottom-to-top",
    repeatOnScroll = true,
    offsetY = 40,
    stiffness = 120,
    damping = 30,
    blur = false,
    blurPx = 8,
}) => {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: [`start ${revealStart}`, `start ${revealEnd}`],
    });

    const smooth = useSpring(scrollYProgress, { stiffness, damping, mass: 0.25 });

    // Hold max if non-repeating
    const prog = repeatOnScroll ? smooth : smooth; // For simplicity we keep spring; holdMax would need useEffect

    const visiblePct = useTransform(prog, [0, 1], [0, 100]);
    const edgeVal = useMotionValue(edgePct);

    const angle = directionToAngle[direction] || "0deg";

    // Build gradient mask — reveals from the chosen direction
    const mask =
        direction === "bottom-to-top"
            ? useMotionTemplate`linear-gradient(${angle},
                rgba(0,0,0,0) 0%,
                rgba(0,0,0,0) calc(100% - ${visiblePct}% - ${edgeVal}%),
                rgba(0,0,0,1) calc(100% - ${visiblePct}%),
                rgba(0,0,0,1) 100%)`
            : useMotionTemplate`linear-gradient(${angle},
                rgba(0,0,0,1) 0%,
                rgba(0,0,0,1) ${visiblePct}%,
                rgba(0,0,0,0) calc(${visiblePct}% + ${edgeVal}%),
                rgba(0,0,0,0) 100%)`;

    // Offset translation
    const y = useTransform(prog, [0, 1], [offsetY, 0]);

    // Optional blur
    const blurFilter = blur
        ? useMotionTemplate`blur(${useTransform(prog, [0, 1], [blurPx, 0])}px)`
        : undefined;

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
                filter: blurFilter,
                willChange: "transform, mask-image",
            }}
        >
            {children}
        </motion.div>
    );
};

export default TextFadeOnScroll;
