# Phase 1 Design Pipeline

This project deliberately uses a small pipeline. Each stage owns one kind of decision so overlapping skills do not dilute the art direction.

## 1. Art direction

**Skill:** `frontend-design`

Owns composition, hierarchy, typography, palette, architectural language, and the single memorable visual signature.

Output: an approved visual contract for Chapter 01, Chapter 02, and Chapter 03.

## 2. Asset production

**Skill:** `imagegen`

Owns only raster assets that cannot be produced faithfully in the interface. In Phase 1 this is one transparent Ionic architectural specimen.

Output: a versioned project asset under `public/images/artifacts/`.

## 3. Motion engineering

**Skills treated as one layer:** `gsap-react`, `gsap-scrolltrigger`, `gsap-performance`

Owns React-safe animation lifecycle, the purposeful Chapter 01 to Chapter 02 transition, Chapter 03's operating-system sequence, restrained parallax, and compositor-friendly execution.

Output: one choreographed transition per chapter, with static reduced-motion and gentle mobile modes.

## 4. Verification

**Tools:** repository tests, TypeScript, production build, and Playwright browser QA.

Owns functionality, responsive layout, keyboard interaction, reduced motion, overflow, console health, and visual comparison against approved references.

Output: a local approval checkpoint. Hosting remains a later explicit action.

## Decision order

`Art direction → asset → behavior → motion → QA`

Never activate multiple general design or audit skills to make the same decision. Add another skill only when a requirement cannot be handled by these four stages.
