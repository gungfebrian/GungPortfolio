"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Folder, Home, Mail } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { GlassPill } from "./GlassPill";

const MOBILE_TABS = [
	{ id: "mobile-home", label: "Home", href: "#mobile-home", Icon: Home },
	{
		id: "mobile-projects",
		label: "Projects",
		href: "#mobile-projects",
		Icon: Folder,
	},
	{
		id: "mobile-experience",
		label: "Experience",
		href: "#mobile-experience",
		Icon: Briefcase,
	},
	{
		id: "mobile-contact",
		label: "Contact",
		href: "#mobile-contact",
		Icon: Mail,
	},
] as const;

type MobileTabId = typeof MOBILE_TABS[number]["id"];

export type MobileGlassDockProps = {
	hidden?: boolean;
};

export function MobileGlassDock({ hidden = false }: MobileGlassDockProps) {
	const reducedMotion = useReducedMotion();
	const [activeTab, setActiveTab] = useState<MobileTabId>("mobile-home");
	const lockUntilRef = useRef<number>(0);

	const updateActiveFromScroll = useCallback(() => {
		if (Date.now() < lockUntilRef.current) return;

		const scrollBottom = window.innerHeight + window.scrollY;
		const docHeight = document.documentElement.scrollHeight;
		const isAtBottom = docHeight > 0 && scrollBottom >= docHeight - 24;

		let current: MobileTabId = "mobile-home";
		let lastFound: MobileTabId = "mobile-home";

		for (const tab of MOBILE_TABS) {
			const section = document.getElementById(tab.id);
			if (!section) continue;
			lastFound = tab.id;
			const rect = section.getBoundingClientRect();
			if (rect.top <= 120) {
				current = tab.id;
			}
		}

		setActiveTab(isAtBottom ? lastFound : current);
	}, []);

	useEffect(() => {
		if (typeof window === "undefined" || !("matchMedia" in window)) return;

		const mq = window.matchMedia("(max-width: 1023px)");
		let rafId = 0;
		let listening = false;

		const handleScroll = () => {
			if (rafId !== 0) return;
			rafId = window.requestAnimationFrame(() => {
				rafId = 0;
				updateActiveFromScroll();
			});
		};

		const attach = () => {
			if (listening) return;
			listening = true;
			updateActiveFromScroll();
			window.addEventListener("scroll", handleScroll, {
				passive: true,
			});
		};

		const detach = () => {
			if (!listening) return;
			listening = false;
			window.removeEventListener("scroll", handleScroll);
			if (rafId !== 0) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
		};

		const sync = (matches: boolean) => {
			if (matches) {
				attach();
			} else {
				detach();
			}
		};

		sync(mq.matches);

		const handleMediaChange = (event: MediaQueryListEvent) => {
			sync(event.matches);
		};

		mq.addEventListener("change", handleMediaChange);

		return () => {
			mq.removeEventListener("change", handleMediaChange);
			detach();
		};
	}, [updateActiveFromScroll]);

	const handleTabClick = useCallback(
		(tabId: MobileTabId) => {
			setActiveTab(tabId);
			lockUntilRef.current = Date.now() + 800;

			const target = document.getElementById(tabId);
			if (target) {
				target.scrollIntoView({
					behavior: reducedMotion ? "auto" : "smooth",
					block: "start",
				});
			}
		},
		[reducedMotion],
	);

	return (
		<div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 lg:hidden">
			<motion.nav
				aria-label="Mobile navigation"
				aria-hidden={hidden}
				initial={false}
				animate={hidden ? { opacity: 0, y: 100 } : { opacity: 1, y: 0 }}
				transition={
					reducedMotion
						? { duration: 0 }
						: { type: "spring", stiffness: 360, damping: 32 }
				}
				className={cn(
					"font-jakarta",
					hidden ? "pointer-events-none" : "pointer-events-auto",
				)}
			>
				<GlassPill
					as="div"
					className="h-12 rounded-full bg-white/55 dark:bg-[#141414]/75"
					contentClassName="flex h-full items-center gap-1 px-2"
				>
					{MOBILE_TABS.map(({ id, label, Icon }) => {
						const isActive = activeTab === id;

						return (
							<button
								key={id}
								type="button"
								tabIndex={hidden ? -1 : 0}
								aria-label={label}
								aria-current={isActive ? "page" : undefined}
								onClick={() => handleTabClick(id)}
								className={cn(
									"relative flex h-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]",
									isActive ? "px-3" : "min-w-[40px] px-2",
								)}
							>
								{isActive && (
									<motion.span
										layoutId="activeMobileTab"
										aria-hidden="true"
										className="absolute inset-0 rounded-full bg-[#121212] dark:bg-white"
										transition={
											reducedMotion
												? { duration: 0 }
												: { type: "spring", stiffness: 380, damping: 30 }
										}
									/>
								)}
								<span className="relative z-10 flex items-center justify-center gap-2">
									<Icon
										aria-hidden="true"
										strokeWidth={1.75}
										className={cn(
											"h-4 w-4 shrink-0",
											isActive
												? "text-white dark:text-[#121212]"
												: "text-[#121212] dark:text-white",
										)}
									/>
									{isActive && (
										<span className="whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em] text-white dark:text-[#121212]">
											{label}
										</span>
									)}
								</span>
							</button>
						);
					})}
				</GlassPill>
			</motion.nav>
		</div>
	);
}

export default MobileGlassDock;
