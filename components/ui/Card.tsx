"use client";
import { motion, useMotionTemplate, useSpring } from "framer-motion";
import { PropsWithChildren } from "react";

export const Card: React.FC<PropsWithChildren<{ disableHoverScale?: boolean }>> = ({ children, disableHoverScale = false }) => {
	const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
	const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

	function onMouseMove({ currentTarget, clientX, clientY }: any) {
		const { left, top } = currentTarget.getBoundingClientRect();
		mouseX.set(clientX - left);
		mouseY.set(clientY - top);
	}
	const maskImage = useMotionTemplate`radial-gradient(280px at ${mouseX}px ${mouseY}px, white, transparent)`;
	const style = { maskImage, WebkitMaskImage: maskImage };

	return (
		<motion.div
			onMouseMove={onMouseMove}
			whileHover={disableHoverScale ? {} : { scale: 1.015 }}
			transition={{
				duration: 0.4,
				ease: [0.16, 1, 0.3, 1],
			}}
			className="overflow-hidden relative duration-700 border rounded-[2rem] bg-zinc-950 border-zinc-800 hover:border-zinc-400/50 group cursor-pointer shadow-2xl shadow-black/50 h-full"
		>
			<div className="pointer-events-none absolute inset-0 z-10 rounded-[2rem]">
				<motion.div
					className="absolute inset-0 z-30 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
					style={style}
				/>
			</div>

			<div className="relative z-0 h-full">{children}</div>
		</motion.div>
	);
};
