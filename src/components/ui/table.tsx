import type {
  HTMLAttributes,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

/**
 * Styled table elements. `DataTable` composes these; screens should use that
 * rather than building tables by hand, so sorting, pagination, loading and
 * empty states stay consistent.
 */
export function Table({
  className,
  ...props
}: HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        className={cn("w-full border-collapse text-sm", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn("border-b border-border bg-canvas", className)}
      {...props}
    />
  );
}

export function TableBody({
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={className} {...props} />;
}

export function TableRow({
  className,
  ...props
}: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        // The bar under the pointer, in the lighter weight the selected
        // row carries at full strength: the fill alone did not say
        // which row the pointer was on.
        "border-b border-border-subtle transition-colors last:border-0",
        "hover:bg-canvas hover:shadow-[inset_4px_0_0_0_var(--color-primary)]",
        className,
      )}
      {...props}
    />
  );
}

/**
 * How a table marks the row whose detail is on screen.
 *
 * A fill alone was barely a tint over the page's grey; the bar down the
 * left edge is what the eye lands on when scanning a column of names.
 * Shared so a table built by hand marks it as DataTable does.
 */
export const SELECTED_ROW =
  "bg-primary/20 shadow-[inset_4px_0_0_0_var(--color-primary)] hover:bg-primary/20";

export function TableHead({
  className,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      scope="col"
      className={cn(
        "px-4 py-3 text-left text-[0.7rem] font-bold tracking-wide whitespace-nowrap text-muted-foreground uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({
  className,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td
      className={cn("px-4 py-2.5 align-middle text-foreground", className)}
      {...props}
    />
  );
}
