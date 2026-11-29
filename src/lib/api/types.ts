/**
 * Transport contract. These shapes mirror Laravel exactly so that swapping the
 * mock transport for the real `/api/v1` backend needs no remapping layer.
 */

/** Laravel `paginate()` response. */
export type Paginated<T> = {
  data: T[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    path: string;
    per_page: number;
    to: number | null;
    total: number;
  };
};

/** Laravel `JsonResource` single-record response. */
export type Resource<T> = { data: T };

export type FilterValue = string | number | boolean | undefined;

/**
 * List query parameters.
 *
 * `sort` uses the JSON:API convention a Laravel API typically exposes:
 * "created_at" ascending, "-created_at" descending. That maps onto TanStack
 * Table's SortingState with a trivial adapter.
 */
export type ListParams = {
  page?: number;
  per_page?: number;
  sort?: string;
  search?: string;
  filter?: Record<string, FilterValue>;
};

/** Laravel 422 validation error body. Maps onto react-hook-form `setError`. */
export type ApiErrorBody = {
  message: string;
  errors?: Record<string, string[]>;
};

export const DEFAULT_PER_PAGE = 10;

/** Serialise ListParams into the query string Laravel expects. */
export function toQueryString(params?: ListParams): string {
  if (!params) return "";
  const search = new URLSearchParams();

  if (params.page != null) search.set("page", String(params.page));
  if (params.per_page != null) search.set("per_page", String(params.per_page));
  if (params.sort) search.set("sort", params.sort);
  if (params.search) search.set("search", params.search);

  for (const [key, value] of Object.entries(params.filter ?? {})) {
    if (value !== undefined && value !== "") {
      search.set(`filter[${key}]`, String(value));
    }
  }

  const queryString = search.toString();
  return queryString ? `?${queryString}` : "";
}

/** Parse "-created_at" into a field plus direction. */
export function parseSort(sort?: string) {
  if (!sort) return null;
  const desc = sort.startsWith("-");
  return { field: desc ? sort.slice(1) : sort, desc };
}
