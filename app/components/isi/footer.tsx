"use client";
import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Instagram, Mail, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';
import { TextFadeOnScroll } from '@/app/components/TextFadeOnScroll';

const socials = [
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/gungfebrian", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/gungfebrian", label: "LinkedIn" },
    { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com/gunkfebrian", label: "Instagram" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:guefef17@gmail.com", label: "Email" },
];

const PANEL_COUNT = 3;

/* ═══════════════════════════════════════════
   MOBILE DETECTION
   ═══════════════════════════════════════════ */
const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);
    return isMobile;
};

/* ═══════════════════════════════════════════
   PANEL CARD SHELL — shared by both layouts
   ═══════════════════════════════════════════ */
const PanelShell = ({
    children,
    accentColor,
}: {
    children: React.ReactNode;
    accentColor: string;
}) => (
    <div
        className="relative rounded-2xl md:rounded-3xl border border-zinc-700/40 backdrop-blur-xl overflow-clip"
        style={{
            background: "linear-gradient(160deg, rgba(39,39,42,0.95) 0%, rgba(24,24,27,0.98) 100%)",
            boxShadow: "0 25px 60px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}
    >
        <div
            className="absolute top-0 left-0 right-0 h-[1px]"
            style={{ background: `linear-gradient(90deg, transparent 0%, ${accentColor} 50%, transparent 100%)` }}
        />
        <div
            className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
            style={{ background: `linear-gradient(to bottom, ${accentColor.replace(')', ',0.08)')}, transparent)` }}
        />
        <div className="relative p-5 py-8 md:p-12 lg:p-16">
            {children}
        </div>
    </div>
);

/* ═══════════════════════════════════════════
   PANEL CONTENT BLOCKS — shared between both
   ═══════════════════════════════════════════ */
const StoryPanel = () => (
    <PanelShell accentColor="rgba(161,161,170,0.3)">
        <div className="text-center">
            <p className="text-zinc-600 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.4em] mb-4 md:mb-6">01 — Story</p>
            <h3 className="text-xl md:text-4xl font-bold text-white mb-4 md:mb-6 leading-tight">
                A problem to solve, a system to build,<br className="hidden md:block" />
                and something new learned along the way.
            </h3>
            <p className="text-zinc-400 text-sm md:text-lg max-w-2xl mx-auto mb-6 md:mb-10 leading-relaxed">
                I believe great engineering is invisible the best code disappears into seamless experiences.
            </p>
            <motion.div
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="inline-block"
            >
                <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 md:gap-3 px-6 py-3 md:px-12 md:py-5 bg-white text-black text-sm md:text-lg font-semibold rounded-full hover:bg-zinc-100 transition-all duration-300"
                >
                    <span>Let&apos;s Work Together</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
            </motion.div>
        </div>
    </PanelShell>
);

const ConnectPanel = () => (
    <PanelShell accentColor="rgba(161,161,170,0.3)">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <div>
                <p className="text-zinc-600 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.4em] mb-4 md:mb-6">02 — Connect</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white font-display mb-3 md:mb-4">Gung Febrian</h3>
                <p className="text-zinc-500 text-sm md:text-base leading-relaxed mb-6 md:mb-8">
                    Computer Engineering Student<br />
                    Institut Teknologi Sepuluh Nopember<br />
                    Surabaya, Indonesia
                </p>
                <div className="flex gap-3">
                    {socials.map((social) => (
                        <Link
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            aria-label={social.label}
                            className="p-3 md:p-3.5 rounded-xl bg-zinc-800/60 border border-zinc-700/40 text-zinc-400 hover:text-white hover:bg-zinc-700/60 hover:border-zinc-600/50 transition-all duration-300"
                        >
                            {social.icon}
                        </Link>
                    ))}
                </div>
            </div>
            <div className="md:text-right">
                <h4 className="text-xs md:text-sm font-semibold text-zinc-600 uppercase tracking-widest mb-5 md:mb-8">Navigate</h4>
                <div className="flex flex-col gap-3 md:gap-4 md:items-end">
                    {[
                        { label: 'Home', href: '/' },
                        { label: 'Projects', href: '/projects' },
                        { label: 'Contact', href: '/contact' },
                        { label: 'Resume', href: '/resume.pdf', external: true }
                    ].map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            className="text-zinc-400 hover:text-white transition-colors duration-200 text-lg md:text-xl inline-block hover:translate-x-[-4px] transform-gpu"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    </PanelShell>
);

const ColophonPanel = () => (
    <PanelShell accentColor="rgba(161,161,170,0.3)">
        <div className="text-center py-4 md:py-12">
            <p className="text-zinc-600 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.4em] mb-5 md:mb-8">03 — Colophon</p>
            <h3 className="text-xl md:text-3xl font-bold text-white mb-3 md:mb-4">
                Designed & built with purpose
            </h3>
            <p className="text-zinc-500 text-xs md:text-base max-w-lg mx-auto mb-6 md:mb-8 leading-relaxed">
                Crafted with Next.js, Framer Motion, and Tailwind CSS.
            </p>
            <div className="flex items-center justify-center gap-2 md:gap-3 text-zinc-700 text-xs font-mono">
                <span>©</span>
                <span>{new Date().getFullYear()}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>Gung Febrian</span>
            </div>
        </div>
    </PanelShell>
);

/* ═══════════════════════════════════════════
   DESKTOP: Scroll-driven stacking panels
   ═══════════════════════════════════════════ */
const StackPanel = ({
    index,
    activeIndex,
    children,
}: {
    index: number;
    activeIndex: MotionValue<number>;
    children: React.ReactNode;
}) => {
    const y = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < -1) return 600;
        if (d < 0) return d * -600;
        return d * -24;
    });
    const scale = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < 0) return 1;
        return Math.max(0.85, 1 - d * 0.06);
    });
    const opacity = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < -1.2) return 0;
        if (d < 0) return Math.min(1, 1.2 + d);
        return Math.max(0.35, 1 - d * 0.25);
    });
    const rotateX = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d < -0.5) return 6;
        if (d < 0) return d * -12;
        return d * -1.5;
    });
    const brightness = useTransform(activeIndex, (v: number) => {
        const d = v - index;
        if (d <= 0) return 1;
        return Math.max(0.5, 1 - d * 0.18);
    });
    const zIndex = useTransform(activeIndex, (v: number) => PANEL_COUNT + 10 - Math.round(Math.abs(v - index)));

    return (
        <motion.div
            className="w-full"
            style={{
                y, scale, opacity, rotateX, zIndex,
                filter: useTransform(brightness, (b) => `brightness(${b})`),
                transformOrigin: "top center",
                willChange: "transform, opacity, filter",
                gridRow: 1, gridColumn: 1,
            }}
        >
            {children}
        </motion.div>
    );
};

