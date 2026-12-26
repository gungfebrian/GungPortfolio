import {
	Accessibility,
	Bot,
	Box,
	Cast,
	Code2,
	Cpu,
	Database,
	Eye,
	FlaskConical,
	Gamepad2,
	Globe,
	Layers,
	MapPin,
	Monitor,
	ScanFace,
	Server,
	ShieldCheck,
	Smartphone,
	Sparkles,
	Terminal,
	Video,
	Volume2,
	Wifi,
	Wrench,
} from "lucide-react";
import type { ReactNode } from "react";
import {
	AppleMark,
	BluetoothMark,
	CoreMLMark,
	Esp32Mark,
	MapKitMark,
	NextJsMark,
	SwiftMark,
	SwiftUIMark,
	VisionMark,
} from "@/components/portfolio/BrandIcons";
import { cn } from "@/lib/utils";

export type TechStackBadgesProps = {
	tags?: readonly string[];
	label?: string;
	className?: string;
};

/**
 * Filters out the curatorial "Featured" marker and deduplicates tech tags
 * case-insensitively while preserving original display casing.
 */
export function filterTechStackTags(tags?: readonly string[]): string[] {
	if (!tags || tags.length === 0) return [];
	const seen = new Set<string>();
	const clean: string[] = [];

	for (const rawTag of tags) {
		const tag = rawTag.trim();
		const key = tag.toLowerCase();
		if (!key || key === "featured" || seen.has(key)) {
			continue;
		}
		seen.add(key);
		clean.push(tag);
	}

	return clean;
}

const ICON_CLASS = "h-3.5 w-3.5 shrink-0";

