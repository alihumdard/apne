import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * One labelled fact in a detail panel.
 *
 * The label carries the weight, not the value. The label is what the
 * eye looks for — "where does it say the phone number?" — and the value
 * is read once found. Written the other way round, every value on a
 * card is bold and larger than its own label, so nothing stands out and
 * the panel reads as a block rather than a list of facts.
 *
 * Eleven panels had each written this out and the copies had drifted:
 * some right-aligned, some stacked, three different weights.
 */
export function FactRow({
  label,
  value,
  children,
  layout = "stacked",
  className,
}: {
  label: string;
  /** The value, when it is plain text; use `children` for anything else. */
  value?: ReactNode;
  children?: ReactNode;
  /**
   * "stacked" puts the value under its label, which is what a card the
   * full width of a page wants. "inline" sets them on one line with the
   * value against the right edge, for a narrow column where three
   * stacked facts would be three times as tall.
   */
  layout?: "stacked" | "inline" | "inline-narrow";
  className?: string;
}) {
  // A fact with nothing in it reads as a label whose value failed to
  // load. An em dash says plainly that there is none — an offer filed
  // without a location, a seeker who gave no telephone.
  const given = children ?? value;
  const content =
    given === undefined || given === null || given === "" ? "—" : given;

  if (layout === "inline") {
    return (
      <div
        className={cn("flex items-center justify-between gap-3 py-2", className)}
      >
        <dt className="text-sm font-semibold text-muted-foreground">{label}</dt>
        <dd className="min-w-0 text-right text-sm text-foreground">
          {content}
        </dd>
      </div>
    );
  }

  if (layout === "inline-narrow") {
    // Stacked where there is width, inline only once the column is too
    // narrow for three stacked facts — the validation queue's panel,
    // which is a full-width card below 2xl and a sidebar above it.
    return (
      <div
        className={cn(
          "min-w-0 2xl:flex 2xl:items-center 2xl:justify-between 2xl:gap-3 2xl:py-2",
          className,
        )}
      >
        <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase 2xl:text-sm 2xl:normal-case 2xl:tracking-normal">
          {label}
        </dt>
        <dd className="mt-0.5 min-w-0 text-sm text-foreground 2xl:mt-0 2xl:text-right">
          {content}
        </dd>
      </div>
    );
  }

  return (
    <div className={cn("min-w-0", className)}>
      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-foreground">{content}</dd>
    </div>
  );
}
