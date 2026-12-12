"use client";

import {
	ContactShadows,
	Environment,
	Lightformer,
	useGLTF,
} from "@react-three/drei";
import {
	Canvas,
	type ThreeEvent,
	useFrame,
	useThree,
} from "@react-three/fiber";
import type React from "react";
import {
	Component,
	type ReactNode,
	Suspense,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import * as THREE from "three";

export type Gung3DBustCanvasProps = {
	isDark: boolean;
	hasCustomModel?: boolean;
	onOpenAdaPenyu?: () => void;
	variant?: "card" | "stage";
	inView: boolean;
	paused?: boolean;
	reducedMotion: boolean;
	onReady?: () => void;
	onContextLost?: () => void;
};

type PointerRigState = {
	targetX: number;
	targetY: number;
	smoothX: number;
	smoothY: number;
	isOverCard: boolean;
	isDragging: boolean;
	dragMoved: number;
	dragYaw: number;
	dragPitch: number;
	dragHoldUntil: number;
	springYaw: number;
	springPitch: number;
	springYawVel: number;
	springPitchVel: number;
	nodAngle: number;
	nodVel: number;
	bounceOffset: number;
	bounceVel: number;
};

type LoadedTextures = {
	light: THREE.Texture;
	dark: THREE.Texture;
};

type DiscoveredEye = {
	object: THREE.Object3D;
	side: -1 | 1;
	baseQuat: THREE.Quaternion;
};

type DiscoveredBone = {
	object: THREE.Object3D;
	baseQuat: THREE.Quaternion;
};

type MorphTargetMesh = {
	mesh: THREE.Mesh;
	dict: Record<string, number>;
	influences: number[];
};

type RigDiscovery = {
	isRiggedHumanoid: boolean;
	head: DiscoveredBone | null;
	neck: DiscoveredBone | null;
	spine: DiscoveredBone | null;
	eyes: DiscoveredEye[];
	morphMeshes: MorphTargetMesh[];
};

function setArkBlendshape(
	morphMeshes: MorphTargetMesh[],
	name: string,
	value: number,
) {
	const clamped = clamp(value, 0, 1);
	for (const entry of morphMeshes) {
		const idx = entry.dict[name];
		if (idx !== undefined) {
			entry.influences[idx] = clamped;
		}
	}
}

const LIGHT_BUST_SRC = "/images/profile/gung-3d-light.jpg";
const DARK_BUST_SRC = "/images/profile/gung-3d-dark.jpg";
const IMAGE_ASPECT = 1200 / 896;
const CAMERA_Z = 4.6;
const GLB_CAMERA_Z = 4.15;
const CAMERA_FOV = 30;
const GLB_CAMERA_FOV = 28;
const CARD_MESH_OVERSCALE = 1.14;
const STAGE_MESH_OVERSCALE = 1.12;
const MAX_HOVER_YAW = (5.5 * Math.PI) / 180;
const MAX_HOVER_PITCH = (3.5 * Math.PI) / 180;
const MAX_DRAG_YAW = (14 * Math.PI) / 180;
const MAX_DRAG_PITCH = (7 * Math.PI) / 180;
const GLB_MAX_DRAG_PITCH = (32 * Math.PI) / 180;
const GLB_HOLD_DURATION = 1.35;

// Measured WebGL UV center of the emerald sea-turtle cheek sticker
const TURTLE_STICKER_UV = { u: 0.605, v: 0.48, radius: 0.042 };

function clamp(v: number, min: number, max: number): number {
	return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
	const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
	return t * t * (3 - 2 * t);
}

const CLAY_BUST_VERTEX_SHADER = /* glsl */ `
	varying vec2 vUv;

	void main() {
		vUv = uv;
		gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
	}
`;

const CLAY_BUST_FRAGMENT_SHADER = /* glsl */ `
	precision highp float;

	uniform sampler2D uLightMap;
	uniform sampler2D uDarkMap;
	uniform float uDarkMix;
	uniform vec2 uPointer;
	uniform float uParallax;
	uniform float uGrainSeed;
	uniform float uViewportAspect;
	uniform float uImageAspect;
	uniform float uMeshOverscale;
	uniform float uIsStage;

	varying vec2 vUv;

	const float FOCUS_DEPTH = 0.48;

	float lumaSRGB(vec3 linearColor) {
		vec3 srgb = pow(max(linearColor, vec3(0.0)), vec3(1.0 / 2.2));
		return dot(srgb, vec3(0.2126, 0.7152, 0.0722));
	}

	float gaussian2D(vec2 uv, vec2 center, vec2 radii) {
		vec2 d = (uv - center) / radii;
		return exp(-0.5 * dot(d, d));
	}

	float lensSuperellipse(vec2 uv, vec2 center, vec2 radii) {
		vec2 d = abs((uv - center) / radii);
		float p = pow(max(d.x, 0.0001), 2.6) + pow(max(d.y, 0.0001), 2.6);
		return pow(max(p, 0.0001), 1.0 / 2.6);
	}

	float hash12(vec2 p) {
		vec3 p3 = fract(vec3(p.xyx) * 0.1031);
		p3 += dot(p3, p3.yzx + 33.33);
		return fract((p3.x + p3.y) * p3.z);
	}

	vec2 computeBaseImageUV(vec2 planeUv) {
		// Undo mesh overscale so visible rest framing is exact while tilt/drag edges stay filled
		vec2 screenP = (planeUv - 0.5) * uMeshOverscale;

		if (uIsStage > 0.5) {
			// Full-screen Senbuzy stage: preserve full bust silhouette across ultrawide to mobile
			float uvScale = 1.04;
			if (uViewportAspect >= 0.84) {
				float scaleX = uViewportAspect / uImageAspect;
				return vec2(
					screenP.x * scaleX / uvScale + 0.5,
					screenP.y / uvScale + 0.5
				);
			}
			float fitAspect = 0.84;
			float scaleX = fitAspect / uImageAspect;
			float scaleY = fitAspect / max(uViewportAspect, 0.35);
			return vec2(
				screenP.x * scaleX / uvScale + 0.5,
				screenP.y * scaleY / uvScale + 0.5
			);
		}

		// Card mode: clean 4:3 cover-fit with 1.06 overscale and hair-safe vertical cap
		float uvScale = 1.06;
		if (uViewportAspect > uImageAspect) {
			float clampedAspect = min(uViewportAspect, 1.44);
			float ratioY = uImageAspect / clampedAspect;
			float ratioX = uViewportAspect / clampedAspect;
			return vec2(
				screenP.x * ratioX / uvScale + 0.5,
				screenP.y * ratioY / uvScale + 0.5
			);
		}
		float ratioX = uViewportAspect / uImageAspect;
		return vec2(
			screenP.x * ratioX / uvScale + 0.5,
			screenP.y / uvScale + 0.5
		);
	}

	float evalBustBounds(vec2 uv) {
		float headEnv = 1.0 - smoothstep(0.92, 1.14, length((uv - vec2(0.50, 0.58)) / vec2(0.30, 0.40)));
		float shoulderEnv = 1.0 - smoothstep(0.92, 1.14, length((uv - vec2(0.50, 0.15)) / vec2(0.38, 0.20)));
		return clamp(max(headEnv, shoulderEnv), 0.0, 1.0);
	}

	float sampleRawFgMask(vec2 uv) {
		vec2 clamped = clamp(uv, vec2(0.003), vec2(0.997));
		float lumL = lumaSRGB(texture2D(uLightMap, clamped).rgb);
		float lumD = lumaSRGB(texture2D(uDarkMap, clamped).rgb);
		float bgDiff = lumL - lumD;
		return (1.0 - smoothstep(0.42, 0.62, bgDiff)) * evalBustBounds(uv);
	}

	float sampleSmoothFgMask(vec2 uv) {
		// Soft 4-tap rotated filter eliminates step-tearing at hair/shoulder silhouette edges
		vec2 eps = vec2(0.0032, 0.0032 * uImageAspect);
		float m = 0.0;
		m += sampleRawFgMask(uv + vec2(eps.x, eps.y * 0.4));
		m += sampleRawFgMask(uv + vec2(-eps.x, -eps.y * 0.4));
		m += sampleRawFgMask(uv + vec2(-eps.x * 0.4, eps.y));
		m += sampleRawFgMask(uv + vec2(eps.x * 0.4, -eps.y));
		return m * 0.25;
	}

	float evalAnatomicalHeight(vec2 uv) {
		float headDome = gaussian2D(uv, vec2(0.50, 0.57), vec2(0.165, 0.225)) * 0.48;
		float bangs = gaussian2D(uv, vec2(0.50, 0.75), vec2(0.145, 0.080)) * 0.24;
		float hairCrown = gaussian2D(uv, vec2(0.50, 0.81), vec2(0.165, 0.115)) * 0.14;
		float leftLens = gaussian2D(uv, vec2(0.425, 0.575), vec2(0.058, 0.054)) * 0.22;
		float rightLens = gaussian2D(uv, vec2(0.575, 0.575), vec2(0.058, 0.054)) * 0.22;
		float noseBridge = gaussian2D(uv, vec2(0.50, 0.52), vec2(0.038, 0.058)) * 0.28;
		float lipsChin = gaussian2D(uv, vec2(0.50, 0.425), vec2(0.072, 0.068)) * 0.18;
		float neck = gaussian2D(uv, vec2(0.50, 0.27), vec2(0.092, 0.075)) * 0.18;
		float shoulders = gaussian2D(uv, vec2(0.50, 0.16), vec2(0.265, 0.115)) * 0.36;

		return clamp(
			headDome + bangs + hairCrown + leftLens + rightLens + noseBridge + lipsChin + neck + shoulders,
			0.0,
			0.72
		);
	}

	float evalDepthAt(vec2 uv, bool softEdge) {
		float fg = softEdge ? sampleSmoothFgMask(uv) : sampleRawFgMask(uv);
		float subjectDepth = 0.34 + evalAnatomicalHeight(uv) * 0.92;
		return mix(0.08, clamp(subjectDepth, 0.0, 1.0), fg);
	}

	void main() {
		vec2 baseUv = computeBaseImageUV(vUv);

		// 2-step iterative parallax lookup keeps silhouette edges razor-sharp with zero edge doubling
		float d0 = evalDepthAt(baseUv, true);
		vec2 uv1 = baseUv - uPointer * (d0 - FOCUS_DEPTH) * uParallax;
		float d1 = evalDepthAt(uv1, false);
		float refinedDepth = mix(d0, d1, 0.55);
		vec2 finalUv = baseUv - uPointer * (refinedDepth - FOCUS_DEPTH) * uParallax;

		vec2 sampleUv = clamp(finalUv, vec2(0.003), vec2(0.997));
		vec3 colLight = texture2D(uLightMap, sampleUv).rgb;
		vec3 colDark = texture2D(uDarkMap, sampleUv).rgb;

		// Real-time GPU Light <-> Night studio relighting in linear space
		vec3 color = mix(colLight, colDark, uDarkMix);

		// Sharp foreground silhouette at final displaced UV for lighting effects
		float lumL = lumaSRGB(colLight);
		float lumD = lumaSRGB(colDark);
		float fgMask = (1.0 - smoothstep(0.42, 0.62, lumL - lumD)) * evalBustBounds(finalUv);

		// Dynamic cursor-tracked eyeglass anti-reflective specular sweep
		vec2 leftCenter = vec2(0.428, 0.568);
		vec2 rightCenter = vec2(0.572, 0.568);
		vec2 lensRadii = vec2(0.047, 0.052);

		float distL = lensSuperellipse(finalUv, leftCenter, lensRadii);
		float distR = lensSuperellipse(finalUv, rightCenter, lensRadii);
		float maskL = 1.0 - smoothstep(0.78, 0.99, distL);
		float maskR = 1.0 - smoothstep(0.78, 0.99, distR);

		// Exclude matte-black acetate rim while letting reflection sweep cleanly over glass and eyes
		float glassMask = clamp(maskL + maskR, 0.0, 1.0) * smoothstep(0.11, 0.21, lumL) * fgMask;

		if (glassMask > 0.001) {
			vec2 localL = (finalUv - leftCenter) / lensRadii;
			vec2 localR = (finalUv - rightCenter) / lensRadii;
			vec2 lensP = maskL >= maskR ? localL : localR;
			float lensDist = min(distL, distR);

			float diag = lensP.x * 0.74 + lensP.y * 0.67;
			float sweepPos = uPointer.x * 0.95 - uPointer.y * 0.52;
			float primaryBand = exp(-pow((diag - sweepPos) * 3.1, 2.0));
			float secondaryStreak = exp(-pow((diag - sweepPos + 0.46) * 7.2, 2.0)) * 0.42;
			float edgeFresnel = smoothstep(0.32, 0.94, lensDist) * 0.16;

			// vec3(0.58, 0.68, 1.0) sRGB AR tint in linear space
			vec3 arTintLinear = pow(vec3(0.58, 0.68, 1.0), vec3(2.2));
			float arIntensity = (primaryBand * 0.62 + secondaryStreak + edgeFresnel) * mix(0.17, 0.25, uDarkMix);
			color += arTintLinear * arIntensity * glassMask;
		}

		// Subtle directional studio rim sheen modulated by cursor angle
		float hCenter = evalAnatomicalHeight(finalUv);
		float hRight = evalAnatomicalHeight(finalUv + vec2(0.012, 0.0));
		float hUp = evalAnatomicalHeight(finalUv + vec2(0.0, 0.012));
		vec3 approxNormal = normalize(vec3((hCenter - hRight) * 9.5, (hCenter - hUp) * 9.5, 1.0));
		vec3 lightDir = normalize(vec3(uPointer.x * 1.15, uPointer.y * 0.95 + 0.28, 1.0));
		float directional = clamp(dot(approxNormal, lightDir) - 0.58, 0.0, 1.0);
		float rimBand = smoothstep(0.15, 0.65, 1.0 - approxNormal.z) * fgMask;

		vec3 warmKey = pow(vec3(1.0, 0.91, 0.80), vec3(2.2));
		vec3 coolRim = pow(vec3(0.54, 0.76, 1.0), vec3(2.2));
		vec3 sheenTint = mix(warmKey, coolRim, uDarkMix);
		color += sheenTint * (directional * 0.045 + rimBand * (0.03 + 0.045 * length(uPointer))) * fgMask;

		// Seamless elliptical edge feathering in full-screen stage mode so sculpture floats edge-to-edge
		float alpha = 1.0;
		if (uIsStage > 0.5) {
			float radialEdge = length((baseUv - vec2(0.5, 0.48)) / vec2(0.92, 1.04));
			float stageAlpha = (1.0 - smoothstep(0.28, 0.49, radialEdge)) * smoothstep(0.015, 0.07, baseUv.y);
			alpha = clamp(max(stageAlpha, fgMask), 0.0, 1.0);
		}

		gl_FragColor = vec4(color, alpha);

		#include <colorspace_fragment>

		// Ultra-fine 1fps quantized analog film grain (applied in sRGB for uniform light/dark response)
		float grain = hash12(floor(gl_FragCoord.xy) + vec2(uGrainSeed * 19.37, uGrainSeed * 47.13));
		gl_FragColor.rgb = clamp(gl_FragColor.rgb + (grain - 0.5) * 0.022 * alpha, 0.0, 1.0);
	}
`;

function computeImageUvFromPlaneUv(
	planeUvX: number,
	planeUvY: number,
	viewportAspect: number,
	isStage: boolean,
	meshOverscale: number,
): { u: number; v: number } {
	const screenPx = (planeUvX - 0.5) * meshOverscale;
	const screenPy = (planeUvY - 0.5) * meshOverscale;

	if (isStage) {
		const uvScale = 1.04;
		if (viewportAspect >= 0.84) {
			const scaleX = viewportAspect / IMAGE_ASPECT;
			return {
				u: (screenPx * scaleX) / uvScale + 0.5,
				v: screenPy / uvScale + 0.5,
			};
		}
		const fitAspect = 0.84;
		const scaleX = fitAspect / IMAGE_ASPECT;
		const scaleY = fitAspect / Math.max(viewportAspect, 0.35);
		return {
			u: (screenPx * scaleX) / uvScale + 0.5,
			v: (screenPy * scaleY) / uvScale + 0.5,
		};
	}

	const uvScale = 1.06;
	if (viewportAspect > IMAGE_ASPECT) {
		const clampedAspect = Math.min(viewportAspect, 1.44);
		const ratioY = IMAGE_ASPECT / clampedAspect;
		const ratioX = viewportAspect / clampedAspect;
		return {
			u: (screenPx * ratioX) / uvScale + 0.5,
			v: (screenPy * ratioY) / uvScale + 0.5,
		};
	}
	const ratioX = viewportAspect / IMAGE_ASPECT;
	return {
		u: (screenPx * ratioX) / uvScale + 0.5,
		v: screenPy / uvScale + 0.5,
	};
}

type ClayBustShaderPlaneProps = {
	isDark: boolean;
	variant: "card" | "stage";
	rigRef: React.MutableRefObject<PointerRigState>;
	reducedMotion: boolean;
	onOpenAdaPenyu?: () => void;
	onReady?: () => void;
};

function ClayBustShaderPlane({
	isDark,
	variant,
	rigRef,
	reducedMotion,
	onOpenAdaPenyu,
	onReady,
}: ClayBustShaderPlaneProps) {
	const { gl, viewport, invalidate } = useThree();
	const meshRef = useRef<THREE.Mesh>(null);
	const [textures, setTextures] = useState<LoadedTextures | null>(null);
	const darkMixRef = useRef(isDark ? 1 : 0);
	const readyCalledRef = useRef(false);

	const isStage = variant === "stage";
	const meshOverscale = isStage ? STAGE_MESH_OVERSCALE : CARD_MESH_OVERSCALE;
	const viewportAspect = viewport.width / Math.max(viewport.height, 0.001);

	useEffect(() => {
		gl.toneMapping = THREE.NoToneMapping;
		gl.outputColorSpace = THREE.SRGBColorSpace;
		invalidate();
	}, [gl, invalidate]);

	useEffect(() => {
		let active = true;
		const loader = new THREE.TextureLoader();
		let lightTex: THREE.Texture | null = null;
		let darkTex: THREE.Texture | null = null;
		let loadedCount = 0;

		const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());
		const configure = (tex: THREE.Texture) => {
			tex.colorSpace = THREE.SRGBColorSpace;
			tex.wrapS = THREE.ClampToEdgeWrapping;
			tex.wrapT = THREE.ClampToEdgeWrapping;
			tex.minFilter = THREE.LinearMipmapLinearFilter;
			tex.magFilter = THREE.LinearFilter;
			tex.anisotropy = maxAniso;
			tex.generateMipmaps = true;
			tex.needsUpdate = true;
		};

		const maybeCommit = () => {
			loadedCount += 1;
			if (!active) return;
			if (loadedCount === 2 && lightTex && darkTex) {
				setTextures({ light: lightTex, dark: darkTex });
			}
		};

		loader.load(LIGHT_BUST_SRC, (tex) => {
			if (!active) {
				tex.dispose();
				return;
			}
			configure(tex);
			lightTex = tex;
			maybeCommit();
		});

		loader.load(DARK_BUST_SRC, (tex) => {
			if (!active) {
				tex.dispose();
				return;
			}
			configure(tex);
			darkTex = tex;
			maybeCommit();
		});

		return () => {
			active = false;
			lightTex?.dispose();
			darkTex?.dispose();
		};
	}, [gl]);

	const material = useMemo(() => {
		if (!textures) return null;
		return new THREE.ShaderMaterial({
			vertexShader: CLAY_BUST_VERTEX_SHADER,
			fragmentShader: CLAY_BUST_FRAGMENT_SHADER,
			transparent: true,
			depthWrite: false,
			uniforms: {
				uLightMap: { value: textures.light },
				uDarkMap: { value: textures.dark },
				uDarkMix: { value: darkMixRef.current },
				uPointer: { value: new THREE.Vector2(0, 0) },
				uParallax: { value: isStage ? 0.028 : 0.022 },
				uGrainSeed: { value: 0 },
				uViewportAspect: { value: viewportAspect },
				uImageAspect: { value: IMAGE_ASPECT },
				uMeshOverscale: { value: meshOverscale },
				uIsStage: { value: isStage ? 1 : 0 },
			},
		});
	}, [textures]);

	useEffect(() => {
		return () => {
			material?.dispose();
		};
	}, [material]);

	// Keep static & demand-mode uniforms synchronized immediately on prop or viewport changes
	useEffect(() => {
		if (!material) return;
		material.uniforms.uParallax.value = isStage ? 0.028 : 0.022;
		material.uniforms.uViewportAspect.value = viewportAspect;
		material.uniforms.uMeshOverscale.value = meshOverscale;
		material.uniforms.uIsStage.value = isStage ? 1 : 0;

		if (reducedMotion) {
			darkMixRef.current = isDark ? 1 : 0;
			material.uniforms.uDarkMix.value = darkMixRef.current;
			material.uniforms.uPointer.value.set(0, 0);
			material.uniforms.uGrainSeed.value = 0;
			if (meshRef.current) {
				meshRef.current.rotation.set(0, 0, 0);
				meshRef.current.scale.setScalar(1);
			}
		}

		invalidate();

		if (!readyCalledRef.current) {
			readyCalledRef.current = true;
			const rafId = window.requestAnimationFrame(() => {
				onReady?.();
			});
			return () => window.cancelAnimationFrame(rafId);
		}
		return undefined;
	}, [
		material,
		isDark,
		isStage,
		viewportAspect,
		meshOverscale,
		reducedMotion,
		invalidate,
		onReady,
	]);

	useFrame((state, rawDelta) => {
		if (!material) return;

		const dt = Math.min(rawDelta, 0.05);
		const targetDark = isDark ? 1 : 0;

		// Smooth ~0.45s real-time GPU Light <-> Night relighting
		if (reducedMotion) {
			darkMixRef.current = targetDark;
			material.uniforms.uDarkMix.value = darkMixRef.current;
			material.uniforms.uPointer.value.set(0, 0);
			material.uniforms.uGrainSeed.value = 0;
			if (meshRef.current) {
				meshRef.current.rotation.set(0, 0, 0);
				meshRef.current.scale.setScalar(1);
			}
			return;
		}

		const darkDamp = 1 - Math.exp(-8.5 * dt);
		darkMixRef.current += (targetDark - darkMixRef.current) * darkDamp;
		if (Math.abs(targetDark - darkMixRef.current) < 0.0005) {
			darkMixRef.current = targetDark;
		}
		material.uniforms.uDarkMix.value = darkMixRef.current;

		const rig = rigRef.current;
		const pointerDamp = 1 - Math.exp(-9.5 * dt);
		rig.smoothX += (rig.targetX - rig.smoothX) * pointerDamp;
		rig.smoothY += (rig.targetY - rig.smoothY) * pointerDamp;

		// Spring-damped drag rotation back to rest on release
		if (rig.isDragging) {
			const dragDamp = 1 - Math.exp(-16 * dt);
			rig.springYaw += (rig.dragYaw - rig.springYaw) * dragDamp;
			rig.springPitch += (rig.dragPitch - rig.springPitch) * dragDamp;
			rig.springYawVel = 0;
			rig.springPitchVel = 0;
		} else {
			rig.springYawVel += (-140 * rig.springYaw - 16 * rig.springYawVel) * dt;
			rig.springPitchVel +=
				(-140 * rig.springPitch - 16 * rig.springPitchVel) * dt;
			rig.springYaw += rig.springYawVel * dt;
			rig.springPitch += rig.springPitchVel * dt;
		}

		// Playful click bounce (1.0 -> 1.025 -> 1.0) and subtle friendly nod
		rig.bounceVel += (-210 * rig.bounceOffset - 15 * rig.bounceVel) * dt;
		rig.bounceOffset += rig.bounceVel * dt;

		rig.nodVel += (-180 * rig.nodAngle - 14 * rig.nodVel) * dt;
		rig.nodAngle += rig.nodVel * dt;

		// Combine cursor tracking with gentle drag parallax boost
		const dragNormX = clamp(rig.springYaw / MAX_DRAG_YAW, -1, 1);
		const dragNormY = clamp(-rig.springPitch / MAX_DRAG_PITCH, -1, 1);
		const effectiveX = clamp(rig.smoothX + dragNormX * 0.55, -1.25, 1.25);
		const effectiveY = clamp(rig.smoothY + dragNormY * 0.45, -1.25, 1.25);
		material.uniforms.uPointer.value.set(effectiveX, effectiveY);

		// 1fps quantized film grain seed matching about.senbuzy.com
		material.uniforms.uGrainSeed.value = Math.floor(
			state.clock.getElapsedTime(),
		);

		if (meshRef.current) {
			meshRef.current.rotation.y =
				clamp(rig.smoothX * MAX_HOVER_YAW, -MAX_HOVER_YAW, MAX_HOVER_YAW) +
				rig.springYaw;
			meshRef.current.rotation.x =
				clamp(
					-rig.smoothY * MAX_HOVER_PITCH,
					-MAX_HOVER_PITCH,
					MAX_HOVER_PITCH,
				) +
				rig.springPitch +
				rig.nodAngle;
			const scale = clamp(1 + rig.bounceOffset, 0.98, 1.032);
			meshRef.current.scale.setScalar(scale);
		}
	});

	if (!material) return null;

	const planeWidth = viewport.width * meshOverscale;
	const planeHeight = viewport.height * meshOverscale;

	const handleMeshPointerUp = (event: ThreeEvent<PointerEvent>) => {
		if (event.button !== 0 || rigRef.current.dragMoved >= 6) return;
		if (!onOpenAdaPenyu || !event.uv) return;

		const imgUv = computeImageUvFromPlaneUv(
			event.uv.x,
			event.uv.y,
			viewportAspect,
			isStage,
			meshOverscale,
		);
		const dist = Math.hypot(
			imgUv.u - TURTLE_STICKER_UV.u,
			imgUv.v - TURTLE_STICKER_UV.v,
		);
		if (dist <= TURTLE_STICKER_UV.radius) {
			event.stopPropagation();
			onOpenAdaPenyu();
		}
	};

	return (
		<mesh
			ref={meshRef}
			onPointerUp={onOpenAdaPenyu ? handleMeshPointerUp : undefined}
			material={material}
		>
			<planeGeometry args={[planeWidth, planeHeight, 1, 1]} />
		</mesh>
	);
}

