import { ArrowRight, Briefcase, CalendarDays, MapPin } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { formatDate, formatSalaryRange } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { JobOffer } from "@/types/offers";

/**
 * Offer card used on the public list (S01), in "similar offers" (S02) and
 * for the job seeker's recommended offers, where `badge` carries the match
 * score and `action` the apply button.
 *
 * The card sits on a white page, so a hairline border alone left it
 * invisible: it carries a soft shadow, a tinted foot and an accent rule
 * that appears on hover.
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
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_20px_-14px_rgba(0,0,0,0.18)]",
        "transition-all hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_2px_6px_rgba(0,0,0,0.07),0_18px_34px_-18px_rgba(0,0,0,0.25)]",
        className,
      )}
    >
      {/* Accent rule along the top, drawn on hover. */}
      <span
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex flex-1 gap-3 p-4">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
          aria-hidden="true"
        >
          <Briefcase className="size-5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="min-w-0 font-bold text-balance text-primary-dark">
              {/* Stretched link keeps the whole card clickable with one tab stop. */}
              <Link
                href={`/offres/${offer.id}`}
                className="rounded-sm after:absolute after:inset-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {offer.intitule}
              </Link>
            </h3>
            {badge ? <span className="shrink-0">{badge}</span> : null}
          </div>

          <p className="mt-1 truncate text-sm text-muted-foreground">
            {offer.employeur.raison_sociale}
          </p>

          <dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            {offer.lieu ? (
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">{t("offers.location")}</dt>
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <dd className="truncate">{offer.lieu}</dd>
              </div>
            ) : null}
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">{t("offers.contractType")}</dt>
              <Briefcase className="size-3.5 shrink-0" aria-hidden="true" />
              <dd>{t(`contractTypes.${offer.type_contrat}`)}</dd>
            </div>
            {offer.date_publication ? (
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">
                  {t("offers.publishedOn", { date: "" })}
                </dt>
                <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
                <dd>{formatDate(offer.date_publication)}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-canvas px-4 py-3">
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
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </article>
  );
}
