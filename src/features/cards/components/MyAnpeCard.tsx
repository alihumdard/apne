"use client";

import { IdCard, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AnpeCardView } from "@/features/cards/components/AnpeCardView";
import { useCards, useIssueCard } from "@/features/cards/hooks";
import { useSession } from "@/features/auth/session-provider";

/**
 * The signed-in job seeker's own card.
 *
 * The page rendered a fixture, so every job seeker saw the same card —
 * someone else's number and name, and a status of "active" even when the
 * agency had issued no card at all.
 */
export function MyAnpeCard() {
  const t = useTranslations("seeker");
  const { session } = useSession();
  const issue = useIssueCard();

  const { data, isPending, isError } = useCards({ per_page: 1 });
  const card = data?.data?.[0];

  if (isPending) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  if (isError) {
    return (
      <EmptyState tone="danger" icon={IdCard} title={t("cardError")} />
    );
  }

  if (!card) {
    return (
      <EmptyState
        icon={IdCard}
        title={t("cardNoneTitle")}
        description={t("cardNoneText")}
        action={
          session.publicId ? (
            <Button
              variant="accent"
              disabled={issue.isPending}
              onClick={() => issue.mutate(session.publicId as string)}
            >
              {issue.isPending ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <IdCard aria-hidden="true" />
              )}
              {t("cardRequest")}
            </Button>
          ) : null
        }
      />
    );
  }

  return <AnpeCardView card={card} />;
}