type CustomGlbBustProps = {
	isDark: boolean;
	variant: "card" | "stage";
	rigRef: React.MutableRefObject<PointerRigState>;
	reducedMotion: boolean;
	onReady?: () => void;
};

/**
 * Full 360°-rotatable PBR clay 3D bust (`public/models/gung.glb`).
 * Normalizes scale via `Box3`, drives expressive cursor head-tracking,
 * unlimited 360° drag-to-spin with spring return, pointer-following studio
 * rim lighting, and scroll-scrubbed camera travel in Stage mode.
 */
function CustomGlbBust({
	isDark,
	variant,
	rigRef,
	reducedMotion,
	onReady,
}: CustomGlbBustProps) {
	const gltf = useGLTF("/models/gung.glb");
	const { gl, camera, invalidate } = useThree();
	const groupRef = useRef<THREE.Group>(null);
	const keyLightRef = useRef<THREE.DirectionalLight>(null);
	const rimLightRef = useRef<THREE.DirectionalLight>(null);
	const convSmoothRef = useRef(0);
	const scrollSmoothRef = useRef(0);
	const smileSmoothRef = useRef(0);
	const eyeLeadRef = useRef({ x: 0, y: 0 });
	const blinkStateRef = useRef({
		nextBlinkAt: 2.2,
		blinkStartAt: -1,
		doubleBlinkQueued: false,
	});
	const saccadeStateRef = useRef({
		nextAt: 1.4,
		offsetX: 0,
		offsetY: 0,
		smoothX: 0,
		smoothY: 0,
	});
	const tempEulerRef = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
	const offsetQuatRef = useRef(new THREE.Quaternion());
	const targetQuatRef = useRef(new THREE.Quaternion());
	const readyCalledRef = useRef(false);

	useEffect(() => {
		gl.toneMapping = THREE.ACESFilmicToneMapping;
		gl.toneMappingExposure = isDark ? 1.16 : 1.12;
		invalidate();
		if (readyCalledRef.current) return undefined;
		const rafId = window.requestAnimationFrame(() => {
			if (!readyCalledRef.current) {
				readyCalledRef.current = true;
				onReady?.();
			}
		});
		return () => window.cancelAnimationFrame(rafId);
	}, [gl, invalidate, isDark, onReady]);

	const { sceneClone, rigDiscovery, baseY } = useMemo(() => {
		const clone = gltf.scene.clone(true);
		clone.updateMatrixWorld(true);

		const foundEyes: { object: THREE.Object3D; worldX: number }[] = [];
		const morphMeshes: MorphTargetMesh[] = [];
		const worldPos = new THREE.Vector3();

		let headObj: THREE.Object3D | null = null;
		let neckObj: THREE.Object3D | null = null;
		let spineObj: THREE.Object3D | null = null;
		let hasSkinnedMesh = false;

		clone.traverse((child) => {
			if (child instanceof THREE.SkinnedMesh) {
				hasSkinnedMesh = true;
			}
			const lower = child.name.toLowerCase();

			// Discover standard Avaturn T2 / Mixamo / ReadyPlayerMe / Rodin bones
			if (
				!headObj &&
				/(^|[:_])head$/i.test(child.name) &&
				!lower.includes("end") &&
				!lower.includes("top")
			) {
				headObj = child;
			}
			if (!neckObj && /(^|[:_])neck(\d)?$/i.test(child.name)) {
				neckObj = child;
			}
			if (!spineObj && /(^|[:_])(spine2|upperchest|chest)$/i.test(child.name)) {
				spineObj = child;
			}
			if (
				/eye/i.test(child.name) &&
				!/eyebrow|eyelash|eyelid|glass|socket|brow|lash|lid/i.test(
					child.name,
				) &&
				(child instanceof THREE.Bone ||
					/^(lefteye|righteye|eyeleft|eyeright|eye_l|eye_r)/i.test(
						child.name.replace(/^mixamorig:?/i, ""),
					))
			) {
				child.getWorldPosition(worldPos);
				foundEyes.push({ object: child, worldX: worldPos.x });
			}

			if (child instanceof THREE.Mesh) {
				if (child.morphTargetDictionary && child.morphTargetInfluences) {
					morphMeshes.push({
						mesh: child,
						dict: child.morphTargetDictionary,
						influences: child.morphTargetInfluences,
					});
				}
			}
		});

		const isRiggedHumanoid = Boolean(
			hasSkinnedMesh || headObj || morphMeshes.length > 0,
		);

		// Material pass: preserve clay feel on static busts, and automatically
		// stylize realistic Avaturn T2 / In3D rigged avatars into tactile clay
		// while keeping eyeballs glossy porcelain for crisp studio catchlights.
		clone.traverse((child) => {
			if (!(child instanceof THREE.Mesh)) return;
			const mats = Array.isArray(child.material)
				? child.material
				: [child.material];
			const meshName = child.name.toLowerCase();

			for (const mat of mats) {
				if (!(mat instanceof THREE.MeshStandardMaterial)) continue;
				if (!isRiggedHumanoid) {
					mat.envMapIntensity = 0.85;
					continue;
				}
				const matName = (mat.name || "").toLowerCase();
				const isEyeball =
					(/eye|cornea|sclera|iris/i.test(meshName) ||
						/eye|cornea|sclera|iris/i.test(matName)) &&
					!/eyebrow|eyelash|eyelid|brow|lash|glass/i.test(
						`${meshName} ${matName}`,
					);
				const isGlasses = /glass|lens|frame|spec/i.test(
					`${meshName} ${matName}`,
				);

				if (isEyeball) {
					// Glossy resin/porcelain eyeballs like stop-motion clay figures
					mat.roughness = 0.07;
					mat.metalness = 0.0;
					mat.envMapIntensity = 1.5;
				} else if (isGlasses) {
					mat.roughness = mat.transparent
						? 0.06
						: Math.min(mat.roughness, 0.22);
					mat.envMapIntensity = mat.transparent ? 1.55 : 1.25;
					if (mat.transparent) {
						mat.depthWrite = false;
					}
				} else {
					// Tactile sculpted matte clay skin, eyelids, hair & tee
					mat.roughness = 0.86;
					mat.metalness = 0.0;
					mat.envMapIntensity = 0.72;
					if (mat.normalScale) {
						const nScale = hasSkinnedMesh ? 0.28 : 0.4;
						mat.normalScale.set(nScale, nScale);
					}
				}
				mat.needsUpdate = true;
			}
		});

		const box = new THREE.Box3().setFromObject(clone);
		const size = new THREE.Vector3();
		const center = new THREE.Vector3();
		box.getSize(size);
		box.getCenter(center);

		// Auto-crop full-body Avaturn T2 / In3D avatars tightly to a chest-up bust
		if (isRiggedHumanoid && headObj && size.y > 0.95) {
			const headWorld = new THREE.Vector3();
			(headObj as THREE.Object3D).getWorldPosition(headWorld);
			const bustSpan = Math.max(size.y * 0.34, 0.52);
			const targetHeight = variant === "stage" ? 1.68 : 1.78;
			const uniformScale = targetHeight / bustSpan;
			const focusY = headWorld.y - bustSpan * 0.06;
			clone.scale.setScalar(uniformScale);
			clone.position.set(
				-headWorld.x * uniformScale,
				-focusY * uniformScale,
				-headWorld.z * uniformScale,
			);
		} else {
			const maxDim = Math.max(size.x, size.y, size.z) || 1;
			const targetHeight = variant === "stage" ? 1.72 : 1.82;
			const uniformScale = targetHeight / maxDim;
			const yOffset = variant === "stage" ? -0.02 : 0.0;
			clone.scale.setScalar(uniformScale);
			clone.position.set(
				-center.x * uniformScale,
				-center.y * uniformScale + yOffset,
				-center.z * uniformScale,
			);
		}
		clone.updateMatrixWorld(true);

		const discoveredEyes: DiscoveredEye[] = foundEyes.map(
			({ object, worldX }) => ({
				object,
				side: worldX < 0 ? -1 : 1,
				baseQuat: object.quaternion.clone(),
			}),
		);

		const discovery: RigDiscovery = {
			isRiggedHumanoid,
			head: headObj
				? {
						object: headObj,
						baseQuat: (headObj as THREE.Object3D).quaternion.clone(),
				  }
				: null,
			neck: neckObj
				? {
						object: neckObj,
						baseQuat: (neckObj as THREE.Object3D).quaternion.clone(),
				  }
				: null,
			spine: spineObj
				? {
						object: spineObj,
						baseQuat: (spineObj as THREE.Object3D).quaternion.clone(),
				  }
				: null,
			eyes: discoveredEyes,
			morphMeshes,
		};

		const finalBox = new THREE.Box3().setFromObject(clone);
		return {
			sceneClone: clone,
			rigDiscovery: discovery,
			baseY: isRiggedHumanoid && headObj ? -0.92 : finalBox.min.y,
		};
	}, [gltf.scene, variant]);

	useFrame((state, rawDelta) => {
		if (reducedMotion) return;
		const dt = Math.min(rawDelta, 0.05);
		const rig = rigRef.current;
		const elapsed = state.clock.getElapsedTime();

		const cursorBlend = 1 - Math.exp(-8.5 * dt);
		rig.smoothX += (rig.targetX - rig.smoothX) * cursorBlend;
		rig.smoothY += (rig.targetY - rig.smoothY) * cursorBlend;

		const nowSec = performance.now() * 0.001;
		if (rig.isDragging) {
			const dragBlend = 1 - Math.exp(-18 * dt);
			rig.springYaw += (rig.dragYaw - rig.springYaw) * dragBlend;
			rig.springPitch += (rig.dragPitch - rig.springPitch) * dragBlend;
			rig.springYawVel = 0;
			rig.springPitchVel = 0;
		} else if (nowSec < rig.dragHoldUntil) {
			// Hold spun profile briefly so user can inspect the side/back before smooth return
			const settleBlend = 1 - Math.exp(-9 * dt);
			rig.springYaw += (rig.dragYaw - rig.springYaw) * settleBlend;
			rig.springPitch += (rig.dragPitch - rig.springPitch) * settleBlend;
		} else {
			// Spring back to nearest full-turn front angle (never unwinds 360° backwards)
			const twoPi = Math.PI * 2;
			const targetFrontYaw = Math.round(rig.springYaw / twoPi) * twoPi;
			const yawError = rig.springYaw - targetFrontYaw;
			rig.springYawVel += (-95 * yawError - 14 * rig.springYawVel) * dt;
			rig.springPitchVel +=
				(-110 * rig.springPitch - 15 * rig.springPitchVel) * dt;
			rig.springYaw += rig.springYawVel * dt;
			rig.springPitch += rig.springPitchVel * dt;
		}

		rig.bounceVel += (-210 * rig.bounceOffset - 15 * rig.bounceVel) * dt;
		rig.bounceOffset += rig.bounceVel * dt;

		rig.nodVel += (-180 * rig.nodAngle - 14 * rig.nodVel) * dt;
		rig.nodAngle += rig.nodVel * dt;

		// Scroll-scrubbed Senbuzy camera turn & gentle dolly in full-screen Stage mode
		let scrollTurn = 0;
		let scrollTilt = 0;
		if (variant === "stage" && typeof window !== "undefined") {
			const vh = Math.max(window.innerHeight, 600);
			const rawProgress = clamp(window.scrollY / (vh * 0.85), 0, 1);
			scrollSmoothRef.current +=
				(rawProgress - scrollSmoothRef.current) * (1 - Math.exp(-9 * dt));
			const p = scrollSmoothRef.current;
			scrollTurn = p * 0.44;
			scrollTilt = -p * 0.1;
			camera.position.z = GLB_CAMERA_Z - p * 0.55;
			camera.position.y = p * 0.08;
		} else {
			camera.position.z = GLB_CAMERA_Z;
			camera.position.y = 0;
		}

		// Subtle orbital camera parallax around focus center
		const camParallaxX = rig.smoothX * (variant === "stage" ? 0.22 : 0.16);
		const camParallaxY = rig.smoothY * (variant === "stage" ? 0.12 : 0.09);
		camera.position.x +=
			(camParallaxX - camera.position.x) * (1 - Math.exp(-7 * dt));
		camera.position.y +=
			(camParallaxY +
				(variant === "stage" ? scrollSmoothRef.current * 0.08 : 0) -
				camera.position.y) *
			(1 - Math.exp(-7 * dt));
		camera.lookAt(0, variant === "stage" ? 0.04 : 0.01, 0);

		const idleSway = rig.isDragging ? 0 : Math.sin(elapsed * 0.72) * 0.13;
		const idlePitch = rig.isDragging ? 0 : Math.cos(elapsed * 0.55) * 0.035;
		const cursorYaw = clamp(rig.smoothX * 0.48, -0.5, 0.5);
		const cursorPitch = clamp(-rig.smoothY * 0.26, -0.28, 0.28);

		if (groupRef.current) {
			groupRef.current.position.y = Math.sin(elapsed * 1.45) * 0.016;
			if (rigDiscovery.head) {
				// Rigged humanoid: root handles 360° drag spin + subtle torso twist;
				// Spine2 / Neck / Head bones carry natural anatomical cursor tracking.
				groupRef.current.rotation.y =
					rig.springYaw + cursorYaw * 0.18 + idleSway * 0.25 + scrollTurn;
				groupRef.current.rotation.x =
					rig.springPitch + cursorPitch * 0.1 + scrollTilt;
			} else {
				// Static clay bust: root carries full sculptural head-tracking
				groupRef.current.rotation.y =
					rig.springYaw + cursorYaw + idleSway + scrollTurn;
				groupRef.current.rotation.x =
					rig.springPitch + cursorPitch + idlePitch + rig.nodAngle + scrollTilt;
			}
			groupRef.current.scale.setScalar(
				clamp(1 + rig.bounceOffset, 0.98, 1.045),
			);
		}

		// 3-stage skeletal Spine2 -> Neck -> Head articulation (Avaturn T2 / Rodin)
		const boneBlend = 1 - Math.exp(-11 * dt);
		if (rigDiscovery.spine) {
			const breathe = Math.sin(elapsed * 1.6) * 0.014;
			tempEulerRef.current.set(
				cursorPitch * 0.14 + breathe,
				cursorYaw * 0.16,
				0,
				"YXZ",
			);
			offsetQuatRef.current.setFromEuler(tempEulerRef.current);
			targetQuatRef.current
				.copy(rigDiscovery.spine.baseQuat)
				.multiply(offsetQuatRef.current);
			rigDiscovery.spine.object.quaternion.slerp(
				targetQuatRef.current,
				boneBlend,
			);
		}
		if (rigDiscovery.neck) {
			tempEulerRef.current.set(
				cursorPitch * 0.34 + idlePitch * 0.3,
				cursorYaw * 0.32 + idleSway * 0.25,
				0,
				"YXZ",
			);
			offsetQuatRef.current.setFromEuler(tempEulerRef.current);
			targetQuatRef.current
				.copy(rigDiscovery.neck.baseQuat)
				.multiply(offsetQuatRef.current);
			rigDiscovery.neck.object.quaternion.slerp(
				targetQuatRef.current,
				boneBlend,
			);
		}
		if (rigDiscovery.head) {
			tempEulerRef.current.set(
				cursorPitch * 0.52 + idlePitch * 0.7 + rig.nodAngle,
				cursorYaw * 0.5 + idleSway * 0.45,
				-cursorYaw * 0.08,
				"YXZ",
			);
			offsetQuatRef.current.setFromEuler(tempEulerRef.current);
			targetQuatRef.current
				.copy(rigDiscovery.head.baseQuat)
				.multiply(offsetQuatRef.current);
			rigDiscovery.head.object.quaternion.slerp(
				targetQuatRef.current,
				boneBlend,
			);
		}

		// Subtle pointer-following studio lights so clay normal-map highlights glide live
		if (keyLightRef.current) {
			keyLightRef.current.position.x = -2.4 + rig.smoothX * 1.6;
			keyLightRef.current.position.y = 2.8 + rig.smoothY * 0.9;
		}
		if (rimLightRef.current) {
			rimLightRef.current.position.x = 2.4 - rig.smoothX * 1.2;
		}

		// Micro-saccades keep rigged eyes feeling genuinely alive even when cursor is still
		const saccade = saccadeStateRef.current;
		if (elapsed >= saccade.nextAt) {
			saccade.offsetX = (Math.random() - 0.5) * 0.045;
			saccade.offsetY = (Math.random() - 0.5) * 0.028;
			saccade.nextAt = elapsed + 1.1 + Math.random() * 2.1;
		}
		const saccadeBlend = 1 - Math.exp(-20 * dt);
		saccade.smoothX += (saccade.offsetX - saccade.smoothX) * saccadeBlend;
		saccade.smoothY += (saccade.offsetY - saccade.smoothY) * saccadeBlend;

		// Vestibulo-ocular lead: eyes flick toward cursor slightly ahead of the clay head
		const eyeLeadBlend = 1 - Math.exp(-19 * dt);
		eyeLeadRef.current.x += (rig.targetX - eyeLeadRef.current.x) * eyeLeadBlend;
		eyeLeadRef.current.y += (rig.targetY - eyeLeadRef.current.y) * eyeLeadBlend;

		const bridgeDist = Math.hypot(rig.smoothX, rig.smoothY - 0.12);
		const isCrossEye = rig.isOverCard && !rig.isDragging && bridgeDist < 0.25;
		const targetConv = isCrossEye
			? smoothstep(0.25, 0.04, bridgeDist) * 0.36
			: 0;
		convSmoothRef.current +=
			(targetConv - convSmoothRef.current) * (1 - Math.exp(-12 * dt));

		const gazeX = rig.smoothX * 0.45 + eyeLeadRef.current.x * 0.55;
		const gazeY = rig.smoothY * 0.45 + eyeLeadRef.current.y * 0.55;
		const yawBase = clamp(gazeX * 0.42 + saccade.smoothX, -0.34, 0.34);
		const pitch = clamp(-gazeY * 0.24 + saccade.smoothY, -0.2, 0.2);
		const eyeBlend = 1 - Math.exp(-20 * dt);

		for (const eye of rigDiscovery.eyes) {
			const yaw = yawBase - eye.side * convSmoothRef.current;
			tempEulerRef.current.set(pitch, yaw, 0, "YXZ");
			offsetQuatRef.current.setFromEuler(tempEulerRef.current);
			targetQuatRef.current.copy(eye.baseQuat).multiply(offsetQuatRef.current);
			eye.object.quaternion.slerp(targetQuatRef.current, eyeBlend);
		}

		// ARKit Blendshape facial animation (blinking, gaze-coupled eyelids & hover smile)
		if (rigDiscovery.morphMeshes.length > 0) {
			const blink = blinkStateRef.current;
			let blinkWeight = 0;
			if (blink.blinkStartAt < 0 && elapsed >= blink.nextBlinkAt) {
				blink.blinkStartAt = elapsed;
				blink.doubleBlinkQueued = Math.random() < 0.22;
			}
			if (blink.blinkStartAt >= 0) {
				const t = elapsed - blink.blinkStartAt;
				const closeDur = 0.075;
				const openDur = 0.125;
				if (t < closeDur) {
					blinkWeight = t / closeDur;
				} else if (t < closeDur + openDur) {
					blinkWeight = 1 - (t - closeDur) / openDur;
				} else {
					blink.blinkStartAt = -1;
					blink.nextBlinkAt = blink.doubleBlinkQueued
						? elapsed + 0.14
						: elapsed + 2.4 + Math.random() * 2.8;
					blink.doubleBlinkQueued = false;
				}
			}

			setArkBlendshape(rigDiscovery.morphMeshes, "eyeBlinkLeft", blinkWeight);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeBlinkRight", blinkWeight);

			// Subtle eyelid follow & gaze morph targets (attenuated cleanly during blinks)
			const lidOpenFactor = 1 - blinkWeight;
			const lookUp = clamp(gazeY * 0.6, 0, 0.65) * lidOpenFactor;
			const lookDown = clamp(-gazeY * 0.6, 0, 0.65) * lidOpenFactor;
			const lookRight = clamp(gazeX * 0.5, 0, 0.6);
			const lookLeft = clamp(-gazeX * 0.5, 0, 0.6);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookUpLeft", lookUp);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookUpRight", lookUp);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookDownLeft", lookDown);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookDownRight", lookDown);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookInLeft", lookRight);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookOutLeft", lookLeft);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookOutRight", lookRight);
			setArkBlendshape(rigDiscovery.morphMeshes, "eyeLookInRight", lookLeft);
			setArkBlendshape(rigDiscovery.morphMeshes, "browInnerUp", lookUp * 0.5);

			// Warm subtle smile & squint when cursor hovers the avatar
			const targetSmile = rig.isOverCard ? 0.42 : 0.08;
			smileSmoothRef.current +=
				(targetSmile - smileSmoothRef.current) * (1 - Math.exp(-6 * dt));
			setArkBlendshape(
				rigDiscovery.morphMeshes,
				"mouthSmileLeft",
				smileSmoothRef.current,
			);
			setArkBlendshape(
				rigDiscovery.morphMeshes,
				"mouthSmileRight",
				smileSmoothRef.current,
			);
			setArkBlendshape(
				rigDiscovery.morphMeshes,
				"cheekSquintLeft",
				smileSmoothRef.current * 0.45,
			);
			setArkBlendshape(
				rigDiscovery.morphMeshes,
				"cheekSquintRight",
				smileSmoothRef.current * 0.45,
			);
		}
	});

	return (
		<>
			<Environment
				key={isDark ? "glb-night" : "glb-day"}
				resolution={64}
				frames={1}
			>
				<Lightformer
					form="rect"
					intensity={isDark ? 1.9 : 2.3}
					color="#FFE0CC"
					position={[-3.2, 2.8, 3.0]}
					scale={[4.5, 4.5, 1]}
					target={[0, 0, 0]}
				/>
				<Lightformer
					form="rect"
					intensity={isDark ? 3.2 : 1.9}
					color="#8EC5FF"
					position={[3.4, 2.0, -2.4]}
					scale={[3.6, 5.2, 1]}
					target={[0, 0, 0]}
				/>
				<Lightformer
					form="ring"
					intensity={isDark ? 1.4 : 0.9}
					color="#D8E8FF"
					position={[0, 3.4, -2.2]}
					scale={3.0}
					target={[0, 0, 0]}
				/>
			</Environment>
			<hemisphereLight
				args={[
					isDark ? "#A9C7F5" : "#FFF8F0",
					isDark ? "#1B221E" : "#C9C5BB",
					isDark ? 0.58 : 0.95,
				]}
			/>
			<directionalLight
				ref={keyLightRef}
				position={[-2.4, 2.8, 3.4]}
				intensity={isDark ? 1.85 : 2.1}
				color="#FFE0CC"
			/>
			<directionalLight
				ref={rimLightRef}
				position={[2.4, 2.1, -2.6]}
				intensity={isDark ? 3.1 : 1.55}
				color="#8EC5FF"
			/>
			{isDark && (
				<directionalLight
					position={[-2.6, 1.6, -2.2]}
					intensity={1.65}
					color="#FFD4B8"
				/>
			)}
			<ContactShadows
				key={isDark ? "glb-shadow-night" : "glb-shadow-day"}
				position={[0, baseY - 0.02, 0]}
				opacity={isDark ? 0.48 : 0.24}
				scale={3.2}
				blur={2.2}
				far={1.8}
				resolution={256}
				frames={1}
				color={isDark ? "#030504" : "#3A3D36"}
			/>
			<group ref={groupRef}>
				<primitive object={sceneClone} />
			</group>
		</>
	);
}

