import {
  DEFAULT_PER_PAGE,
  parseSort,
  type ListParams,
  type Paginated,
} from "@/lib/api/types";

/**
 * Shapes an in-memory array into the same envelope Laravel's `paginate()`
 * returns, so screens never learn they are talking to fixtures.
 */
export function paginate<T>(
  rows: readonly T[],
  params: ListParams,
  path: string,
): Paginated<T> {
  const perPage = params.per_page ?? DEFAULT_PER_PAGE;
  const total = rows.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, params.page ?? 1), lastPage);

  const start = (currentPage - 1) * perPage;
  const data = rows.slice(start, start + perPage);

  const pageUrl = (page: number) => `${path}?page=${page}`;

  return {
    data,
    links: {
      first: pageUrl(1),
      last: pageUrl(lastPage),
      prev: currentPage > 1 ? pageUrl(currentPage - 1) : null,
      next: currentPage < lastPage ? pageUrl(currentPage + 1) : null,
    },
    meta: {
      current_page: currentPage,
      from: total === 0 ? null : start + 1,
      last_page: lastPage,
      path,
      per_page: perPage,
      to: total === 0 ? null : Math.min(start + perPage, total),
      total,
    },
  };
}

/** Case- and accent-insensitive match, so "telecom" finds "Télécom". */
export function matchesSearch(haystack: string[], needle?: string) {
  if (!needle) return true;
  const normalise = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
  const term = normalise(needle);
  return haystack.some((value) => normalise(value).includes(term));
}

/** Sort by the API's `sort` convention ("-field" means descending). */
export function applySort<T>(
  rows: T[],
  sort: string | undefined,
  accessors: Record<string, (row: T) => string | number | null>,
) {
  const parsed = parseSort(sort);
  if (!parsed) return rows;

  const accessor = accessors[parsed.field];
  if (!accessor) return rows;

  return [...rows].sort((a, b) => {
    const left = accessor(a);
    const right = accessor(b);

    // Nulls last, whichever direction is requested.
    if (left === null) return 1;
    if (right === null) return -1;

    const comparison =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right), "fr");

    return parsed.desc ? -comparison : comparison;
  });
}

/** Tally values for the facet counts beside S01's filters. */
export function countBy<T>(rows: readonly T[], key: (row: T) => string) {
  return rows.reduce<Record<string, number>>((counts, row) => {
    const value = key(row);
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}
