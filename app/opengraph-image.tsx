import { ImageResponse } from "next/og";

export const alt =
	"Gung Febrian — iOS apps & vision systems, macOS, robotics, and embedded engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				backgroundColor: "#000000",
				backgroundImage:
					"radial-gradient(circle at 50% 38%, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.03) 34%, rgba(0, 0, 0, 0) 68%)",
				color: "#FFFFFF",
				padding: "64px 72px",
				fontFamily:
					'-apple-system, BlinkMacSystemFont, "Plus Jakarta Sans", "Inter", sans-serif',
			}}
		>
			{/* Top: Crisp geometric GF. mark */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					width: "100%",
				}}
			>
				{/* rome-ignore lint/a11y/noSvgWithoutTitle: next/og ImageResponse rasterizes to PNG and does not render SVG title nodes */}
				<svg
					width="104"
					height="62"
					viewBox="0 0 40 24"
					fill="#FFFFFF"
					aria-hidden="true"
				>
					<path d="M11.5 3.5C6.8 3.5 3 7.3 3 12s3.8 8.5 8.5 8.5c4.35 0 7.95-3.25 8.44-7.46L20 11.2h-8.2v2.6h5.12c-.68 2.28-2.82 3.9-5.42 3.9-3.15 0-5.7-2.55-5.7-5.7s2.55-5.7 5.7-5.7c1.92 0 3.63.95 4.67 2.42l2.3-1.62A8.46 8.46 0 0 0 11.5 3.5Z" />
					<path d="M23 3.5h14v2.8H25.8v4.9h8.8V14h-8.8v6.5H23V3.5Z" />
					<rect x="34.2" y="17.7" width="2.8" height="2.8" rx="0.4" />
				</svg>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						border: "1px solid rgba(255, 255, 255, 0.16)",
						backgroundColor: "rgba(255, 255, 255, 0.05)",
						borderRadius: 9999,
						padding: "10px 22px",
						fontSize: 18,
						fontWeight: 500,
						letterSpacing: -0.2,
						color: "#D4D4D8",
					}}
				>
					Apple Developer Academy · ITS
				</div>
			</div>

			{/* Center: Monochrome Apple Keynote headline */}
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					gap: 16,
				}}
			>
				<div
					style={{
						display: "flex",
						fontSize: 92,
						fontWeight: 700,
						lineHeight: 1.02,
						letterSpacing: -4.2,
						color: "#FFFFFF",
					}}
				>
					Gung Febrian
				</div>
				<div
					style={{
						display: "flex",
						fontSize: 38,
						fontWeight: 500,
						lineHeight: 1.2,
						letterSpacing: -1.1,
						color: "#A1A1AA",
					}}
				>
					iOS apps &amp; vision systems.
				</div>
			</div>

			{/* Bottom: Hairline architectural footer */}
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					width: "100%",
					borderTop: "1px solid rgba(255, 255, 255, 0.14)",
					paddingTop: 26,
					fontSize: 22,
					letterSpacing: -0.3,
				}}
			>
				<div style={{ display: "flex", color: "#8E8E93" }}>
					SwiftUI · Core ML · Apple Vision · Robotics
				</div>
				<div style={{ display: "flex", fontWeight: 600, color: "#FFFFFF" }}>
					gungfebrian.site
				</div>
			</div>
		</div>,
		size,
	);
}
