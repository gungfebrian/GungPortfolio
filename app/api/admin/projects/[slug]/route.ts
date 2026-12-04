import fs from "node:fs/promises";
import path from "node:path";
import { type NextRequest, NextResponse } from "next/server";
import { getAdminAuthStatus } from "@/lib/admin-auth";
import {
	parseProjectMdx,
	resolveSafeProjectFile,
	serializeProjectMdx,
	validateAdminProjectInput,
} from "@/lib/admin-projects";

export const runtime = "nodejs";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

type RouteContext = {
	params: { slug: string };
};

function unauthorizedResponse(mode: "local" | "secret" | "disabled") {
	return NextResponse.json(
		{
			error:
				mode === "disabled"
					? "Admin API is disabled in production without ADMIN_SECRET."
					: "Admin authentication required.",
		},
		{ status: mode === "disabled" ? 403 : 401 },
	);
}

export async function GET(request: NextRequest, { params }: RouteContext) {
	const auth = getAdminAuthStatus(request);
	if (!auth.authorized) return unauthorizedResponse(auth.mode);

	const filePath = resolveSafeProjectFile(PROJECTS_DIR, params.slug);
	if (!filePath) {
		return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
	}

	try {
		const raw = await fs.readFile(filePath, "utf8");
		return NextResponse.json({ project: parseProjectMdx(params.slug, raw) });
	} catch {
		return NextResponse.json({ error: "Project not found." }, { status: 404 });
	}
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
	const auth = getAdminAuthStatus(request);
	if (!auth.authorized) return unauthorizedResponse(auth.mode);

	const existingPath = resolveSafeProjectFile(PROJECTS_DIR, params.slug);
	if (!existingPath) {
		return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
	}

	const validated = validateAdminProjectInput({
		...(typeof body === "object" && body !== null ? body : {}),
		slug:
			typeof (body as Record<string, unknown>)?.slug === "string" &&
			(body as Record<string, string>).slug.trim()
				? (body as Record<string, string>).slug.trim()
				: params.slug,
	});
	if (!validated.ok) {
		return NextResponse.json({ error: validated.error }, { status: 400 });
	}

	const targetPath = resolveSafeProjectFile(PROJECTS_DIR, validated.data.slug);
	if (!targetPath) {
		return NextResponse.json({ error: "Invalid target slug." }, { status: 400 });
	}

	try {
		await fs.access(existingPath);
	} catch {
		return NextResponse.json({ error: "Project not found." }, { status: 404 });
	}

	if (targetPath !== existingPath) {
		try {
			await fs.access(targetPath);
			return NextResponse.json(
				{
					error: `Cannot rename: "${validated.data.slug}" already exists.`,
				},
				{ status: 409 },
			);
		} catch {
			// Target slug is available.
		}
	}

	try {
		const serialized = serializeProjectMdx(validated.data);
		await fs.writeFile(targetPath, serialized, "utf8");
		if (targetPath !== existingPath) {
			await fs.unlink(existingPath);
		}
		return NextResponse.json({ project: validated.data });
	} catch (error) {
		const code = (error as NodeJS.ErrnoException)?.code;
		if (code === "EROFS" || code === "EACCES") {
			return NextResponse.json(
				{ error: "Filesystem is read-only in this deployment environment." },
				{ status: 403 },
			);
		}
		return NextResponse.json(
			{ error: "Failed to update project file." },
			{ status: 500 },
		);
	}
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
	const auth = getAdminAuthStatus(request);
	if (!auth.authorized) return unauthorizedResponse(auth.mode);

	const filePath = resolveSafeProjectFile(PROJECTS_DIR, params.slug);
	if (!filePath) {
		return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
	}

	try {
		await fs.unlink(filePath);
		return NextResponse.json({ deleted: params.slug });
	} catch (error) {
		const code = (error as NodeJS.ErrnoException)?.code;
		if (code === "ENOENT") {
			return NextResponse.json({ error: "Project not found." }, { status: 404 });
		}
		if (code === "EROFS" || code === "EACCES") {
			return NextResponse.json(
				{ error: "Filesystem is read-only in this deployment environment." },
				{ status: 403 },
			);
		}
		return NextResponse.json(
			{ error: "Failed to delete project file." },
			{ status: 500 },
		);
	}
}
