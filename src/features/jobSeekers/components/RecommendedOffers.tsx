"use client";

import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
import { ScoreBadge } from "@/components/shared/ScoreBadge";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useApplyToOffer } from "@/features/applications/hooks";
import { formErrors } from "@/features/auth/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { OfferCard } from "@/features/offers/components/OfferCard";
import {
  useCurrentJobSeeker,
  useRecommendedOffers,
} from "@/features/jobSeekers/hooks";
import { useListParams } from "@/lib/use-list-params";

/**
 * Recommended offers: the public offer list reused with a match-score badge,
 * ranked by the matching engine.
 */
export function RecommendedOffers() {
  const t = useTranslations();
  const { data: me } = useCurrentJobSeeker();
  const seekerId = me?.data.id ?? "";

  const { params, setParams } = useListParams({ per_page: 9 });
  const { data, isPending } = useRecommendedOffers(seekerId, params);

  const offers = data?.data ?? [];
  const meta = data?.meta;

  if (isPending) {
    return (
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <Skeleton key={index} className="h-40 rounded-xl" />
        ))}
      </div>
    );
  }

  if (offers.length === 0) {
    return (
      <EmptyState
        title={t("offers.noneTitle")}
        description={t("offers.noneHint")}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-primary-dark">
        {t("offers.found", { count: meta?.total ?? 0 })}
      </p>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            badge={<ScoreBadge score={offer.score} />}
            action={
              <ApplyButton
                offerId={offer.id}
                alreadyApplied={offer.deja_postule ?? false}
              />
            }
          />
        ))}
      </div>

      {meta && meta.last_page > 1 ? (
        <nav className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={meta.current_page <= 1}
            onClick={() => setParams({ page: meta.current_page - 1 })}
          >
            {t("common.previous")}
          </Button>
          <span className="px-2 text-sm font-semibold">
            {t("table.page", { page: meta.current_page, last: meta.last_page })}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={meta.current_page >= meta.last_page}
            onClick={() => setParams({ page: meta.current_page + 1 })}
          >
            {t("common.next")}
          </Button>
        </nav>
      ) : null}
    </div>
  );
}

/**
 * Applying from the recommendation list.
 *
 * There was no way to apply from any screen: the act the whole platform
 * turns on had neither a button nor an endpoint behind it.
 */
function ApplyButton({
  offerId,
  alreadyApplied,
}: {
  offerId: string;
  alreadyApplied: boolean;
}) {
  const t = useTranslations();
  const apply = useApplyToOffer();

  // Known on arrival, so the list says so before anything is pressed
  // rather than only after the server refuses.
  if (alreadyApplied || apply.isSuccess) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-status-success-subtle px-2.5 py-1.5 text-xs font-bold text-status-success">
        <Check className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden="true" />
        {apply.isSuccess ? t("offers.applyDone") : t("offers.applyAlready")}
      </span>
    );
  }

  // The API refuses a second application to the same offer. Without this
  // the button simply did nothing and said nothing, which reads as a
  // broken button rather than as an answer.
  if (apply.isError) {
    return (
      <span
        role="status"
        className="text-xs font-bold text-muted-foreground"
        title={formErrors(apply.error).message ?? undefined}
      >
        {t("offers.applyAlready")}
      </span>
    );
  }

  return (
    <Button
      size="sm"
      variant="accent"
      disabled={apply.isPending}
      onClick={() => apply.mutate(offerId)}
    >
      {t("offers.applyAction")}
    </Button>
  );
}