function renderTagIcon(tag: string): ReactNode {
	const key = tag.trim().toLowerCase();

	// Apple frameworks & bespoke optical brand marks
	if (key.includes("swiftui")) {
		return <SwiftUIMark className={ICON_CLASS} />;
	}
	if (
		key.includes("swiftdata") ||
		key.includes("core data") ||
		key.includes("sqlite") ||
		key.includes("postgres") ||
		key.includes("pgvector") ||
		key.includes("supabase") ||
		key.includes("firebase") ||
		key.includes("redis") ||
		key.includes("sql") ||
		key.includes("database")
	) {
		return (
			<Database className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (key === "swift" || key.startsWith("swift ")) {
		return <SwiftMark className={ICON_CLASS} />;
	}
	if (key === "ios" || key.includes("iphone") || key.includes("mobile")) {
		return (
			<Smartphone
				className={ICON_CLASS}
				strokeWidth={1.75}
				aria-hidden="true"
			/>
		);
	}
	if (
		key === "macos" ||
		key.includes("appkit") ||
		key.includes("desktop") ||
		key === "oled"
	) {
		return (
			<Monitor className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("apple vision") ||
		key === "vision" ||
		key.includes("visionkit")
	) {
		return <VisionMark className={ICON_CLASS} />;
	}
	if (
		key.includes("core bluetooth") ||
		key.includes("bluetooth") ||
		key.includes("ble")
	) {
		return <BluetoothMark className={ICON_CLASS} />;
	}
	if (
		key.includes("core ml") ||
		key.includes("create ml") ||
		key.includes("ml kit") ||
		key.includes("tensorflow") ||
		key.includes("pytorch") ||
		key.includes("metric learning") ||
		key.includes("deep learning") ||
		key.includes("machine learning") ||
		key.includes("wildfusion") ||
		key.includes("yolo") ||
		key === "ml"
	) {
		return <CoreMLMark className={ICON_CLASS} />;
	}
	if (
		key.includes("mapkit") ||
		key.includes("h3") ||
		key.includes("geospatial")
	) {
		return <MapKitMark className={ICON_CLASS} />;
	}
	if (key.includes("location") || key.includes("gps") || key.includes("map")) {
		return (
			<MapPin className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (key.includes("airplay")) {
		return (
			<Cast className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("apple") ||
		key.includes("spritekit") ||
		key.includes("core haptics") ||
		key.includes("uikit") ||
		key.includes("watchos") ||
		key.includes("ipados") ||
		key.includes("xcode") ||
		key.includes("xctest")
	) {
		return <AppleMark className={ICON_CLASS} />;
	}

	// Hardware, embedded & robotics
	if (
		key.includes("esp32") ||
		key.includes("arduino") ||
		key.includes("stm32") ||
		key.includes("microcontroller")
	) {
		return <Esp32Mark className={ICON_CLASS} />;
	}
	if (
		key.includes("embedded") ||
		key.includes("raspberry pi") ||
		key.includes("hardware") ||
		key.includes("electronics") ||
		key.includes("firmware") ||
		key.includes("pcb")
	) {
		return <Cpu className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />;
	}
	if (
		key.includes("robotics") ||
		key.includes("robot") ||
		key.includes("autonomous")
	) {
		return <Bot className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />;
	}

	// Computer vision, biometrics & AI
	if (
		key.includes("biometric") ||
		key.includes("face") ||
		key.includes("re-id") ||
		key.includes("photo-id") ||
		key.includes("miewid") ||
		key.includes("i3s")
	) {
		return (
			<ScanFace className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("computer vision") ||
		key.includes("opencv") ||
		key.includes("roboflow") ||
		key.includes("xfeat") ||
		key.includes("lighterglue") ||
		key.includes("camera")
	) {
		return <Eye className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />;
	}
	if (
		key === "ai" ||
		key.includes("artificial intelligence") ||
		key.includes("naturallanguage") ||
		key.includes("natural language") ||
		key.includes("gemini") ||
		key.includes("llm") ||
		key.includes("nlp") ||
		key.includes("genai")
	) {
		return (
			<Sparkles className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}

	// Networking, IoT, media, 3D & web
	if (
		key === "iot" ||
		key.includes("wi-fi") ||
		key.includes("wifi") ||
		key.includes("websocket") ||
		key.includes("webrtc") ||
		key.includes("mqtt") ||
		key.includes("network")
	) {
		return (
			<Wifi className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (key.includes("next.js") || key === "nextjs") {
		return <NextJsMark className={ICON_CLASS} />;
	}
	if (
		key.includes("3d") ||
		key.includes("webgpu") ||
		key.includes("webgl") ||
		key.includes("three.js") ||
		key.includes("metal") ||
		key.includes("cad") ||
		key.includes("blender")
	) {
		return <Box className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />;
	}
	if (key.includes("audio") || key.includes("i2s")) {
		return (
			<Volume2 className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("avfoundation") ||
		key.includes("video") ||
		key.includes("media")
	) {
		return (
			<Video className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("distributed") ||
		key.includes("node.js") ||
		key === "nodejs" ||
		key.includes("fastapi") ||
		key.includes("hummingbird") ||
		key.includes("backend") ||
		key.includes("server") ||
		key.includes("docker") ||
		key.includes("cloudflare")
	) {
		return (
			<Server className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("research") ||
		key.includes("experiment") ||
		key.includes("benchmark") ||
		key.includes("evaluation") ||
		key.includes("ransac") ||
		key.includes("naive bayes")
	) {
		return (
			<FlaskConical
				className={ICON_CLASS}
				strokeWidth={1.75}
				aria-hidden="true"
			/>
		);
	}
	if (
		key.includes("security") ||
		key.includes("privacy") ||
		key.includes("keychain") ||
		key.includes("auth") ||
		key.includes("on-device")
	) {
		return (
			<ShieldCheck
				className={ICON_CLASS}
				strokeWidth={1.75}
				aria-hidden="true"
			/>
		);
	}
	if (key.includes("accessibility") || key === "a11y") {
		return (
			<Accessibility
				className={ICON_CLASS}
				strokeWidth={1.75}
				aria-hidden="true"
			/>
		);
	}
	if (key.includes("pygame") || key.includes("game")) {
		return (
			<Gamepad2 className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("react") ||
		key.includes("flutter") ||
		key.includes("tailwind") ||
		key.includes("css") ||
		key.includes("mvvm") ||
		key.includes("state management") ||
		key === "ui"
	) {
		return (
			<Layers className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("web") ||
		key.includes("http") ||
		key.includes("api") ||
		key.includes("html")
	) {
		return (
			<Globe className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (key.includes("interface")) {
		return (
			<Layers className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("cli") ||
		key.includes("shell") ||
		key.includes("terminal") ||
		key.includes("bash") ||
		key.includes("linux")
	) {
		return (
			<Terminal className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}
	if (
		key.includes("devops") ||
		key.includes("tool") ||
		key.includes("ci") ||
		key.includes("test")
	) {
		return (
			<Wrench className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />
		);
	}

	return <Code2 className={ICON_CLASS} strokeWidth={1.75} aria-hidden="true" />;
}

/**
 * Monochrome Apple-minimalist technology badges for opened case studies
 * (`ProjectSheet` and `/projects/[slug]`). Never placed on homepage Bento cards.
 */
export function TechStackBadges({
	tags,
	label,
	className,
}: TechStackBadgesProps) {
	const cleanTags = filterTechStackTags(tags);
	if (cleanTags.length === 0) return null;

	return (
		<div className={cn("min-w-0", className)}>
			{label ? (
				<p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#666666] dark:text-[#9E9E9E]">
					{label}
				</p>
			) : null}
			<ul
				aria-label={label ?? "Tech stack"}
				className="flex flex-wrap items-center gap-2"
			>
				{cleanTags.map((tag) => (
					<li
						key={tag.toLowerCase()}
						className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-3 py-1.5 text-[12px] font-medium leading-none text-[#1C1C1E] ring-1 ring-black/[0.06] dark:bg-white/[0.07] dark:text-[#E5E5EA] dark:ring-white/[0.09]"
					>
						<span
							aria-hidden="true"
							className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center text-[#52525B] dark:text-[#A1A1AA]"
						>
							{renderTagIcon(tag)}
						</span>
						<span>{tag}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
