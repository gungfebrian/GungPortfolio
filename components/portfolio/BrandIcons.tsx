import type React from "react";

export type BrandIconProps = React.SVGProps<SVGSVGElement> & {
	className?: string;
};

/**
 * Official Apple logo silhouette (24×24).
 */
export function AppleMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Apple</title>
			<path d="M12.13 7.75c-.79 0-2.01-.9-3.3-.87-1.7.02-3.26.99-4.13 2.51-1.76 3.06-.46 7.59 1.27 10.08.84 1.21 1.84 2.58 3.16 2.53 1.27-.05 1.74-.82 3.28-.82 1.53 0 1.96.82 3.3.79 1.36-.02 2.23-1.23 3.06-2.46.96-1.41 1.36-2.77 1.39-2.85-.03-.01-2.65-1.02-2.68-4.05-.02-2.53 2.07-3.75 2.16-3.8-1.19-1.74-3.02-1.94-3.66-1.98-1.67-.13-3.06.91-3.84.91zM14.94 5.19c.7-.84 1.17-2.02 1.04-3.19-1.01.04-2.22.67-2.94 1.52-.65.75-1.21 1.95-1.06 3.1 1.12.09 2.26-.57 2.97-1.42z" />
		</svg>
	);
}

/**
 * Authentic Swift bird swoop silhouette (24×24).
 */
export function SwiftMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Swift</title>
			<path d="M14.3 2.5c3.9 2.2 6.7 6 6.8 10.2.05 1.25-.15 2.4-.55 3.45 1.15 1.05 1.65 2.45 1.35 3.75-1.1-1.05-2.65-1.55-4.3-1.2-1.7.9-3.7 1.45-5.85 1.45-4.25 0-8-2.05-10.1-5.25 2.45 1.65 5.6 2.15 8.65 1.35 1.1-.3 2.1-.75 3-1.35-3.65-1.45-6.95-3.95-9.45-7.15-.3-.4-.6-.8-.85-1.2 2.95 2.2 6.3 3.85 9.75 4.75-3.15-2.15-5.6-4.55-7.3-7.3 2.85 2.45 6.2 4.45 9.85 5.85.65-2.65.15-5.25-1-7.4Z" />
		</svg>
	);
}

/**
 * Layered SwiftUI isometric view planes icon (24×24).
 */
export function SwiftUIMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>SwiftUI</title>
			<path
				fillOpacity={0.28}
				d="M12 13.7 20.6 17.4a.8.8 0 0 1 0 1.46l-8.12 3.48a1.2 1.2 0 0 1-.96 0L3.4 18.86a.8.8 0 0 1 0-1.46L12 13.7Z"
			/>
			<path
				fillOpacity={0.58}
				d="M12 9.1 20.6 12.8a.8.8 0 0 1 0 1.46l-8.12 3.48a1.2 1.2 0 0 1-.96 0L3.4 14.26a.8.8 0 0 1 0-1.46L12 9.1Z"
			/>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M11.52 2.46a1.2 1.2 0 0 1 .96 0l8.12 3.48a.8.8 0 0 1 0 1.46l-8.12 3.48a1.2 1.2 0 0 1-.96 0L3.4 7.4a.8.8 0 0 1 0-1.46l8.12-3.48ZM12 5.15 8.5 6.67 12 8.19l3.5-1.52L12 5.15Z"
			/>
		</svg>
	);
}

/**
 * Isometric neural cube / Core ML 3D faceted mark with razor-sharp Y-seam (24×24).
 */
export function CoreMLMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Core ML</title>
			<path fillOpacity={0.95} d="M12 2.5 19.53 6.85 12 11.2 4.47 6.85Z" />
			<path fillOpacity={0.62} d="M3.77 8.05 11.3 12.4v8.7l-7.53-4.35Z" />
			<path fillOpacity={0.34} d="M20.23 8.05 12.7 12.4v8.7l7.53-4.35Z" />
		</svg>
	);
}

/**
 * Precision Apple Vision optical reticle / iris scanner mark (24×24).
 */
export function VisionMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Apple Vision</title>
			<path d="M3.5 8V5.5a2 2 0 0 1 2-2H8" />
			<path d="M16 3.5h2.5a2 2 0 0 1 2 2V8" />
			<path d="M20.5 16v2.5a2 2 0 0 1-2 2H16" />
			<path d="M8 20.5H5.5a2 2 0 0 1-2-2V16" />
			<circle cx={12} cy={12} r={3.2} />
			<circle cx={12} cy={12} r={1.3} fill="currentColor" stroke="none" />
		</svg>
	);
}

