import crypto from "node:crypto";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "gung_admin_session";

export type AdminAuthStatus = {
	authorized: boolean;
	mode: "local" | "secret" | "disabled";
};

function safeEqual(a: string, b: string): boolean {
	const bufA = Buffer.from(a);
	const bufB = Buffer.from(b);
	if (bufA.length !== bufB.length) return false;
	return crypto.timingSafeEqual(bufA, bufB);
}

export function deriveSessionToken(secret: string): string {
	return crypto
		.createHash("sha256")
		.update(`gungporto-admin:${secret}`)
		.digest("hex");
}

export function getAdminAuthStatus(request: NextRequest): AdminAuthStatus {
	const secret = process.env.ADMIN_SECRET?.trim();
	const isDev = process.env.NODE_ENV === "development";

	if (secret) {
		const cookieValue = request.cookies.get(ADMIN_COOKIE_NAME)?.value ?? "";
		const expected = deriveSessionToken(secret);
		return {
			authorized: Boolean(cookieValue) && safeEqual(cookieValue, expected),
			mode: "secret",
		};
	}

	if (isDev) {
		return { authorized: true, mode: "local" };
	}

	return { authorized: false, mode: "disabled" };
}

export function verifyAdminSecret(candidate: string): boolean {
	const secret = process.env.ADMIN_SECRET?.trim();
	if (!secret) return false;
	return safeEqual(candidate.trim(), secret);
}
