import type { CSSProperties } from "react";

type Face = "left" | "right" | "top" | "bottom";
type FaceClassNames = Partial<Record<Face, string>>;

type MuseumShadowBoxFacesProps = {
	width: string;
	height: string;
	depth: string;
	className?: string;
	dataMuseum?: string;
	faceClassNames?: FaceClassNames;
};

type ShadowBoxStyle = CSSProperties & {
	"--museum-box-width": string;
	"--museum-box-height": string;
	"--museum-box-depth": string;
};

const FACE_STYLES: Record<Face, CSSProperties> = {
	left: {
		width: "var(--museum-box-depth)",
		height: "var(--museum-box-height)",
		marginLeft: "calc(var(--museum-box-depth) * -0.5)",
		marginTop: "calc(var(--museum-box-height) * -0.5)",
		transform:
			"translate3d(calc(var(--museum-box-width) * -0.5), 0, calc(var(--museum-box-depth) * -0.5)) rotateY(90deg)",
	},
	right: {
		width: "var(--museum-box-depth)",
		height: "var(--museum-box-height)",
		marginLeft: "calc(var(--museum-box-depth) * -0.5)",
		marginTop: "calc(var(--museum-box-height) * -0.5)",
		transform:
			"translate3d(calc(var(--museum-box-width) * 0.5), 0, calc(var(--museum-box-depth) * -0.5)) rotateY(90deg)",
	},
	top: {
		width: "var(--museum-box-width)",
		height: "var(--museum-box-depth)",
		marginLeft: "calc(var(--museum-box-width) * -0.5)",
		marginTop: "calc(var(--museum-box-depth) * -0.5)",
		transform:
			"translate3d(0, calc(var(--museum-box-height) * -0.5), calc(var(--museum-box-depth) * -0.5)) rotateX(90deg)",
	},
	bottom: {
		width: "var(--museum-box-width)",
		height: "var(--museum-box-depth)",
		marginLeft: "calc(var(--museum-box-width) * -0.5)",
		marginTop: "calc(var(--museum-box-depth) * -0.5)",
		transform:
			"translate3d(0, calc(var(--museum-box-height) * 0.5), calc(var(--museum-box-depth) * -0.5)) rotateX(90deg)",
	},
};

export function MuseumShadowBoxFaces({
	width,
	height,
	depth,
	className = "",
	dataMuseum,
	faceClassNames = {},
}: MuseumShadowBoxFacesProps) {
	const style: ShadowBoxStyle = {
		"--museum-box-width": width,
		"--museum-box-height": height,
		"--museum-box-depth": depth,
	};

	return (
		<div
			aria-hidden="true"
			className={`pointer-events-none absolute left-1/2 top-1/2 h-[var(--museum-box-height)] w-[var(--museum-box-width)] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d] ${className}`}
			style={style}
		>
			{(Object.keys(FACE_STYLES) as Face[]).map((face) => (
				<span
					key={face}
					aria-hidden="true"
					data-museum={dataMuseum}
					className={`absolute left-1/2 top-1/2 ${faceClassNames[face] ?? ""}`}
					style={FACE_STYLES[face]}
				/>
			))}
		</div>
	);
}