/**
 * Crisp map pin anchored over a hexagonal H3 geospatial grid cell (24×24).
 */
export function MapKitMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>MapKit H3</title>
			<path
				fillOpacity={0.22}
				d="M12 13.8 19.6 16.6v2.8L12 21.8l-7.6-2.4v-2.8L12 13.8Z"
			/>
			<path
				d="M16.4 15.42 19.6 16.6v2.8L12 21.8l-7.6-2.4v-2.8l3.2-1.18"
				fill="none"
				stroke="currentColor"
				strokeWidth={1.65}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M12 2.4a5.6 5.6 0 0 0-5.6 5.6c0 3.74 4.1 7.64 5.14 8.58a.68.68 0 0 0 .92 0c1.04-.94 5.14-4.84 5.14-8.58A5.6 5.6 0 0 0 12 2.4Zm0 7.75a2.15 2.15 0 1 1 0-4.3 2.15 2.15 0 0 1 0 4.3Z"
			/>
		</svg>
	);
}

/**
 * Geometric Bluetooth bind-rune mark (24×24).
 */
export function BluetoothMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Bluetooth</title>
			<path d="M6.5 7.25 17.5 16.75 12 21.5V2.5l5.5 4.75L6.5 16.75" />
		</svg>
	);
}

/**
 * Hardware microchip IC with 2 bold pins per side and center silicon die (24×24).
 */
export function Esp32Mark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>ESP32</title>
			<rect x={7} y={7} width={10} height={10} rx={2} />
			<rect
				x={10}
				y={10}
				width={4}
				height={4}
				rx={0.75}
				fill="currentColor"
				stroke="none"
			/>
			<path d="M9.5 3v4M14.5 3v4" />
			<path d="M9.5 17v4M14.5 17v4" />
			<path d="M3 9.5h4M3 14.5h4" />
			<path d="M17 9.5h4M17 14.5h4" />
		</svg>
	);
}

/**
 * Minimalist geometric sea turtle silhouette / carapace icon for AdaPenyu (24×24).
 */
export function SeaTurtleMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>AdaPenyu</title>
			<path d="M12 2.4c-1.15 0-1.95 1-1.95 2.25 0 1.05.6 1.95 1.95 2.15 1.35-.2 1.95-1.1 1.95-2.15C13.95 3.4 13.15 2.4 12 2.4Z" />
			<path d="M7.55 8.85C4.5 8.7 2.2 10.8 1.8 14.15c-.06.48.4.8.82.58 1.55-.82 3.2-1.2 4.85-1.1l.08-4.78Z" />
			<path d="M16.45 8.85c3.05-.15 5.35 1.95 5.75 5.3.06.48-.4.8-.82.58-1.55-.82-3.2-1.2-4.85-1.1l-.08-4.78Z" />
			<path d="M8.75 18.05c-1.3.7-2.25 1.85-2.45 3.05-.08.45.35.8.78.64 1.25-.44 2.3-1.25 2.82-2.34l-1.15-1.35Z" />
			<path d="M15.25 18.05c1.3.7 2.25 1.85 2.45 3.05.08.45-.35.8-.78.64-1.25-.44-2.3-1.25-2.82-2.34l1.15-1.35Z" />
			<path d="M12 21.15c-.4 0-.65-.4-.55-.85l.55-1.15.55 1.15c.1.45-.15.85-.55.85Z" />
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M12 7.55c-2.65 0-4.4 2.45-4.4 5.5 0 3.05 1.8 5.5 4.4 6 2.6-.5 4.4-2.95 4.4-6 0-3.05-1.75-5.5-4.4-5.5Zm0 2.55 2.1 1.2v2.4L12 14.9l-2.1-1.2v-2.4L12 10.1Z"
			/>
		</svg>
	);
}

/**
 * Clean circular N-slash Next.js mark (24×24).
 */
export function NextJsMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Next.js</title>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M18.5 19.6A10 10 0 1 0 17.2 20.54L9.8 9.7v6.5H8.2V7.8h1.7L18.5 19.6ZM14.3 7.8h1.5v6.4l-1.5-2.1V7.8Z"
			/>
		</svg>
	);
}

/**
 * Official Institut Teknologi Sepuluh Nopember 8-tooth gear + Tugu Pahlawan + Wijayakusuma lotus emblem (24×24).
 */
export function ItsEmblem({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>Institut Teknologi Sepuluh Nopember</title>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M9.8 3.79L9.86 1.93L14.14 1.93L14.2 3.79L16.25 4.64L17.61 3.36L20.64 6.39L19.36 7.75L20.21 9.8L22.07 9.86L22.07 14.14L20.21 14.2L19.36 16.25L20.64 17.61L17.61 20.64L16.25 19.36L14.2 20.21L14.14 22.07L9.86 22.07L9.8 20.21L7.75 19.36L6.39 20.64L3.36 17.61L4.64 16.25L3.79 14.2L1.93 14.14L1.93 9.86L3.79 9.8L4.64 7.75L3.36 6.39L6.39 3.36L7.75 4.64ZM12 5.15a6.85 6.85 0 1 0 0 13.7a6.85 6.85 0 1 0 0 -13.7Z"
			/>
			<path d="M12 6.05L12.78 10.75H11.22L12 6.05Z" />
			<path d="M12 10.95c1.18 1.05 1.58 2.45 1.05 3.95L12 15.65l-1.05-.75c-.53-1.5-.13-2.9 1.05-3.95Z" />
			<path d="M7.55 11.45c1.65.28 2.75 1.65 2.9 3.55-1.22-.2-2.32-.95-2.75-1.98-.18-.48-.22-1.05-.15-1.57Z" />
			<path d="M16.45 11.45c-1.65.28-2.75 1.65-2.9 3.55 1.22-.2 2.32-.95 2.75-1.98.18-.48.22-1.05.15-1.57Z" />
			<path d="M9.15 16.25h5.7l.65 1.05H8.5l.65-1.05Z" />
		</svg>
	);
}

/**
 * Official M-IOT Lab IC + diagonal PCB traces & vias emblem (24×24).
 */
export function MiotEmblem({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.6}
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>MIOT Lab</title>
			<rect x={5.5} y={5.5} width={13} height={13} rx={2.5} />
			<path d="M9 2.5v3M12 2.5v3M15 2.5v3M9 18.5v3M12 18.5v3M15 18.5v3M2.5 9h3M2.5 12h3M2.5 15h3M18.5 9h3M18.5 12h3M18.5 15h3" />
			<path d="M5.5 10h3.3l1.7-1.7M18.5 14h-3.3l-1.7 1.7" strokeWidth={1.45} />
			<circle cx={11.6} cy={8.3} r={1.25} fill="currentColor" stroke="none" />
			<circle cx={12.4} cy={15.7} r={1.25} fill="currentColor" stroke="none" />
			<circle cx={15} cy={9.4} r={1.15} />
			<circle cx={9} cy={14.6} r={1.15} />
		</svg>
	);
}

/**
 * Official AIESEC Human ("Blue Man") silhouette emblem (24×24).
 */
export function AiesecEmblem({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>AIESEC</title>
			<path d="M11.1 2.35Q11.52 2 12 2.13Q12.48 2.26 12.68 2.71Q12.87 3.16 12.74 3.77Q12.61 4.39 12.26 4.58Q11.9 4.77 11.81 4.97Q11.71 5.16 12 7.23Q12.29 9.29 13.81 10.61Q15.32 11.94 15.26 12.16Q15.19 12.39 14.84 12.42Q14.48 12.45 14.13 12Q13.77 11.55 13.06 11.1Q12.35 10.65 12.29 11.1Q12.23 11.55 13.81 15.84Q15.39 20.13 15.58 20.35Q15.77 20.58 16.48 20.58Q17.19 20.58 17.42 20.74Q17.65 20.9 16.48 21.32Q15.32 21.74 15.06 21.68Q14.81 21.61 12.97 17.84Q11.13 14.06 10.48 15.71Q9.84 17.35 8.81 18.87Q7.77 20.39 7.84 20.81Q7.9 21.23 8.19 21.52Q8.48 21.81 8.42 21.9Q8.35 22 7.87 21.81Q7.39 21.61 6.94 21.19Q6.48 20.77 6.42 20.55Q6.35 20.32 7.52 18.45Q8.68 16.58 9.1 13.84Q9.52 11.1 9.52 10.39Q9.52 9.68 9.1 10.71Q8.68 11.74 8.52 12.58Q8.35 13.42 8 13.45Q7.65 13.48 7.58 13.16Q7.52 12.84 8.32 9.87Q9.13 6.9 9.84 5.97Q10.55 5.03 10.61 3.87Q10.68 2.71 11.1 2.35Z" />
		</svg>
	);
}