type GlbBoundaryProps = {
	fallback: ReactNode;
	children: ReactNode;
};

type GlbBoundaryState = {
	failed: boolean;
};

class GlbLoadBoundary extends Component<GlbBoundaryProps, GlbBoundaryState> {
	constructor(props: GlbBoundaryProps) {
		super(props);
		this.state = { failed: false };
	}

	static getDerivedStateFromError(): GlbBoundaryState {
		return { failed: true };
	}

	render() {
		if (this.state.failed) {
			return this.props.fallback;
		}
		return this.props.children;
	}
}

export default function Gung3DBustCanvas({
	isDark,
	hasCustomModel = false,
	onOpenAdaPenyu,
	variant = "card",
	inView,
	paused = false,
	reducedMotion,
	onReady,
	onContextLost,
}: Gung3DBustCanvasProps) {
	const stageRef = useRef<HTMLDivElement>(null);
	const stageRectRef = useRef<{
		left: number;
		top: number;
		right: number;
		bottom: number;
		width: number;
		height: number;
	} | null>(null);
	const [isDraggingUi, setIsDraggingUi] = useState(false);
	const [isPageVisible, setIsPageVisible] = useState(true);
	const [isNarrowViewport, setIsNarrowViewport] = useState(() =>
		typeof window !== "undefined" && "matchMedia" in window
			? window.matchMedia("(max-width: 767px)").matches
			: false,
	);

	const rigRef = useRef<PointerRigState>({
		targetX: 0,
		targetY: 0,
		smoothX: 0,
		smoothY: 0,
		isOverCard: false,
		isDragging: false,
		dragMoved: 0,
		dragYaw: 0,
		dragPitch: 0,
		dragHoldUntil: 0,
		springYaw: 0,
		springPitch: 0,
		springYawVel: 0,
		springPitchVel: 0,
		nodAngle: 0,
		nodVel: 0,
		bounceOffset: 0,
		bounceVel: 0,
	});

	const dragAnchorRef = useRef<{
		active: boolean;
		startX: number;
		startY: number;
		startYaw: number;
		startPitch: number;
		moved: number;
	}>({
		active: false,
		startX: 0,
		startY: 0,
		startYaw: 0,
		startPitch: 0,
		moved: 0,
	});

	useEffect(() => {
		if (hasCustomModel) {
			useGLTF.preload("/models/gung.glb");
		}
	}, [hasCustomModel]);

	useEffect(() => {
		if (typeof document === "undefined") return;
		const handleVisibilityChange = () => {
			setIsPageVisible(!document.hidden);
		};
		handleVisibilityChange();
		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibilityChange);
		};
	}, []);

	useEffect(() => {
		if (typeof window === "undefined" || !("matchMedia" in window)) return;
		const mq = window.matchMedia("(max-width: 767px)");
		setIsNarrowViewport(mq.matches);
		const handleChange = (event: MediaQueryListEvent) => {
			setIsNarrowViewport(event.matches);
		};
		mq.addEventListener("change", handleChange);
		return () => mq.removeEventListener("change", handleChange);
	}, []);

	const isActive = inView && isPageVisible && !paused;

	useEffect(() => {
		if (!isActive) {
			if (dragAnchorRef.current.active) {
				dragAnchorRef.current.active = false;
				rigRef.current.isDragging = false;
				rigRef.current.dragYaw = 0;
				rigRef.current.dragPitch = 0;
				rigRef.current.dragHoldUntil = 0;
				setIsDraggingUi(false);
			}
			return;
		}

		const updateStageRect = () => {
			const el = stageRef.current;
			if (!el) return;
			const rect = el.getBoundingClientRect();
			stageRectRef.current = {
				left: rect.left,
				top: rect.top,
				right: rect.right,
				bottom: rect.bottom,
				width: rect.width,
				height: rect.height,
			};
		};

		let rectRafId = 0;
		const scheduleRectUpdate = () => {
			if (rectRafId !== 0) return;
			rectRafId = window.requestAnimationFrame(() => {
				rectRafId = 0;
				updateStageRect();
			});
		};

		updateStageRect();

		let resizeObserver: ResizeObserver | null = null;
		const stageEl = stageRef.current;
		if (stageEl && typeof ResizeObserver !== "undefined") {
			resizeObserver = new ResizeObserver(updateStageRect);
			resizeObserver.observe(stageEl);
		}

		const handlePointerMove = (event: PointerEvent) => {
			const rect = stageRectRef.current;
			if (!rect || rect.width === 0 || rect.height === 0) return;

			const cx = rect.left + rect.width * 0.5;
			const cy = rect.top + rect.height * 0.5;
			const halfW = rect.width * 0.5;
			const halfH = rect.height * 0.5;

			const inside =
				event.clientX >= rect.left &&
				event.clientX <= rect.right &&
				event.clientY >= rect.top &&
				event.clientY <= rect.bottom;

			// Track smoothly even slightly beyond the card edges across the layout
			const reach = variant === "stage" ? 1.1 : 1.45;
			const nx = clamp((event.clientX - cx) / (halfW * reach), -1, 1);
			const ny = clamp(-((event.clientY - cy) / (halfH * reach)), -1, 1);

			rigRef.current.targetX = nx;
			rigRef.current.targetY = ny;
			rigRef.current.isOverCard = inside;

			if (dragAnchorRef.current.active) {
				const dx = event.clientX - dragAnchorRef.current.startX;
				const dy = event.clientY - dragAnchorRef.current.startY;
				const dist = Math.hypot(dx, dy);
				dragAnchorRef.current.moved = dist;
				rigRef.current.dragMoved = dist;

				if (hasCustomModel) {
					// Unlimited 360° turntable spin on the real 3D GLB mesh
					const spinScale = Math.PI / Math.max(rect.width * 0.42, 130);
					rigRef.current.dragYaw =
						dragAnchorRef.current.startYaw + dx * spinScale;
					rigRef.current.dragPitch = clamp(
						dragAnchorRef.current.startPitch +
							(dy / Math.max(rect.height * 0.55, 120)) * GLB_MAX_DRAG_PITCH,
						-GLB_MAX_DRAG_PITCH,
						GLB_MAX_DRAG_PITCH,
					);
				} else {
					rigRef.current.dragYaw = clamp(
						(dx / Math.max(rect.width * 0.55, 120)) * MAX_DRAG_YAW,
						-MAX_DRAG_YAW,
						MAX_DRAG_YAW,
					);
					rigRef.current.dragPitch = clamp(
						(dy / Math.max(rect.height * 0.65, 120)) * MAX_DRAG_PITCH,
						-MAX_DRAG_PITCH,
						MAX_DRAG_PITCH,
					);
				}
			}
		};

		const handlePointerUp = () => {
			if (!dragAnchorRef.current.active) return;
			const wasClick = dragAnchorRef.current.moved < 6;
			dragAnchorRef.current.active = false;
			rigRef.current.isDragging = false;

			if (hasCustomModel) {
				const spunFar = Math.abs(rigRef.current.dragYaw) > 0.6;
				rigRef.current.dragHoldUntil =
					!wasClick && spunFar
						? performance.now() * 0.001 + GLB_HOLD_DURATION
						: 0;
				if (wasClick || !spunFar) {
					rigRef.current.dragYaw = 0;
					rigRef.current.dragPitch = 0;
				}
			} else {
				rigRef.current.dragYaw = 0;
				rigRef.current.dragPitch = 0;
			}
			setIsDraggingUi(false);

			if (wasClick && !reducedMotion) {
				// Playful 1.0 -> 1.04 -> 1.0 scale bounce + gentle friendly nod
				rigRef.current.bounceVel += 0.72;
				rigRef.current.nodVel += 0.62;
			}
		};

		const handlePointerCancel = () => {
			if (!dragAnchorRef.current.active) return;
			dragAnchorRef.current.active = false;
			rigRef.current.isDragging = false;
			rigRef.current.dragYaw = 0;
			rigRef.current.dragPitch = 0;
			rigRef.current.dragHoldUntil = 0;
			setIsDraggingUi(false);
		};

		const handleWindowBlur = () => {
			rigRef.current.targetX = 0;
			rigRef.current.targetY = 0;
			rigRef.current.isOverCard = false;
			handlePointerCancel();
		};

		window.addEventListener("resize", scheduleRectUpdate, { passive: true });
		window.addEventListener("scroll", scheduleRectUpdate, { passive: true });
		window.addEventListener("pointermove", handlePointerMove, {
			passive: true,
		});
		window.addEventListener("pointerup", handlePointerUp);
		window.addEventListener("pointercancel", handlePointerCancel);
		window.addEventListener("blur", handleWindowBlur);

		return () => {
			resizeObserver?.disconnect();
			if (rectRafId !== 0) {
				window.cancelAnimationFrame(rectRafId);
			}
			window.removeEventListener("resize", scheduleRectUpdate);
			window.removeEventListener("scroll", scheduleRectUpdate);
			window.removeEventListener("pointermove", handlePointerMove);
			window.removeEventListener("pointerup", handlePointerUp);
			window.removeEventListener("pointercancel", handlePointerCancel);
			window.removeEventListener("blur", handleWindowBlur);
		};
	}, [hasCustomModel, isActive, reducedMotion, variant]);

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0 || !isActive) return;
		if (!stageRectRef.current || stageRectRef.current.width === 0) {
			const el = stageRef.current;
			if (el) {
				const rect = el.getBoundingClientRect();
				stageRectRef.current = {
					left: rect.left,
					top: rect.top,
					right: rect.right,
					bottom: rect.bottom,
					width: rect.width,
					height: rect.height,
				};
			}
		}
		dragAnchorRef.current = {
			active: true,
			startX: event.clientX,
			startY: event.clientY,
			startYaw: rigRef.current.springYaw,
			startPitch: rigRef.current.springPitch,
			moved: 0,
		};
		rigRef.current.dragMoved = 0;
		rigRef.current.dragHoldUntil = 0;
		rigRef.current.isDragging = true;
		setIsDraggingUi(true);
	};

	const shaderStage = (
		<ClayBustShaderPlane
			isDark={isDark}
			variant={variant}
			rigRef={rigRef}
			reducedMotion={reducedMotion}
			onOpenAdaPenyu={onOpenAdaPenyu}
			onReady={onReady}
		/>
	);

	const canvasDpr = useMemo<[number, number]>(
		() => (isNarrowViewport ? [1, 1.5] : [1, 2]),
		[isNarrowViewport],
	);

	const frameloop = isActive ? (reducedMotion ? "demand" : "always") : "never";

	return (
		<div
			ref={stageRef}
			onPointerDown={handlePointerDown}
			className={
				isDraggingUi
					? "h-full w-full cursor-grabbing touch-pan-y"
					: "h-full w-full cursor-grab touch-pan-y"
			}
		>
			<Canvas
				flat={!hasCustomModel}
				dpr={canvasDpr}
				frameloop={frameloop}
				camera={{
					fov: hasCustomModel ? GLB_CAMERA_FOV : CAMERA_FOV,
					near: 0.1,
					far: 20,
					position: [0, 0, hasCustomModel ? GLB_CAMERA_Z : CAMERA_Z],
				}}
				gl={{
					antialias: true,
					alpha: true,
					powerPreference: "default",
					toneMapping: hasCustomModel
						? THREE.ACESFilmicToneMapping
						: THREE.NoToneMapping,
					outputColorSpace: THREE.SRGBColorSpace,
				}}
				onCreated={({ gl }) => {
					gl.setClearColor(0x000000, 0);
					gl.domElement.addEventListener(
						"webglcontextlost",
						(event) => {
							event.preventDefault();
							onContextLost?.();
						},
						{ passive: false },
					);
				}}
			>
				{hasCustomModel ? (
					<GlbLoadBoundary fallback={shaderStage}>
						<Suspense fallback={null}>
							<CustomGlbBust
								isDark={isDark}
								variant={variant}
								rigRef={rigRef}
								reducedMotion={reducedMotion}
								onReady={onReady}
							/>
						</Suspense>
					</GlbLoadBoundary>
				) : (
					shaderStage
				)}
			</Canvas>
		</div>
	);
}
