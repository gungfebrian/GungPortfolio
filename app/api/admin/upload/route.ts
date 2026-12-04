import fs from "node:fs/promises";
import path from "node:path";
import { type NextRequest, NextResponse } from "next/server";
import { getAdminAuthStatus } from "@/lib/admin-auth";

export const runtime = "nodejs";

const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "projects");
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([
	".png",
	".jpg",
	".jpeg",
	".webp",
	".gif",
	".svg",
]);

function sanitizeFilename(original: string): string | null {
	const ext = path.extname(original).toLowerCase();
	if (!ALLOWED_EXTENSIONS.has(ext)) return null;
	const base = path
		.basename(original, ext)
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 48);
	const stamp = Date.now().toString(36);
	return `${base || "project"}-${stamp}${ext}`;
}

export async function POST(request: NextRequest) {
	const auth = getAdminAuthStatus(request);
	if (!auth.authorized) {
		return NextResponse.json(
			{ error: "Admin authentication required." },
			{ status: auth.mode === "disabled" ? 403 : 401 },
		);
	}

	let formData: FormData;
	try {
		formData = await request.formData();
	} catch {
		return NextResponse.json({ error: "Expected multipart form data." }, { status: 400 });
	}

	const file = formData.get("file");
	if (!(file instanceof File)) {
		return NextResponse.json({ error: "No image file provided." }, { status: 400 });
	}
	if (file.size === 0 || file.size > MAX_BYTES) {
		return NextResponse.json(
			{ error: "Image must be between 1 byte and 10 MB." },
			{ status: 400 },
		);
	}

	const filename = sanitizeFilename(file.name);
	if (!filename) {
		return NextResponse.json(
			{ error: "Unsupported format. Use PNG, JPG, WEBP, GIF, or SVG." },
			{ status: 400 },
		);
	}

	try {
		await fs.mkdir(UPLOAD_DIR, { recursive: true });
		const target = path.resolve(UPLOAD_DIR, filename);
		if (!target.startsWith(`${path.resolve(UPLOAD_DIR)}${path.sep}`)) {
			return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
		}
		const bytes = Buffer.from(await file.arrayBuffer());
		await fs.writeFile(target, bytes);
		return NextResponse.json({ path: `/images/projects/${filename}` }, { status: 201 });
	} catch (error) {
		const code = (error as NodeJS.ErrnoException)?.code;
		if (code === "EROFS" || code === "EACCES") {
			return NextResponse.json(
				{ error: "Filesystem is read-only in this deployment environment." },
				{ status: 403 },
			);
		}
		return NextResponse.json(
			{ error: "Failed to save image upload." },
			{ status: 500 },
		);
	}
}
