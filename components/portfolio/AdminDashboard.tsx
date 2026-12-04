"use client";

import {
	ArrowUpRight,
	Check,
	Image as ImageIcon,
	Lock,
	LogOut,
	Plus,
	Search,
	Trash2,
	Upload,
	X,
} from "lucide-react";
import {
	type ChangeEvent,
	type FormEvent,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import type { AdminAuthStatus } from "@/lib/admin-auth";
import type { AdminProjectPayload, ProjectStatus } from "@/lib/admin-projects";

const PROJECT_STATUSES: readonly ProjectStatus[] = [
	"Completed",
	"In Progress",
	"Upcoming",
];

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

type ProjectFormState = {
	slug: string;
	title: string;
	description: string;
	teaser: string;
	date: string;
	published: boolean;
	image: string;
	url: string;
	repository: string;
	status: ProjectStatus;
	platform: string;
	tagsText: string;
	highlightsText: string;
	linksText: string;
	pressText: string;
	body: string;
};

type ToastState = {
	kind: "success" | "error";
	message: string;
} | null;

function slugifyTitle(input: string): string {
	const cleaned = input
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "")
		.slice(0, 64);
	return cleaned || "new-project";
}

function todayIsoDate(): string {
	const now = new Date();
	const year = now.getFullYear();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function createEmptyForm(): ProjectFormState {
	return {
		slug: "",
		title: "",
		description: "",
		teaser: "",
		date: todayIsoDate(),
		published: true,
		image: "",
		url: "",
		repository: "",
		status: "Completed",
		platform: "",
		tagsText: "",
		highlightsText: "",
		linksText: "",
		pressText: "",
		body: "",
	};
}

function projectToForm(project: AdminProjectPayload): ProjectFormState {
	return {
		slug: project.slug,
		title: project.title,
		description: project.description,
		teaser: project.teaser,
		date: project.date,
		published: project.published,
		image: project.image,
		url: project.url,
		repository: project.repository,
		status: project.status,
		platform: project.platform,
		tagsText: project.tags.join(", "),
		highlightsText: project.highlights.join("\n"),
		linksText: project.links.join("\n"),
		pressText: project.press.join("\n"),
		body: project.body,
	};
}

function splitLines(value: string): string[] {
	return value
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);
}

function formToPayload(form: ProjectFormState): AdminProjectPayload {
	return {
		slug: form.slug.trim() || slugifyTitle(form.title),
		title: form.title.trim(),
		description: form.description.trim(),
		teaser: form.teaser.trim(),
		date: form.date.trim(),
		published: form.published,
		image: form.image.trim(),
		url: form.url.trim(),
		repository: form.repository.trim(),
		status: form.status,
		platform: form.platform.trim(),
		tags: form.tagsText
			.split(",")
			.map((tag) => tag.trim())
			.filter(Boolean),
		highlights: splitLines(form.highlightsText),
		links: splitLines(form.linksText),
		press: splitLines(form.pressText),
		body: form.body.trim(),
	};
}

function projectInitials(title: string, slug: string): string {
	const words = (title || slug)
		.trim()
		.split(/[\s_-]+/)
		.filter(Boolean);
	if (words.length >= 2) {
		return `${words[0][0]}${words[1][0]}`.toUpperCase();
	}
	return (title || slug).trim().slice(0, 2).toUpperCase() || "PR";
}

async function readErrorMessage(
	response: Response,
	fallback: string,
): Promise<string> {
	try {
		const data = (await response.json()) as { error?: unknown };
		if (typeof data.error === "string" && data.error.trim()) {
			return data.error;
		}
	} catch {
		// Fall back to default message if response is not JSON.
	}
	return fallback;
}

const INPUT_CLASS =
	"w-full rounded-[12px] bg-[#F5F5F7] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#6E6E73] border border-transparent transition-colors focus:border-[#0071E3] focus:bg-white focus:outline-none";

const LABEL_CLASS = "block text-[12px] font-medium text-[#6E6E73]";

