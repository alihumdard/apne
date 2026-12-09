"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * The page numbers to offer, with gaps where the run is too long to list.
 *
 * Always shows the first and last page, and a window around the current
 * one, so a reader can reach either end of a long list in one click
 * instead of stepping through it.
 */
function pageItems(current: number, last: number): (number | "gap")[] {
  if (last <= 7) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  const window = new Set([1, last, current, current - 1, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((page) => window.add(page));
  if (current >= last - 2) [last - 3, last - 2, last - 1].forEach((p) => window.add(p));

  const pages = [...window]
    .filter((page) => page >= 1 && page <= last)
    .sort((a, b) => a - b);

  return pages.flatMap((page, index) =>
    index > 0 && page - pages[index - 1] > 1 ? ["gap" as const, page] : [page],
  );
}

/** Shared footer for every paged table, so they all page the same way. */
export function Pagination({
  page,
  lastPage,
  from,
  to,
  total,
  onPageChange,
  className,
}: {
  page: number;
  lastPage: number;
  from: number;
  to: number;
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  const t = useTranslations();

  if (total === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-4 py-3",
        className,
      )}
    >
      <p className="text-xs text-muted-foreground">
        {t("table.showing", { from, to, total })}
      </p>

      <nav aria-label={t("table.pagination")} className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label={t("table.previousPage")}
        >
          <ChevronLeft aria-hidden="true" />
          <span className="hidden sm:inline">{t("common.previous")}</span>
        </Button>

        <ul className="flex items-center gap-1">
          {pageItems(page, lastPage).map((item, index) =>
            item === "gap" ? (
              <li
                key={`gap-${index}`}
                aria-hidden="true"
                className="px-1 text-xs text-muted-foreground"
              >
                …
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  aria-current={item === page ? "page" : undefined}
                  aria-label={t("table.goToPage", { page: item })}
                  onClick={() => onPageChange(item)}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-md border text-xs font-semibold transition-colors",
                    "focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                    item === page
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border-subtle text-foreground hover:bg-canvas",
                  )}
                >
                  {item}
                </button>
              </li>
            ),
          )}
        </ul>

        <Button
          variant="ghost"
          size="sm"
          disabled={page >= lastPage}
          onClick={() => onPageChange(page + 1)}
          aria-label={t("table.nextPage")}
        >
          <span className="hidden sm:inline">{t("common.next")}</span>
          <ChevronRight aria-hidden="true" />
        </Button>
      </nav>
    </div>
  );
}
