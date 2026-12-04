import { type NextRequest, NextResponse } from "next/server";
import {
	ADMIN_COOKIE_NAME,
	deriveSessionToken,
	getAdminAuthStatus,
	verifyAdminSecret,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
	return NextResponse.json(getAdminAuthStatus(request));
}

export async function POST(request: NextRequest) {
	const status = getAdminAuthStatus(request);
	if (status.mode === "disabled") {
		return NextResponse.json(
			{
				error:
					"Admin editing is only enabled locally unless ADMIN_SECRET is set.",
			},
			{ status: 403 },
		);
	}
	if (status.mode === "local") {
		return NextResponse.json({ authorized: true, mode: "local" });
	}

	let secret = "";
	try {
		const body = (await request.json()) as { secret?: unknown };
		secret = typeof body.secret === "string" ? body.secret : "";
	} catch {
		return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
	}

	if (!verifyAdminSecret(secret)) {
		return NextResponse.json({ error: "Invalid admin secret." }, { status: 401 });
	}

	const response = NextResponse.json({ authorized: true, mode: "secret" });
	response.cookies.set(ADMIN_COOKIE_NAME, deriveSessionToken(secret), {
		httpOnly: true,
		sameSite: "lax",
		secure: process.env.NODE_ENV === "production",
		path: "/",
		maxAge: 60 * 60 * 24 * 7,
	});
	return response;
}

export async function DELETE() {
	const response = NextResponse.json({ authorized: false });
	response.cookies.set(ADMIN_COOKIE_NAME, "", {
		httpOnly: true,
		sameSite: "lax",
		path: "/",
		maxAge: 0,
	});
	return response;
}
