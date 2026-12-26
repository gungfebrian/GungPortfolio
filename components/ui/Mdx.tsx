// @ts-nocheck
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useMDXComponent } from "next-contentlayer/hooks";

function clsx(...args: Array<string | false | null | undefined>) {
	return args.filter(Boolean).join(" ");
}

// Custom YouTube Component
function YouTube({ id }: { id: string }) {
	return (
		<div className="relative w-full my-8 overflow-hidden rounded-xl border border-zinc-800 shadow-2xl aspect-video">
			<iframe
				src={`https://www.youtube.com/embed/${id}`}
				title="YouTube video player"
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowFullScreen
				className="absolute top-0 left-0 w-full h-full"
			/>
		</div>
	);
}

const components = {
	h1: ({ className, ...props }) => (
		<h1
			className={clsx(
				"mt-2 scroll-m-20 text-4xl font-bold tracking-tight text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h2: ({ className, ...props }) => (
		<h2
			className={clsx(
				"mt-10 scroll-m-20 border-b border-b-zinc-800 pb-1 text-3xl font-semibold tracking-tight first:mt-0 text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h3: ({ className, ...props }) => (
		<h3
			className={clsx(
				"mt-8 scroll-m-20 text-2xl font-semibold tracking-tight text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h4: ({ className, ...props }) => (
		<h4
			className={clsx(
				"mt-8 scroll-m-20 text-xl font-semibold tracking-tight text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h5: ({ className, ...props }) => (
		<h5
			className={clsx(
				"mt-8 scroll-m-20 text-lg font-semibold tracking-tight text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	h6: ({ className, ...props }) => (
		<h6
			className={clsx(
				"mt-8 scroll-m-20 text-base font-semibold tracking-tight text-zinc-100",
				className,
			)}
			{...props}
		/>
	),
	a: ({ className, ...props }) => (
		<Link
			className={clsx(
				"font-medium text-white underline underline-offset-4 hover:text-zinc-300",
				className,
			)}
			{...props}
		/>
	),
	p: ({ className, ...props }) => (
		<p
			className={clsx(
				"leading-7 [&:not(:first-child)]:mt-6 text-zinc-400",
				className,
			)}
			{...props}
		/>
	),
	// Added specific color for bold text so it isn't black
	strong: ({ className, ...props }) => (
		<strong className={clsx("font-bold text-zinc-100", className)} {...props} />
	),
	ul: ({ className, ...props }) => (
		<ul
			className={clsx("my-6 ml-6 list-disc text-zinc-400", className)}
			{...props}
		/>
	),
	ol: ({ className, ...props }) => (
		<ol
			className={clsx("my-6 ml-6 list-decimal text-zinc-400", className)}
			{...props}
		/>
	),
	li: ({ className, ...props }) => (
		<li className={clsx("mt-2 text-zinc-400", className)} {...props} />
	),
	blockquote: ({ className, ...props }) => (
		<blockquote
			className={clsx(
				"my-6 rounded-r-2xl border-l-2 border-black/20 bg-[#F5F5F7] px-5 py-4 text-[15px] leading-[1.7] text-[#3F3F46] dark:border-white/25 dark:bg-[#141416] dark:text-[#D4D4D8]",
				className,
			)}
			{...props}
		/>
	),
	img: ({
		className,
		alt = "",
		loading = "lazy",
		decoding = "async",
		...props
	}: React.ImgHTMLAttributes<HTMLImageElement>) => (
		<span className="mdx-figure my-6 block">
			<span className="mdx-figure-frame block overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F5F5F7] dark:border-white/10 dark:bg-[#141416]">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					{...props}
					className={clsx(
						"mx-auto block h-auto max-h-[600px] w-full object-contain",
						className,
					)}
					alt={alt}
					loading={loading}
					decoding={decoding}
				/>
			</span>
			{alt ? (
				<span className="mdx-figure-caption mt-2.5 block text-center text-[12px] font-medium leading-[1.5] text-[#666666] dark:text-[#9E9E9E]">
					{alt}
				</span>
			) : null}
		</span>
	),
	hr: ({ ...props }) => (
		<hr className="my-4 border-zinc-800 md:my-8" {...props} />
	),
	table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
		<div className="mdx-table-wrap my-6 w-full overflow-x-auto rounded-2xl border border-black/[0.06] bg-white dark:border-white/10 dark:bg-[#111113]">
			<table
				className={clsx(
					"w-full min-w-[460px] border-collapse text-left text-[13.5px] tabular-nums",
					className,
				)}
				{...props}
			/>
		</div>
	),
	tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
		<tr
			className={clsx(
				"m-0 border-t border-black/[0.06] p-0 transition-colors dark:border-white/10",
				className,
			)}
			{...props}
		/>
	),
	th: ({ className, ...props }) => (
		<th
			className={clsx(
				"border-b border-black/[0.08] bg-[#F5F5F7] px-4 py-3 text-left font-semibold text-[#121212] dark:border-white/10 dark:bg-[#1A1A1E] dark:text-white [&[align=center]]:text-center [&[align=right]]:text-right",
				className,
			)}
			{...props}
		/>
	),
	td: ({ className, ...props }) => (
		<td
			className={clsx(
				"px-4 py-3 align-top text-left text-[#3F3F46] dark:text-[#D4D4D8] [&[align=center]]:text-center [&[align=right]]:text-right",
				className,
			)}
			{...props}
		/>
	),
	pre: ({ className, ...props }) => (
		<pre
			className={clsx(
				"mt-6 mb-4 overflow-x-auto rounded-xl bg-zinc-950 border border-zinc-800 py-4",
				className,
			)}
			{...props}
		/>
	),
	code: ({ className, ...props }) => (
		<code
			className={clsx(
				"relative rounded border border-zinc-700 bg-zinc-900 py-[0.2rem] px-[0.3rem] font-mono text-sm text-zinc-300",
				className,
			)}
			{...props}
		/>
	),
	Image,
	YouTube,
};

interface MdxProps {
	code: string;
}

export function Mdx({ code }: MdxProps) {
	const Component = useMDXComponent(code);

	return (
		<div className="mdx">
			<Component components={components} />
		</div>
	);
}