const DesktopLayout = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });
    const rawActive = useTransform(scrollYProgress, [0.1, 0.9], [0, PANEL_COUNT - 1]);
    const activeIndex = useSpring(rawActive, { stiffness: 80, damping: 25, restDelta: 0.001 });
    const headerOpacity = useTransform(scrollYProgress, [0, 0.05, 0.15], [1, 1, 0]);
    const headerScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.9]);

    return (
        <section
            ref={containerRef}
            id="footer"
            className="relative w-full"
            style={{ height: `${(PANEL_COUNT + 1.5) * 100}vh` }}
        >
            <div className="sticky top-0 h-screen flex flex-col items-center px-4 md:px-8">
                <div
                    className="w-full max-w-5xl pt-24 md:pt-32 pb-4 text-center flex-shrink-0 z-20"
                >
                    <TextFadeOnScroll
                        className="mb-4"
                        revealStart={0.95}
                        revealEnd={0.6}
                        edgePct={30}
                        blur
                        blurPx={12}
                        offsetY={40}
                    >
                        <p className="text-zinc-600 text-xs uppercase tracking-[0.5em] mb-6">
                            The Journey Continues
                        </p>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white font-display leading-none">
                            Every project<br className="md:hidden" /> <b />
                            tells a <span className="text-zinc-400 ">story</span>
                        </h2>
                    </TextFadeOnScroll>
                </div>
                <div className="relative z-10 w-full max-w-5xl flex-1 grid items-center" style={{ perspective: "1200px" }}>
                    <StackPanel index={0} activeIndex={activeIndex}><StoryPanel /></StackPanel>
                    <StackPanel index={1} activeIndex={activeIndex}><ConnectPanel /></StackPanel>
                    <StackPanel index={2} activeIndex={activeIndex}><ColophonPanel /></StackPanel>
                </div>
                <div className="flex-shrink-0 h-6 md:h-10" />
            </div>
        </section>
    );
};

/* ═══════════════════════════════════════════
   MOBILE: Simple vertical card list
   ═══════════════════════════════════════════ */
const MobileLayout = () => (
    <section id="footer" className="relative w-full px-4 py-16">
        {/* Header */}
        <TextFadeOnScroll
            className="text-center mb-10"
            revealStart={0.95}
            revealEnd={0.7}
            edgePct={25}
            blur
            blurPx={8}
            offsetY={25}
        >
            <p className="text-zinc-600 text-[10px] uppercase tracking-[0.5em] mb-4">
                The Journey Continues
            </p>
            <h2 className="text-3xl font-bold text-white font-display leading-tight whitespace-nowrap tracking-tighter">
                Every project tells a <span className="text-zinc-400">story</span>
            </h2>
        </TextFadeOnScroll>

        {/* Cards — vertical list */}
        <div className="space-y-5">
            {[
                { comp: <StoryPanel />, delay: 0 },
                { comp: <ConnectPanel />, delay: 0.1 },
                { comp: <ColophonPanel />, delay: 0.2 },
            ].map((item, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
                >
                    {item.comp}
                </motion.div>
            ))}
        </div>
    </section>
);

/* ═══════════════════════════════════════════
   MAIN — picks layout by screen size
   ═══════════════════════════════════════════ */
const Footer = () => {
    const isMobile = useIsMobile();
    return isMobile ? <MobileLayout /> : <DesktopLayout />;
};

export default Footer;
