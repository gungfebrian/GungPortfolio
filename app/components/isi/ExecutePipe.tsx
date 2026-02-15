"use client";
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Target, Layers, Cpu, Rocket } from 'lucide-react';

const ExecutePipe = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  // Parallax layers
  const headerY = useTransform(smooth, [0, 1], ["25%", "-10%"]);
  const cardsY = useTransform(smooth, [0, 1], ["18%", "-8%"]);
  const lineScale = useTransform(smooth, [0.15, 0.5], [0, 1]);

  const steps = [
    {
      icon: <Target size={32} className="text-zinc-900" />,
      title: "Define",
      description: "Establish the problem, constraints, and performance targets.",
      color: "bg-zinc-200",
      label: "01"
    },
    {
      icon: <Layers size={32} className="text-white" />,
      title: "Architect",
      description: "Design system boundaries and isolate real time control from heavy computation.",
      color: "bg-zinc-700",
      label: "02"
    },
    {
      icon: <Cpu size={32} className="text-white" />,
      title: "Build & Optimize",
      description: "Implement, test, measure, and refactor until stable under load.",
      color: "bg-zinc-900 border border-zinc-800",
      label: "03"
    },
    {
      icon: <Rocket size={32} className="text-zinc-900" />,
      title: "Delivery",
      description: "Package, document, and deploy a maintainable system.",
      color: "bg-zinc-100",
      label: "04"
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="pipeline"
      className="relative min-h-screen flex flex-col justify-center py-16 md:py-24 bg-transparent overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — drifts slower (background depth) */}
        <motion.div
          className="text-center mb-24"
          style={{ y: headerY }}
        >
          <motion.p
            className="text-zinc-500 text-sm uppercase tracking-[0.3em] mb-4"
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            Workflow System
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-6xl font-bold text-white font-display uppercase tracking-tighter mb-4"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            Execution Pipeline
          </motion.h2>
          <motion.p
            className="text-zinc-500 text-sm italic max-w-xl mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            A repeatable process for building reliable systems.
          </motion.p>
        </motion.div>

        {/* Cards container — moves faster (foreground) */}
        <motion.div className="relative" style={{ y: cardsY }}>
          {/* Connecting line that grows with scroll */}
          <div className="hidden md:block absolute top-12 left-0 right-0 mx-[12.5%] h-[1px] z-0">
            <motion.div
              className="h-full bg-zinc-800/30 origin-left"
              style={{ scaleX: lineScale }}
            />
            <AnimatePresence>
              {hoveredIndex !== null && (
                <motion.div
                  key={hoveredIndex}
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
                  className="absolute top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-zinc-400/15 to-transparent"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Cards grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
              hidden: {}
            }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, scale: 0.75, y: 50, filter: "blur(8px)" },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { type: "spring", stiffness: 80, damping: 15, mass: 0.8 }
                  }
                }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                whileHover={{ y: -16, scale: 1.04 }}
                className="relative flex flex-col items-center text-center group cursor-pointer"
              >
                {/* Step Number */}
                <motion.div
                  className="absolute -top-4 -right-2 text-[40px] font-mono font-black text-zinc-900/30 group-hover:text-zinc-700/50 transition-colors duration-500 select-none"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  {step.label}
                </motion.div>

                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 0 }}
                  className={`w-24 h-24 ${step.color} rounded-[2rem] rotate-3 group-hover:rotate-0 transition-all duration-500 flex items-center justify-center mb-8 z-10 relative overflow-hidden shadow-2xl`}
                >
                  <div className="-rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    {step.icon}
                  </div>
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-3 font-display tracking-tight group-hover:text-zinc-200 transition-colors">
                  {step.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed px-6 group-hover:text-zinc-400 transition-colors duration-300">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExecutePipe;