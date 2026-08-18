/*
 * The wrapper every project route sits in. It used to paint a zinc gradient
 * from the pre-museum design; the rooms now paint their own walls, so this only
 * needs to guarantee a dark ground under them.
 */
export default function ProjectsLayout({
	children,
}: { children: React.ReactNode }) {
	return <div className="relative min-h-screen bg-archive-obsidian">{children}</div>;
}