export function AdminDashboard() {
	const [auth, setAuth] = useState<AdminAuthStatus | null>(null);
	const [authError, setAuthError] = useState("");
	const [secretInput, setSecretInput] = useState("");
	const [unlocking, setUnlocking] = useState(false);

	const [projects, setProjects] = useState<AdminProjectPayload[]>([]);
	const [loadingProjects, setLoadingProjects] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");

	const [editingSlug, setEditingSlug] = useState<string | null>(null);
	const [form, setForm] = useState<ProjectFormState>(createEmptyForm);
	const [baselineForm, setBaselineForm] =
		useState<ProjectFormState>(createEmptyForm);
	const [slugTouched, setSlugTouched] = useState(false);

	const [saving, setSaving] = useState(false);
	const [uploading, setUploading] = useState(false);
	const [togglingSlug, setTogglingSlug] = useState<string | null>(null);
	const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
	const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(
		null,
	);
	const [confirmEditorDelete, setConfirmEditorDelete] = useState(false);

	const [toast, setToast] = useState<ToastState>(null);
	const [previewBroken, setPreviewBroken] = useState(false);
	const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

	const titleInputRef = useRef<HTMLInputElement>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const formRef = useRef<HTMLFormElement>(null);

	const isDirty = useMemo(
		() => JSON.stringify(form) !== JSON.stringify(baselineForm),
		[form, baselineForm],
	);

	const selectProject = useCallback((project: AdminProjectPayload) => {
		const nextForm = projectToForm(project);
		setEditingSlug(project.slug);
		setForm(nextForm);
		setBaselineForm(nextForm);
		setSlugTouched(true);
		setConfirmDeleteSlug(null);
		setConfirmEditorDelete(false);
		setPreviewBroken(false);
	}, []);

	const startNewProject = useCallback(() => {
		const fresh = createEmptyForm();
		setEditingSlug(null);
		setForm(fresh);
		setBaselineForm(fresh);
		setSlugTouched(false);
		setConfirmDeleteSlug(null);
		setConfirmEditorDelete(false);
		setPreviewBroken(false);
		setToast(null);
		requestAnimationFrame(() => {
			titleInputRef.current?.focus();
		});
	}, []);

	const fetchProjects = useCallback(
		async (preferredSlug?: string | null) => {
			setLoadingProjects(true);
			try {
				const response = await fetch("/api/admin/projects", {
					cache: "no-store",
				});
				if (response.status === 401) {
					setAuth({ authorized: false, mode: "secret" });
					setProjects([]);
					return;
				}
				if (!response.ok) {
					const message = await readErrorMessage(
						response,
						"Unable to load projects.",
					);
					setToast({ kind: "error", message });
					return;
				}

				const data = (await response.json()) as {
					projects: AdminProjectPayload[];
				};
				const list = Array.isArray(data.projects) ? data.projects : [];
				setProjects(list);

				if (preferredSlug === null) {
					return;
				}

				if (typeof preferredSlug === "string") {
					const match = list.find((item) => item.slug === preferredSlug);
					if (match) {
						selectProject(match);
						return;
					}
				}

				if (list.length > 0) {
					selectProject(list[0]);
				} else {
					const fresh = createEmptyForm();
					setEditingSlug(null);
					setForm(fresh);
					setBaselineForm(fresh);
					setSlugTouched(false);
				}
			} catch {
				setToast({ kind: "error", message: "Network error loading projects." });
			} finally {
				setLoadingProjects(false);
			}
		},
		[selectProject],
	);

	useEffect(() => {
		let cancelled = false;
		async function checkAuth() {
			try {
				const response = await fetch("/api/admin/auth", { cache: "no-store" });
				const status = (await response.json()) as AdminAuthStatus;
				if (cancelled) return;
				setAuth(status);
				if (status.authorized) {
					await fetchProjects();
				}
			} catch {
				if (!cancelled) {
					setAuth({ authorized: false, mode: "disabled" });
				}
			}
		}
		checkAuth();
		return () => {
			cancelled = true;
		};
	}, [fetchProjects]);

	useEffect(() => {
		if (!auth?.authorized) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
				event.preventDefault();
				formRef.current?.requestSubmit();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [auth?.authorized]);

	const filteredProjects = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		if (!query) return projects;
		return projects.filter((project) => {
			const haystack = [
				project.title,
				project.slug,
				project.platform,
				project.status,
				...project.tags,
			]
				.join(" ")
				.toLowerCase();
			return haystack.includes(query);
		});
	}, [projects, searchQuery]);

	const liveCount = useMemo(
		() => projects.filter((project) => project.published).length,
		[projects],
	);
	const draftCount = projects.length - liveCount;

	const handleUnlock = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setAuthError("");
		setUnlocking(true);
		try {
			const response = await fetch("/api/admin/auth", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ secret: secretInput }),
			});
			if (!response.ok) {
				setAuthError(
					await readErrorMessage(response, "Unable to unlock admin."),
				);
				return;
			}
			const nextAuth = (await response.json()) as AdminAuthStatus;
			setSecretInput("");
			setAuth(nextAuth);
			await fetchProjects();
		} catch {
			setAuthError("Network error verifying admin secret.");
		} finally {
			setUnlocking(false);
		}
	};

	const handleSignOut = async () => {
		try {
			await fetch("/api/admin/auth", { method: "DELETE" });
		} finally {
			setAuth({ authorized: false, mode: "secret" });
			setProjects([]);
			setToast(null);
		}
	};

	const handleTitleChange = (value: string) => {
		setForm((prev) => ({
			...prev,
			title: value,
			slug:
				editingSlug === null && !slugTouched
					? value.trim()
						? slugifyTitle(value)
						: ""
					: prev.slug,
		}));
	};

	const handleSlugChange = (value: string) => {
		const nextTouched = editingSlug !== null || value.trim().length > 0;
		setSlugTouched(nextTouched);
		setForm((prev) => ({ ...prev, slug: value }));
	};

	const handleImageChange = (value: string) => {
		setPreviewBroken(false);
		setForm((prev) => ({ ...prev, image: value }));
	};

	const handleUploadImage = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (!file) return;

		if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
			setToast({
				kind: "error",
				message: "Image must be between 1 byte and 10 MB.",
			});
			event.target.value = "";
			return;
		}

		setUploading(true);
		setToast(null);
		try {
			const body = new FormData();
			body.append("file", file);

			const response = await fetch("/api/admin/upload", {
				method: "POST",
				body,
			});

			if (!response.ok) {
				setToast({
					kind: "error",
					message: await readErrorMessage(response, "Image upload failed."),
				});
				return;
			}

			const data = (await response.json()) as { path: string };
			setPreviewBroken(false);
			setForm((prev) => ({ ...prev, image: data.path }));
			setToast({ kind: "success", message: `Uploaded ${data.path}` });
		} catch {
			setToast({ kind: "error", message: "Network error uploading image." });
		} finally {
			setUploading(false);
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		}
	};

	const handleSave = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (saving) return;

		if (!form.title.trim()) {
			setToast({ kind: "error", message: "Title is required." });
			return;
		}
		if (!form.description.trim()) {
			setToast({ kind: "error", message: "Description is required." });
			return;
		}

		setSaving(true);
		setToast(null);

		const payload = formToPayload(form);
		const isEdit = editingSlug !== null;
		const endpoint = isEdit
			? `/api/admin/projects/${encodeURIComponent(editingSlug)}`
			: "/api/admin/projects";

		try {
			const response = await fetch(endpoint, {
				method: isEdit ? "PUT" : "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});

			if (response.status === 401) {
				setAuth({ authorized: false, mode: "secret" });
				return;
			}

			if (!response.ok) {
				setToast({
					kind: "error",
					message: await readErrorMessage(response, "Failed to save project."),
				});
				return;
			}

			const data = (await response.json()) as { project: AdminProjectPayload };
			const saved = data.project;

			if (!isEdit) {
				setSearchQuery("");
			}
			await fetchProjects(saved.slug);
			setBrokenThumbs((prev) => {
				if (!prev[saved.slug]) return prev;
				const next = { ...prev };
				delete next[saved.slug];
				return next;
			});
			setToast({
				kind: "success",
				message:
					auth?.mode === "local"
						? `Saved content/projects/${saved.slug}.mdx — live on localhost`
						: `Saved content/projects/${saved.slug}.mdx`,
			});
		} catch {
			setToast({ kind: "error", message: "Network error saving project." });
		} finally {
			setSaving(false);
		}
	};

	const handleTogglePublished = async (project: AdminProjectPayload) => {
		if (togglingSlug) return;
		setTogglingSlug(project.slug);
		setToast(null);

		const updated: AdminProjectPayload = {
			...project,
			published: !project.published,
		};

		try {
			const response = await fetch(
				`/api/admin/projects/${encodeURIComponent(project.slug)}`,
				{
					method: "PUT",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(updated),
				},
			);

			if (response.status === 401) {
				setAuth({ authorized: false, mode: "secret" });
				return;
			}

			if (!response.ok) {
				setToast({
					kind: "error",
					message: await readErrorMessage(
						response,
						"Unable to update publish state.",
					),
				});
				return;
			}

			const data = (await response.json()) as { project: AdminProjectPayload };
			setProjects((prev) =>
				prev.map((item) => (item.slug === project.slug ? data.project : item)),
			);
			if (editingSlug === project.slug) {
				setForm((prev) => ({ ...prev, published: data.project.published }));
				setBaselineForm((prev) => ({
					...prev,
					published: data.project.published,
				}));
			}
			setToast({
				kind: "success",
				message: data.project.published
					? `Published ${data.project.title}`
					: `Moved ${data.project.title} to draft`,
			});
		} catch {
			setToast({
				kind: "error",
				message: "Network error updating publish state.",
			});
		} finally {
			setTogglingSlug(null);
		}
	};

	const handleDelete = async (slug: string) => {
		if (deletingSlug) return;
		setDeletingSlug(slug);
		setToast(null);

		try {
			const response = await fetch(
				`/api/admin/projects/${encodeURIComponent(slug)}`,
				{
					method: "DELETE",
				},
			);

			if (response.status === 401) {
				setAuth({ authorized: false, mode: "secret" });
				return;
			}

			if (!response.ok) {
				setToast({
					kind: "error",
					message: await readErrorMessage(
						response,
						"Failed to delete project.",
					),
				});
				return;
			}

			setConfirmDeleteSlug(null);
			setConfirmEditorDelete(false);

			const remaining = projects.filter((item) => item.slug !== slug);
			const nextSelection =
				editingSlug === slug
					? remaining[0]?.slug ?? undefined
					: editingSlug ?? null;

			await fetchProjects(nextSelection);
			setToast({
				kind: "success",
				message: `Deleted content/projects/${slug}.mdx`,
			});
		} catch {
			setToast({ kind: "error", message: "Network error deleting project." });
		} finally {
			setDeletingSlug(null);
		}
	};

	const handleReset = () => {
		setForm(baselineForm);
		setSlugTouched(editingSlug !== null);
		setPreviewBroken(false);
		setToast(null);
	};

	if (auth === null) {
		return (
			<main className="mx-auto flex min-h-svh max-w-[1280px] items-center justify-center px-4 py-16 sm:px-8">
				<div className="rounded-[24px] bg-white px-6 py-4 text-[14px] text-[#6E6E73] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.06]">
					Loading admin…
				</div>
			</main>
		);
	}

	if (auth.mode === "disabled") {
		return (
			<main className="mx-auto flex min-h-svh max-w-[1280px] items-center justify-center px-4 py-16 sm:px-8">
				<section className="w-full max-w-[480px] rounded-[24px] bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.06]">
					<div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F5F5F7] text-[#111111]">
						<Lock className="h-4 w-4" aria-hidden="true" />
					</div>
					<h1 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-[#111111]">
						Portfolio Admin
					</h1>
					<p className="mt-2 text-[14px] leading-relaxed text-[#6E6E73]">
						Admin editing runs locally in{" "}
						<code className="font-plex text-[#111111]">pnpm dev</code>. Set{" "}
						<code className="font-plex text-[#111111]">ADMIN_SECRET</code> to
						unlock remotely.
					</p>
					<div className="mt-6 flex flex-wrap items-center gap-2">
						<a
							href="/"
							className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#111111] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#111111]/80"
						>
							Back to Simple Site
							<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
						</a>
						<a
							href="/?mode=creative"
							className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#111111] ring-1 ring-black/[0.08] transition-colors hover:bg-black/10"
						>
							Creative Museum
							<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
						</a>
					</div>
				</section>
			</main>
		);
	}

	if (auth.mode === "secret" && !auth.authorized) {
		return (
			<main className="mx-auto flex min-h-svh max-w-[1280px] items-center justify-center px-4 py-16 sm:px-8">
				<section className="w-full max-w-[440px] rounded-[24px] bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.06]">
					<div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F5F5F7] text-[#111111]">
						<Lock className="h-4 w-4" aria-hidden="true" />
					</div>
					<h1 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-[#111111]">
						Portfolio Admin
					</h1>
					<p className="mt-2 text-[14px] text-[#6E6E73]">
						Enter your admin secret to manage projects.
					</p>

					<form onSubmit={handleUnlock} className="mt-6 space-y-4">
						<div>
							<label htmlFor="admin-secret" className={LABEL_CLASS}>
								Admin secret
							</label>
							<input
								id="admin-secret"
								type="password"
								autoComplete="current-password"
								required
								value={secretInput}
								onChange={(event) => setSecretInput(event.target.value)}
								placeholder="Enter secret"
								className={`mt-2 ${INPUT_CLASS}`}
							/>
						</div>

						{authError ? (
							<p role="alert" className="text-[14px] text-[#DC2626]">
								{authError}
							</p>
						) : null}

						<div className="flex items-center justify-between gap-2 pt-2">
							<a
								href="/"
								className="inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-[14px] font-medium text-[#6E6E73] transition-colors hover:bg-black/5 hover:text-[#111111]"
							>
								Simple Site
								<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
							</a>
							<button
								type="submit"
								disabled={unlocking || !secretInput.trim()}
								className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0071E3] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#0077ED] disabled:opacity-50"
							>
								{unlocking ? "Unlocking…" : "Unlock"}
							</button>
						</div>
					</form>
				</section>
			</main>
		);
	}

	const imagePreviewSrc = form.image.trim();

	return (
		<div className="min-h-svh bg-[#F2F2F2] text-[#111111]">
			{/* Top Header Strip */}
			<header className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-8">
				<div className="flex flex-wrap items-center gap-3">
					<h1 className="text-[24px] font-semibold tracking-[-0.02em] text-[#111111]">
						Portfolio Admin
					</h1>
					<span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.06]">
						<span
							className="h-2 w-2 rounded-full bg-emerald-500"
							aria-hidden="true"
						/>
						{auth.mode === "local" ? "Local mode" : "Authenticated"}
					</span>
				</div>

				<nav
					aria-label="Admin quick links"
					className="flex flex-wrap items-center gap-2"
				>
					<a
						href="/"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex min-h-11 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-medium text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.08] transition-colors hover:bg-[#111111]/5"
					>
						Simple Site ↗
					</a>
					<a
						href="/?mode=creative"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex min-h-11 items-center gap-1 rounded-full bg-white px-4 text-[14px] font-medium text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.08] transition-colors hover:bg-[#111111]/5"
					>
						Creative Museum ↗
					</a>
					{auth.mode === "secret" ? (
						<button
							type="button"
							onClick={handleSignOut}
							className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-medium text-[#6E6E73] shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.08] transition-colors hover:bg-[#111111]/5 hover:text-[#111111]"
						>
							<LogOut className="h-4 w-4" aria-hidden="true" />
							Sign out
						</button>
					) : null}
					<button
						type="button"
						onClick={startNewProject}
						className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0071E3] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#0077ED]"
					>
						<Plus className="h-4 w-4" aria-hidden="true" />
						New Project
					</button>
				</nav>
			</header>

			{/* 2-Column Workspace */}
			<main className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-8">
				<div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
					{/* Left Column — Project List Card */}
					<aside className="rounded-[24px] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.06]">
						<div className="relative">
							<Search
								className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]"
								aria-hidden="true"
							/>
							<input
								type="search"
								value={searchQuery}
								onChange={(event) => setSearchQuery(event.target.value)}
								placeholder="Search projects…"
								aria-label="Search projects"
								className="w-full rounded-[12px] bg-[#F5F5F7] py-3 pl-10 pr-10 text-[14px] text-[#111111] placeholder:text-[#6E6E73] border border-transparent transition-colors focus:border-[#0071E3] focus:bg-white focus:outline-none"
							/>
							{searchQuery ? (
								<button
									type="button"
									onClick={() => setSearchQuery("")}
									aria-label="Clear search"
									className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[8px] text-[#6E6E73] transition-colors hover:bg-black/5 hover:text-[#111111]"
								>
									<X className="h-4 w-4" aria-hidden="true" />
								</button>
							) : null}
						</div>

						<div className="mt-3 flex items-center justify-between px-1 text-[12px] text-[#6E6E73]">
							<span>
								{searchQuery.trim()
									? `${filteredProjects.length} of ${projects.length} projects`
									: `${projects.length} ${
											projects.length === 1 ? "project" : "projects"
									  }`}
							</span>
							<span>
								{liveCount} live · {draftCount} draft
							</span>
						</div>

						<div className="mt-4 space-y-2 lg:max-h-[calc(100vh-224px)] lg:overflow-y-auto">
							{loadingProjects && projects.length === 0 ? (
								<div className="rounded-[16px] bg-[#F5F5F7] p-4 text-[14px] text-[#6E6E73]">
									Loading projects…
								</div>
							) : filteredProjects.length === 0 ? (
								<div className="rounded-[16px] bg-[#F5F5F7] p-4 text-[14px] text-[#6E6E73]">
									{projects.length === 0
										? "No projects yet. Create your first one."
										: "No matching projects."}
								</div>
							) : (
								filteredProjects.map((project) => {
									const isSelected = editingSlug === project.slug;
									const isConfirming = confirmDeleteSlug === project.slug;
									const isToggling = togglingSlug === project.slug;
									const isDeleting = deletingSlug === project.slug;
									const metaLine =
										[project.platform, project.date]
											.filter(Boolean)
											.join(" · ") || project.slug;
									const showThumb =
										Boolean(project.image) && !brokenThumbs[project.slug];

									return (
										<div
											key={project.slug}
											className={`rounded-[16px] p-2 transition-colors ${
												isSelected
													? "bg-[#F5F5F7] ring-1 ring-black/10"
													: "bg-transparent ring-1 ring-transparent hover:bg-[#F5F5F7]/60"
											}`}
										>
											<div className="flex items-center gap-2">
												<button
													type="button"
													onClick={() => selectProject(project)}
													className="flex min-w-0 flex-1 items-center gap-3 rounded-[12px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0071E3]"
												>
													<div className="flex h-[36px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#F5F5F7] ring-1 ring-black/[0.06]">
														{showThumb ? (
															<img
																src={project.image}
																alt=""
																loading="lazy"
																onError={() =>
																	setBrokenThumbs((prev) => ({
																		...prev,
																		[project.slug]: true,
																	}))
																}
																className="h-full w-full object-cover"
															/>
														) : (
															<span className="text-[12px] font-semibold text-[#6E6E73]">
																{projectInitials(project.title, project.slug)}
															</span>
														)}
													</div>

													<div className="min-w-0 flex-1">
														<div className="truncate text-[14px] font-semibold text-[#111111]">
															{project.title}
														</div>
														<div className="truncate text-[12px] text-[#6E6E73]">
															{metaLine}
														</div>
													</div>
												</button>

												<div className="flex shrink-0 items-center gap-1">
													<button
														type="button"
														disabled={isToggling}
														onClick={() => handleTogglePublished(project)}
														title={
															project.published
																? "Click to unpublish"
																: "Click to publish"
														}
														aria-label={
															project.published
																? `Unpublish ${project.title}`
																: `Publish ${project.title}`
														}
														className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[12px] font-medium text-[#111111] ring-1 ring-black/[0.08] transition-colors hover:bg-black/5 disabled:opacity-50"
													>
														<span
															className={`h-2 w-2 rounded-full ${
																project.published
																	? "bg-emerald-500"
																	: "bg-[#6E6E73]/50"
															}`}
															aria-hidden="true"
														/>
														<span>{project.published ? "Live" : "Draft"}</span>
													</button>

													<button
														type="button"
														onClick={() =>
															setConfirmDeleteSlug(
																isConfirming ? null : project.slug,
															)
														}
														aria-label={`Delete ${project.title}`}
														className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[#6E6E73] transition-colors hover:bg-[#DC2626]/10 hover:text-[#DC2626]"
													>
														<Trash2 className="h-4 w-4" aria-hidden="true" />
													</button>
												</div>
											</div>

											{isConfirming ? (
												<div className="mt-2 flex items-center justify-between gap-2 rounded-[12px] bg-[#DC2626]/10 px-3 py-2">
													<span className="text-[12px] font-medium text-[#DC2626]">
														Delete?
													</span>
													<div className="flex items-center gap-2">
														<button
															type="button"
															disabled={isDeleting}
															onClick={() => handleDelete(project.slug)}
															className="rounded-full bg-[#DC2626] px-3 py-1 text-[12px] font-medium text-white transition-colors hover:bg-[#DC2626]/80 disabled:opacity-50"
														>
															{isDeleting ? "Deleting…" : "Confirm"}
														</button>
														<button
															type="button"
															onClick={() => setConfirmDeleteSlug(null)}
															className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#111111] ring-1 ring-black/10 transition-colors hover:bg-black/5"
														>
															Cancel
														</button>
													</div>
												</div>
											) : null}
										</div>
									);
								})
							)}
						</div>
					</aside>

					{/* Right Column — Project Editor Card */}
					<section className="rounded-[24px] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.06] sm:p-8">
						<form ref={formRef} onSubmit={handleSave}>
							{/* Editor Header */}
							<div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-6">
								<div className="min-w-0">
									<h2 className="truncate text-[20px] font-semibold tracking-[-0.02em] text-[#111111]">
										{editingSlug ? (
											<>
												Edit ·{" "}
												<span className="font-plex text-[16px] font-normal text-[#6E6E73]">
													{editingSlug}
												</span>
											</>
										) : (
											"New project"
										)}
									</h2>
								</div>

								<div className="flex flex-wrap items-center gap-2">
									<button
										type="button"
										role="switch"
										aria-checked={form.published}
										onClick={() =>
											setForm((prev) => ({
												...prev,
												published: !prev.published,
											}))
										}
										className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors ${
											form.published
												? "bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20"
												: "bg-[#F5F5F7] text-[#6E6E73] ring-1 ring-black/[0.08]"
										}`}
									>
										<span
											className={`h-2 w-2 rounded-full ${
												form.published ? "bg-emerald-500" : "bg-[#6E6E73]/50"
											}`}
											aria-hidden="true"
										/>
										{form.published ? "Published" : "Draft"}
									</button>

									{editingSlug ? (
										<a
											href={`/projects/${encodeURIComponent(editingSlug)}`}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#111111] ring-1 ring-black/[0.06] transition-colors hover:bg-black/10"
										>
											Open live ↗
										</a>
									) : null}

									{editingSlug ? (
										confirmEditorDelete ? (
											<div className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#DC2626]/10 px-3">
												<span className="text-[12px] font-medium text-[#DC2626]">
													Delete?
												</span>
												<button
													type="button"
													disabled={deletingSlug === editingSlug}
													onClick={() => handleDelete(editingSlug)}
													className="rounded-full bg-[#DC2626] px-3 py-1 text-[12px] font-medium text-white transition-colors hover:bg-[#DC2626]/80 disabled:opacity-50"
												>
													{deletingSlug === editingSlug
														? "Deleting…"
														: "Confirm"}
												</button>
												<button
													type="button"
													onClick={() => setConfirmEditorDelete(false)}
													className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[#111111] ring-1 ring-black/10 transition-colors hover:bg-black/5"
												>
													Cancel
												</button>
											</div>
										) : (
											<button
												type="button"
												onClick={() => setConfirmEditorDelete(true)}
												className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#DC2626]/10 px-4 text-[14px] font-medium text-[#DC2626] transition-colors hover:bg-[#DC2626]/15"
											>
												<Trash2 className="h-4 w-4" aria-hidden="true" />
												Delete
											</button>
										)
									) : null}
								</div>
							</div>

							{/* Form Fields */}
							<div className="mt-6 space-y-6">
								{/* Row 1: Title + Slug */}
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<div>
										<label htmlFor="project-title" className={LABEL_CLASS}>
											Title *
										</label>
										<input
											ref={titleInputRef}
											id="project-title"
											type="text"
											required
											value={form.title}
											onChange={(event) =>
												handleTitleChange(event.target.value)
											}
											placeholder="AdaPenyu"
											className={`mt-2 ${INPUT_CLASS}`}
										/>
									</div>

									<div>
										<label htmlFor="project-slug" className={LABEL_CLASS}>
											Slug
										</label>
										<div className="mt-2 flex items-center rounded-[12px] bg-[#F5F5F7] pr-4 border border-transparent transition-colors focus-within:border-[#0071E3] focus-within:bg-white">
											<input
												id="project-slug"
												type="text"
												value={form.slug}
												onChange={(event) =>
													handleSlugChange(event.target.value)
												}
												placeholder="ada-penyu"
												className="w-full rounded-[12px] bg-transparent px-4 py-3 font-plex text-[14px] text-[#111111] placeholder:text-[#6E6E73] focus:outline-none"
											/>
											<span className="shrink-0 font-plex text-[12px] text-[#6E6E73]">
												.mdx
											</span>
										</div>
									</div>
								</div>

								{/* Row 2: Platform + Date + Status */}
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
									<div>
										<label htmlFor="project-platform" className={LABEL_CLASS}>
											Platform
										</label>
										<input
											id="project-platform"
											type="text"
											value={form.platform}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													platform: event.target.value,
												}))
											}
											placeholder="iOS · macOS"
											className={`mt-2 ${INPUT_CLASS}`}
										/>
									</div>

									<div>
										<label htmlFor="project-date" className={LABEL_CLASS}>
											Date
										</label>
										<input
											id="project-date"
											type="text"
											value={form.date}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													date: event.target.value,
												}))
											}
											placeholder="YYYY-MM-DD"
											className={`mt-2 ${INPUT_CLASS}`}
										/>
									</div>

									<div>
										<label htmlFor="project-status" className={LABEL_CLASS}>
											Status
										</label>
										<select
											id="project-status"
											value={form.status}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													status: event.target.value as ProjectStatus,
												}))
											}
											className={`mt-2 ${INPUT_CLASS}`}
										>
											{PROJECT_STATUSES.map((statusOption) => (
												<option key={statusOption} value={statusOption}>
													{statusOption}
												</option>
											))}
										</select>
									</div>
								</div>

								{/* Row 3: Teaser + Description */}
								<div className="space-y-4">
									<div>
										<label htmlFor="project-teaser" className={LABEL_CLASS}>
											Teaser
										</label>
										<input
											id="project-teaser"
											type="text"
											value={form.teaser}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													teaser: event.target.value,
												}))
											}
											placeholder="Short 1-line summary for cards"
											className={`mt-2 ${INPUT_CLASS}`}
										/>
									</div>

									<div>
										<label
											htmlFor="project-description"
											className={LABEL_CLASS}
										>
											Description *
										</label>
										<textarea
											id="project-description"
											rows={2}
											required
											value={form.description}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													description: event.target.value,
												}))
											}
											placeholder="Concise summary of what the project does"
											className={`mt-2 resize-y ${INPUT_CLASS}`}
										/>
									</div>
								</div>

								{/* Row 4: Cover Image + Upload + Live 16:10 Preview */}
								<div className="space-y-3">
									<label htmlFor="project-image" className={LABEL_CLASS}>
										Cover image
									</label>
									<div className="flex flex-col gap-2 sm:flex-row sm:items-center">
										<input
											id="project-image"
											type="text"
											value={form.image}
											onChange={(event) =>
												handleImageChange(event.target.value)
											}
											placeholder="/images/projects/..."
											className={`flex-1 ${INPUT_CLASS}`}
										/>
										<input
											ref={fileInputRef}
											type="file"
											accept=".png,.jpg,.jpeg,.webp,.gif,.svg,image/*"
											onChange={handleUploadImage}
											className="hidden"
										/>
										<button
											type="button"
											disabled={uploading}
											onClick={() => fileInputRef.current?.click()}
											className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[12px] bg-[#111111] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#111111]/80 disabled:opacity-50"
										>
											<Upload className="h-4 w-4" aria-hidden="true" />
											{uploading ? "Uploading…" : "Upload image"}
										</button>
									</div>

									{imagePreviewSrc ? (
										<div className="flex flex-col gap-2">
											<div className="relative aspect-[16/10] w-full max-w-[360px] overflow-hidden rounded-[16px] bg-[#F5F5F7] ring-1 ring-black/[0.06]">
												{!previewBroken ? (
													<img
														src={imagePreviewSrc}
														alt={form.title || "Project cover preview"}
														onError={() => setPreviewBroken(true)}
														className="h-full w-full object-cover"
													/>
												) : (
													<div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-[12px] text-[#6E6E73]">
														<ImageIcon className="h-6 w-6" aria-hidden="true" />
														<span>Preview unavailable for this path</span>
													</div>
												)}
											</div>
										</div>
									) : null}
								</div>

								{/* Row 5: Website URL + GitHub Repository */}
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<div>
										<label htmlFor="project-url" className={LABEL_CLASS}>
											Website URL
										</label>
										<input
											id="project-url"
											type="text"
											value={form.url}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													url: event.target.value,
												}))
											}
											placeholder="https://..."
											className={`mt-2 ${INPUT_CLASS}`}
										/>
									</div>

									<div>
										<label htmlFor="project-repository" className={LABEL_CLASS}>
											GitHub Repository
										</label>
										<input
											id="project-repository"
											type="text"
											value={form.repository}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													repository: event.target.value,
												}))
											}
											placeholder="gungfebrian/project-repo"
											className={`mt-2 ${INPUT_CLASS}`}
										/>
									</div>
								</div>

								{/* Row 6: Tags */}
								<div>
									<label htmlFor="project-tags" className={LABEL_CLASS}>
										Tags
									</label>
									<input
										id="project-tags"
										type="text"
										value={form.tagsText}
										onChange={(event) =>
											setForm((prev) => ({
												...prev,
												tagsText: event.target.value,
											}))
										}
										placeholder="iOS, Swift, SwiftUI, Core ML"
										className={`mt-2 ${INPUT_CLASS}`}
									/>
								</div>

								{/* Row 7: Highlights */}
								<div>
									<div className="flex items-center justify-between gap-2">
										<label htmlFor="project-highlights" className={LABEL_CLASS}>
											Highlights
										</label>
										<span className="text-[12px] text-[#6E6E73]">
											One bullet per line
										</span>
									</div>
									<textarea
										id="project-highlights"
										rows={4}
										value={form.highlightsText}
										onChange={(event) =>
											setForm((prev) => ({
												...prev,
												highlightsText: event.target.value,
											}))
										}
										placeholder="Shipped to TestFlight with 60 FPS on-device inference"
										className={`mt-2 resize-y ${INPUT_CLASS}`}
									/>
								</div>

								{/* Row 8: Extra links + Press */}
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<div>
										<div className="flex items-center justify-between gap-2">
											<label htmlFor="project-links" className={LABEL_CLASS}>
												Extra links
											</label>
											<span className="text-[12px] text-[#6E6E73]">
												Label|https://...
											</span>
										</div>
										<textarea
											id="project-links"
											rows={3}
											value={form.linksText}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													linksText: event.target.value,
												}))
											}
											placeholder="Website|https://example.com"
											className={`mt-2 resize-y ${INPUT_CLASS}`}
										/>
									</div>

									<div>
										<div className="flex items-center justify-between gap-2">
											<label htmlFor="project-press" className={LABEL_CLASS}>
												Press
											</label>
											<span className="text-[12px] text-[#6E6E73]">
												Outlet|Headline|https://...
											</span>
										</div>
										<textarea
											id="project-press"
											rows={3}
											value={form.pressText}
											onChange={(event) =>
												setForm((prev) => ({
													...prev,
													pressText: event.target.value,
												}))
											}
											placeholder="Outlet|Article title|https://..."
											className={`mt-2 resize-y ${INPUT_CLASS}`}
										/>
									</div>
								</div>

								{/* Row 9: Content (MDX / Markdown) */}
								<div>
									<label htmlFor="project-body" className={LABEL_CLASS}>
										Content (MDX / Markdown)
									</label>
									<textarea
										id="project-body"
										rows={10}
										value={form.body}
										onChange={(event) =>
											setForm((prev) => ({
												...prev,
												body: event.target.value,
											}))
										}
										placeholder="# Project overview&#10;&#10;Write markdown or MDX content here..."
										className={`mt-2 min-h-[200px] resize-y font-plex leading-relaxed ${INPUT_CLASS}`}
									/>
								</div>
							</div>

							{/* Footer Bar */}
							<div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6">
								<div className="min-w-0 flex-1">
									{toast ? (
										<div
											role={toast.kind === "error" ? "alert" : "status"}
											className={`inline-flex items-center gap-2 rounded-[12px] px-3 py-2 text-[14px] font-medium ${
												toast.kind === "success"
													? "bg-emerald-500/10 text-emerald-700"
													: "bg-[#DC2626]/10 text-[#DC2626]"
											}`}
										>
											{toast.kind === "success" ? (
												<Check
													className="h-4 w-4 shrink-0"
													aria-hidden="true"
												/>
											) : null}
											<span className="break-words">{toast.message}</span>
										</div>
									) : (
										<span className="text-[12px] text-[#6E6E73]">
											{isDirty ? "Unsaved changes" : "Ready"}
										</span>
									)}
								</div>

								<div className="flex items-center gap-2">
									<button
										type="button"
										disabled={!isDirty || saving}
										onClick={handleReset}
										className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#111111] transition-colors hover:bg-black/10 disabled:opacity-50"
									>
										Reset
									</button>
									<button
										type="submit"
										disabled={saving}
										className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0071E3] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#0077ED] disabled:opacity-50"
									>
										{saving ? "Saving…" : "Save Project"}
									</button>
								</div>
							</div>
						</form>
					</section>
				</div>
			</main>
		</div>
	);
}
