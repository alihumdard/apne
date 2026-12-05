import { ArrowRight, Briefcase, CalendarDays, MapPin } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { formatDate, formatSalaryRange } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { JobOffer } from "@/types/offers";

/**
 * Offer card used on the public list (S01), in "similar offers" (S02) and
 * later for the job seeker's recommended offers, where `badge` carries the
 * match score.
 */
export function OfferCard({
  offer,
  badge,
  action,
  className,
}: {
  offer: JobOffer;
  badge?: React.ReactNode;
  /** Rendered at the foot of the card, where a seeker can apply. */
  action?: React.ReactNode;
  className?: string;
}) {
  const t = useTranslations();

  return (
    <article
      className={cn(
        "group relative flex gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition-shadow hover:shadow-md",
        className,
      )}
    >
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
        aria-hidden="true"
      >
        <Briefcase className="size-5" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-primary-dark">
            {/* Stretched link keeps the whole card clickable with one tab stop. */}
            <Link
              href={`/offres/${offer.id}`}
              className="rounded-sm after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              {offer.intitule}
            </Link>
          </h3>
          {badge}
        </div>

        <p className="mt-0.5 truncate text-sm text-muted-foreground">
          {offer.employeur.raison_sociale}
        </p>

        <dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">{t("offers.location")}</dt>
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <dd>{offer.lieu}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">{t("offers.contractType")}</dt>
            <Briefcase className="size-3.5 shrink-0" aria-hidden="true" />
            <dd>{t(`contractTypes.${offer.type_contrat}`)}</dd>
          </div>
          {offer.date_publication ? (
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">{t("offers.publishedOn", { date: "" })}</dt>
              <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
              <dd>{formatDate(offer.date_publication)}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
          <Badge tone="primary">
            {formatSalaryRange(
              offer.salaire_min,
              offer.salaire_max,
              t("offers.negotiable"),
            )}
          </Badge>
          {action ? (
            // Above the stretched link, so the action is clickable rather
            // than swallowed by the card-wide anchor behind it.
            <span className="relative z-10">{action}</span>
          ) : (
            <span className="flex items-center gap-1 text-xs font-bold text-primary transition-colors group-hover:text-primary-dark">
              {t("offers.viewOffer")}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
