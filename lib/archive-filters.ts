export const DISCIPLINE_FILTERS = [
	"All",
	"iOS & macOS",
	"Computer Vision",
	"Robotics",
	"Embedded Systems",
] as const;
export type DisciplineFilter = (typeof DISCIPLINE_FILTERS)[number];

export function readArchiveFilters(search: string) {
	const params = new URLSearchParams(search);
	const requestedDiscipline = params.get("discipline")?.trim().toLowerCase();
	return {
		query: params.get("q") ?? "",
		discipline:
			DISCIPLINE_FILTERS.find(
				(option) => option.toLowerCase() === requestedDiscipline,
			) ?? "All",
	};
}

export function archiveFilterUrl(
	href: string,
	query: string,
	discipline: DisciplineFilter,
) {
	const url = new URL(href);
	if (query.trim()) url.searchParams.set("q", query.trim());
	else url.searchParams.delete("q");
	if (discipline !== "All") url.searchParams.set("discipline", discipline);
	else url.searchParams.delete("discipline");
	return `${url.pathname}${url.search}${url.hash}`;
}
