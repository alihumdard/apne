"use client";

import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ListParams, Paginated } from "@/lib/api/types";
import { parseSort } from "@/lib/api/types";
import { Pagination } from "@/components/shared/Pagination";
import { cn } from "@/lib/utils";

export type Column<T> = {
  /** Unique key; also the API sort field when `sortable` is set. */
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  sortable?: boolean;
  /** Extra classes for both the header and body cells (width, alignment). */
  className?: string;
  headerClassName?: string;
};

type DataTableProps<T> = {
  columns: readonly Column<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  meta?: Paginated<T>["meta"];
  params: ListParams;
  onParamsChange: (next: Partial<ListParams>) => void;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  onRowClick?: (row: T) => void;
  /** Marks the selected row, e.g. when a detail panel is open beside it. */
  selectedKey?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
};

/**
 * Shared table for every list screen: sorting, pagination, loading, empty and
 * error states in one place.
 *
 * Sort state lives in the URL (`sort=-created_at`) rather than in the
 * component, so a sorted view is shareable and matches what the API receives.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  meta,
  params,
  onParamsChange,
  isLoading = false,
  isError = false,
  onRetry,
  onRowClick,
  selectedKey,
  emptyTitle,
  emptyDescription,
  className,
}: DataTableProps<T>) {
  const t = useTranslations();
  const sort = parseSort(params.sort);

  const toggleSort = (key: string) => {
    if (sort?.field === key && !sort.desc) onParamsChange({ sort: `-${key}` });
    else if (sort?.field === key && sort.desc)
      onParamsChange({ sort: undefined });
    else onParamsChange({ sort: key });
  };

  const page = meta?.current_page ?? params.page ?? 1;
  const lastPage = meta?.last_page ?? 1;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border-subtle bg-surface",
        className,
      )}
    >
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-canvas">
            {columns.map((column) => {
              const isSorted = sort?.field === column.key;
              const SortIcon = !isSorted
                ? ArrowUpDown
                : sort.desc
                  ? ArrowDown
                  : ArrowUp;

              return (
                <TableHead
                  key={column.key}
                  className={cn(column.className, column.headerClassName)}
                  aria-sort={
                    isSorted
                      ? sort.desc
                        ? "descending"
                        : "ascending"
                      : undefined
                  }
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className="inline-flex items-center gap-1.5 rounded-sm font-bold hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      aria-label={
                        isSorted && !sort.desc
                          ? t("table.sortDescending")
                          : t("table.sortAscending")
                      }
                    >
                      {column.header}
                      <SortIcon
                        className={cn(
                          "size-3.5",
                          isSorted ? "text-primary" : "opacity-50",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    column.header
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading
            ? Array.from({ length: params.per_page ?? 10 }).map((_, index) => (
                <TableRow key={`skeleton-${index}`}>
                  {columns.map((column) => (
                    <TableCell key={column.key} className={column.className}>
                      <Skeleton className="h-4 w-full max-w-32" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : rows.map((row) => {
                const key = rowKey(row);
                const isSelected = key === selectedKey;
                return (
                  <TableRow
                    key={key}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn(
                      onRowClick && "cursor-pointer",
                      // A deeper fill than primary-subtle, which on the
                      // page's grey was barely a tint, plus a bar down
                      // the left edge: scanning a long list, the bar is
                      // what finds the open row, not the fill.
                      isSelected &&
                        "bg-primary/12 shadow-[inset_3px_0_0_0_var(--color-primary)] hover:bg-primary/12",
                    )}
                    aria-selected={onRowClick ? isSelected : undefined}
                  >
                    {columns.map((column) => (
                      <TableCell key={column.key} className={column.className}>
                        {column.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
        </TableBody>
      </Table>

      {!isLoading && isError ? (
        <EmptyState
          tone="danger"
          icon={AlertTriangle}
          title={t("table.error")}
          action={
            onRetry ? (
              <Button variant="outline" size="sm" onClick={onRetry}>
                {t("table.retry")}
              </Button>
            ) : undefined
          }
        />
      ) : null}

      {!isLoading && !isError && rows.length === 0 ? (
        <EmptyState
          title={emptyTitle ?? t("table.noResults")}
          description={emptyDescription ?? t("table.noResultsHint")}
        />
      ) : null}

      {meta ? (
        <Pagination
          page={page}
          lastPage={lastPage}
          from={meta.from ?? 0}
          to={meta.to ?? 0}
          total={meta.total}
          onPageChange={(next) => onParamsChange({ page: next })}
        />
      ) : null}
    </div>
  );
}
