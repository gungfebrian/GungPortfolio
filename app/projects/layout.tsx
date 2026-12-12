export default function ProjectsLayout({
	children,
}: { children: React.ReactNode }) {
	return (
		<div className="relative min-h-screen bg-[#F0F0F0] dark:bg-black">
			{children}
		</div>
	);
}
