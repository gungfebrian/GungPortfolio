import { ImageResponse } from "next/og";
import tailwindConfig from "../tailwind.config";

export const alt =
	"Gung Febrian — iOS & macOS, Computer Vision, Robotics, and Embedded Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
	const { archive: palette } = tailwindConfig.theme?.extend?.colors as {
		archive: Record<"obsidian" | "paper" | "brass", string>;
	};
	// ImageResponse requires inline styles; color values come from the site tokens.
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				background: palette.obsidian,
				color: palette.paper,
				padding: 68,
			}}
		>
			<div
				style={{
					display: "flex",
					fontSize: 22,
					letterSpacing: 5,
					color: palette.brass,
				}}
			>
				GUNG FEBRIAN / SELECTED WORK
			</div>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					fontSize: 112,
					fontWeight: 700,
					lineHeight: 0.95,
					letterSpacing: -6,
				}}
			>
				<div>MAKING</div>
				<div>SYSTEMS WORK.</div>
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					borderTop: `1px solid ${palette.brass}`,
					paddingTop: 24,
					fontSize: 21,
				}}
			>
				<div>iOS &amp; macOS / Vision / Robotics / Embedded</div>
				<div>gungfebrian.site</div>
			</div>
		</div>,
		size,
	);
}
