import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
	title: "Admin",
	robots: {
		index: false,
		follow: false,
		googleBot: {
			index: false,
			follow: false,
		},
	},
};

export default function AdminLayout({ children }: { children: ReactNode }) {
	return (
		<div className="min-h-svh bg-[#F2F2F2] font-jakarta text-[#111111] antialiased">
			{children}
		</div>
	);
}
