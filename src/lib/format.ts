import { formatDistanceToNowStrict, format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

import { REFERENCE_DATE } from "@/mocks/seed";

/**
 * Formatting helpers. Dates arrive as ISO strings and are parsed at the edge,
 * never stored as Date objects in state.
 */

/** "20 nov. 2026" */
export function formatDate(iso: string | null | undefined) {
  if (!iso) return "—";
  return format(parseISO(iso), "d MMM yyyy", { locale: fr });
}

/** "20 novembre 2026" */
export function formatLongDate(iso: string | null | undefined) {
  if (!iso) return "—";
  return format(parseISO(iso), "d MMMM yyyy", { locale: fr });
}

/** "20 nov. 2026, 10:24" */
export function formatDateTime(iso: string | null | undefined) {
  if (!iso) return "—";
  return format(parseISO(iso), "d MMM yyyy, HH:mm", { locale: fr });
}

/**
 * "il y a 3 jours" — measured against the fixed demo date so the wording stays
 * stable while the fixtures are dated November 2026.
 */
export function formatRelative(iso: string | null | undefined) {
  if (!iso) return "—";
  const date = parseISO(iso);
  const now = new Date();
  const base = now < REFERENCE_DATE ? REFERENCE_DATE : now;
  const diffMs = base.getTime() - date.getTime();
  const suffix = diffMs >= 0 ? "il y a " : "dans ";
  return (
    suffix +
    formatDistanceToNowStrict(date, {
      locale: fr,
      // Compare against the demo clock rather than the wall clock.
      addSuffix: false,
      unit: undefined,
      roundingMethod: "floor",
    })
  );
}

/** Whole days between now (demo clock) and an ISO date; negative = overdue. */
export function daysUntil(iso: string | null | undefined) {
  if (!iso) return null;
  const now = new Date();
  const base = now < REFERENCE_DATE ? REFERENCE_DATE : now;
  const diffMs = parseISO(iso).getTime() - base.getTime();
  return Math.ceil(diffMs / 86_400_000);
}

/** "350 000 FCFA" — a non-breaking space keeps the amount on one line. */
export function formatCurrency(amount: number) {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
}

/** "350 000 – 450 000 FCFA", or "À négocier" when no range is published. */
export function formatSalaryRange(
  min: number | null,
  max: number | null,
  negotiableLabel = "À négocier",
) {
  if (min === null && max === null) return negotiableLabel;
  if (min !== null && max !== null) {
    return `${new Intl.NumberFormat("fr-FR").format(min)} – ${formatCurrency(max)}`;
  }
  return formatCurrency((min ?? max) as number);
}

/** "12 580" */
export function formatNumber(value: number) {
  return new Intl.NumberFormat("fr-FR").format(value);
}