/**
 * Official TEDx wordmark emblem (24×24).
 */
export function TedxMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>TEDx</title>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M1 8.8h5.56v1.64H4.77v4.76H2.79v-4.76H1ZM6.88 8.8h5.41v1.64H8.86v.8h3.43v1.52H8.86v.8h3.43v1.64H6.88ZM12.62 8.8h2.86c2.24 0 3.28 1.25 3.28 3.21 0 1.96-1.04 3.19-3.28 3.19h-2.86Zm1.98 1.64v3.12h.77c1.23 0 1.41-.99 1.41-1.58 0-.4-.13-1.54-1.55-1.54ZM19.04 8.8h1.38l.58.95.58-.95h1.38l-1.26 1.94 1.3 1.99h-1.39l-.61-.99-.61.99H19l1.3-1.99Z"
			/>
		</svg>
	);
}

/**
 * Official GitHub Octocat silhouette (24×24).
 */
export function GitHubMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>GitHub</title>
			<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
		</svg>
	);
}

/**
 * Official LinkedIn glyph (24×24).
 */
export function LinkedInMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>LinkedIn</title>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z"
			/>
		</svg>
	);
}

/**
 * Distinctive custom geometric GF architectural monogram (40×24).
 */
export function GfMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 40 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>GF</title>
			<path d="M11.5 3.5C6.8 3.5 3 7.3 3 12s3.8 8.5 8.5 8.5c4.35 0 7.95-3.25 8.44-7.46L20 11.2h-8.2v2.6h5.12c-.68 2.28-2.82 3.9-5.42 3.9-3.15 0-5.7-2.55-5.7-5.7s2.55-5.7 5.7-5.7c1.92 0 3.63.95 4.67 2.42l2.3-1.62A8.46 8.46 0 0 0 11.5 3.5Z" />
			<path d="M23 3.5h14v2.8H25.8v4.9h8.8V14h-8.8v6.5H23V3.5Z" />
			<rect x={34.2} y={17.7} width={2.8} height={2.8} rx={0.4} />
		</svg>
	);
}

/**
 * Glossy Apple App Store icon badge (blue gradient squircle + specular top sheen + A-frame).
 */
export function AppStoreGlossyMark({ className, ...props }: BrandIconProps) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden="true"
			className={className}
			{...props}
		>
			<title>App Store</title>
			<defs>
				<linearGradient
					id="appstore-glossy-bg"
					x1="12"
					y1="0"
					x2="12"
					y2="24"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stopColor="#35C6FF" />
					<stop offset="48%" stopColor="#1B8CFA" />
					<stop offset="100%" stopColor="#0C5EE0" />
				</linearGradient>
				<linearGradient
					id="appstore-glossy-sheen"
					x1="12"
					y1="0.8"
					x2="12"
					y2="13"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
					<stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
				</linearGradient>
			</defs>
			<rect
				x="0.5"
				y="0.5"
				width="23"
				height="23"
				rx="5.4"
				fill="url(#appstore-glossy-bg)"
			/>
			<path
				d="M5.9 1.2h12.2c2.8 0 4.6 1.8 4.7 4.7 0 2.6-4.4 5.2-10.8 5.2S1.2 8.5 1.2 5.9C1.3 3 3.1 1.2 5.9 1.2Z"
				fill="url(#appstore-glossy-sheen)"
			/>
			<rect
				x="0.75"
				y="0.75"
				width="22.5"
				height="22.5"
				rx="5.15"
				stroke="#FFFFFF"
				strokeOpacity="0.32"
				strokeWidth="0.75"
			/>
			<path
				d="M12.95 5.45 7.45 15M11.05 5.45l5.5 9.55M5.8 14.95h8.7M16.15 14.95h2.05M6.65 17.65l-.75 1.3M17.35 17.65l.75 1.3"
				stroke="#FFFFFF"
				strokeWidth="1.9"
				strokeLinecap="round"
			/>
		</svg>
	);
}
