"use client";
import { Github, Mail, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Nav";

const socials = [
	{
		icon: <Linkedin size={20} />,
		href: "https://linkedin.com/in/gungfebrian",
		label: "LinkedIn",
		handle: "gungfebrian",
	},
	{
		icon: <Mail size={20} />,
		href: "mailto:guefef17@gmail.com",
		label: "Email",
		handle: "guefef17@gmail.com",
	},
	{
		icon: <Github size={20} />,
		href: "https://github.com/gungfebrian",
		label: "Github",
		handle: "gungfebrian",
	},
	{
		icon: <Instagram size={20} />,
		href: "https://instagram.com/gunkfebrian",
		label: "Instagram",
		handle: "@gunkfebrian",
	},
];

// Animation variants
const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
			delayChildren: 0.3,
		},
	},
};

const cardVariants = {
	hidden: {
		opacity: 0,
		y: 30,
		scale: 0.95,
	},
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			duration: 0.6,
			ease: [0.22, 1, 0.36, 1], // Apple ease
		},
	},
};

const headerVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.7,
			ease: [0.22, 1, 0.36, 1],
		},
	},
};

export default function Contact() {
	return (
		<div className="bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0 min-h-screen">
			<Navigation rightLink={{ href: "/projects", label: "Projects" }} />
			<div className="flex items-center justify-center min-h-screen px-[5%] mx-auto">
				<div className="w-[90%] max-w-4xl mx-auto py-24">
					{/* Header Section with animation */}
					<motion.div
						className="text-center mb-10 md:mb-14"
						initial="hidden"
						animate="visible"
						variants={headerVariants}
					>
						<motion.p
							className="text-zinc-500 text-xs sm:text-sm uppercase tracking-[0.3em] mb-3"
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								duration: 0.5,
								delay: 0.1,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							Get in Touch
						</motion.p>
						<motion.h1
							className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 font-display mb-3"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								duration: 0.6,
								delay: 0.15,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							Let's Connect
						</motion.h1>
						<motion.p
							className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed"
							initial={{ opacity: 0, y: 15 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{
								duration: 0.6,
								delay: 0.25,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							Open to opportunities, internships, research collaboration. Choose
							your preferred platform below.
						</motion.p>
					</motion.div>

					{/* Social Cards Grid with staggered animation */}
					<motion.div
						className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						{socials.map((s, index) => (
							<motion.div
								key={s.label}
								variants={cardVariants}
								whileHover={{
									y: -6,
									scale: 1.02,
									transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
								}}
							>
								<Link
									href={s.href}
									target="_blank"
									className="group relative flex flex-col items-center gap-4 p-6 sm:p-8 md:p-10 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-900 hover:border-zinc-600 transition-all duration-300 h-full"
								>
									{/* Animated gradient line */}
									<motion.span
										className="absolute w-px h-1/2 bg-gradient-to-b from-zinc-500 via-zinc-500/50 to-transparent"
										aria-hidden="true"
										initial={{ scaleY: 0, opacity: 0 }}
										animate={{ scaleY: 1, opacity: 1 }}
										transition={{
											duration: 0.8,
											delay: 0.4 + index * 0.1,
											ease: [0.22, 1, 0.36, 1],
										}}
										style={{ originY: 0 }}
									/>

									{/* Icon */}
									<motion.span
										className="relative z-10 flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 text-sm border rounded-full text-zinc-400 group-hover:text-zinc-100 group-hover:bg-zinc-800 border-zinc-600 bg-zinc-900 group-hover:border-zinc-500 shadow-lg group-hover:shadow-xl transition-all duration-300"
										whileHover={{ scale: 1.1 }}
										transition={{ type: "spring", stiffness: 400, damping: 20 }}
									>
										{s.icon}
									</motion.span>

									<div className="z-10 flex flex-col items-center">
										<span className="text-base sm:text-lg md:text-xl font-medium text-zinc-300 group-hover:text-white font-display transition-colors duration-300">
											{s.handle}
										</span>
										<span className="mt-2 text-xs sm:text-sm text-center text-zinc-500 group-hover:text-zinc-400 transition-colors duration-300">
											{s.label}
										</span>
									</div>
								</Link>
							</motion.div>
						))}
					</motion.div>

					{/* Footer Note with fade in */}
					<motion.div
						className="text-center mt-8 sm:mt-10 text-xs sm:text-sm text-zinc-600"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.8 }}
					>
						<p>Response time: Usually within 24 hours</p>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
