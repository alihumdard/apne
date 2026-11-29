"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

import { DEFAULT_PER_PAGE, type ListParams } from "@/lib/api/types";

/**
 * Keeps list state in the URL so a filtered view can be bookmarked and shared,
 * and so browser back/forward work. Every list screen uses this instead of
 * local state.
 *
 * Reserved keys are page/per_page/sort/search; anything else is a filter and
 * is serialised as `filter[key]=value`, matching the API contract.
 */
const RESERVED = new Set(["page", "per_page", "sort", "search"]);

export function useListParams(defaults?: Partial<ListParams>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Callers pass an object literal, whose identity changes every render. Only
  // the values matter, so memoise on those to keep `params` stable.
  const defaultPerPage = defaults?.per_page ?? DEFAULT_PER_PAGE;
  const defaultSort = defaults?.sort;
  const defaultFilter = defaults?.filter;
  const defaultFilterKey = JSON.stringify(defaultFilter ?? {});

  const params = useMemo<ListParams>(() => {
    const filter: Record<string, string> = {};
    for (const [key, value] of searchParams.entries()) {
      if (RESERVED.has(key) || !value) continue;
      const match = key.match(/^filter\[(.+)\]$/);
      filter[match ? match[1] : key] = value;
    }

    return {
      page: Number(searchParams.get("page")) || 1,
      per_page: Number(searchParams.get("per_page")) || defaultPerPage,
      sort: searchParams.get("sort") ?? defaultSort ?? undefined,
      search: searchParams.get("search") ?? undefined,
      filter: { ...defaultFilter, ...filter },
    };
    // defaultFilterKey stands in for defaultFilter, which is a new object each
    // render; eslint cannot see that the key covers it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, defaultPerPage, defaultSort, defaultFilterKey]);

  const setParams = useCallback(
    (next: Partial<ListParams>) => {
      const merged: ListParams = { ...params, ...next };

      // Any change other than paging returns to the first page, otherwise a
      // new filter can land the user on an out-of-range page.
      if (next.page === undefined) merged.page = 1;

      const query = new URLSearchParams();
      if (merged.page && merged.page > 1) query.set("page", String(merged.page));
      // Compare against the caller's default, not the global one: a screen
      // using per_page 8 would otherwise drop it from the URL and silently
      // reset to 10 on the next filter change.
      if (merged.per_page && merged.per_page !== defaultPerPage) {
        query.set("per_page", String(merged.per_page));
      }
      if (merged.sort) query.set("sort", merged.sort);
      if (merged.search) query.set("search", merged.search);
      for (const [key, value] of Object.entries(merged.filter ?? {})) {
        if (value !== undefined && value !== "") {
          query.set(`filter[${key}]`, String(value));
        }
      }

      const queryString = query.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [params, pathname, router, defaultPerPage],
  );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  return { params, setParams, resetFilters };
}
