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

export async function GET(request: NextRequest) {
	const auth = getAdminAuthStatus(request);
	if (!auth.authorized) return unauthorizedResponse(auth.mode);

	try {
		const entries = await fs.readdir(PROJECTS_DIR);
		const mdxFiles = entries.filter((name) => name.endsWith(".mdx"));

		const projects = await Promise.all(
			mdxFiles.map(async (file) => {
				const slug = file.replace(/\.mdx$/, "");
				const raw = await fs.readFile(path.join(PROJECTS_DIR, file), "utf8");
				return parseProjectMdx(slug, raw);
			}),
		);

		projects.sort((a, b) => {
			const timeA = a.date ? new Date(a.date).getTime() : 0;
			const timeB = b.date ? new Date(b.date).getTime() : 0;
			return (Number.isNaN(timeB) ? 0 : timeB) - (Number.isNaN(timeA) ? 0 : timeA);
		});

		return NextResponse.json({ projects, mode: auth.mode });
	} catch {
		return NextResponse.json(
			{ error: "Unable to read project files." },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	const auth = getAdminAuthStatus(request);
	if (!auth.authorized) return unauthorizedResponse(auth.mode);

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
	}

	const validated = validateAdminProjectInput(body);
	if (!validated.ok) {
		return NextResponse.json({ error: validated.error }, { status: 400 });
	}

	const filePath = resolveSafeProjectFile(PROJECTS_DIR, validated.data.slug);
	if (!filePath) {
		return NextResponse.json({ error: "Invalid project slug." }, { status: 400 });
	}

	try {
		await fs.access(filePath);
		return NextResponse.json(
			{ error: `A project with slug "${validated.data.slug}" already exists.` },
			{ status: 409 },
		);
	} catch {
		// File does not exist yet — safe to create.
	}

	try {
		const content = serializeProjectMdx(validated.data);
		await fs.writeFile(filePath, content, "utf8");
		return NextResponse.json({ project: validated.data }, { status: 201 });
	} catch (error) {
		const code = (error as NodeJS.ErrnoException)?.code;
		if (code === "EROFS" || code === "EACCES") {
			return NextResponse.json(
				{ error: "Filesystem is read-only in this deployment environment." },
				{ status: 403 },
			);
		}
		return NextResponse.json(
			{ error: "Failed to save project file." },
			{ status: 500 },
		);
	}
}
