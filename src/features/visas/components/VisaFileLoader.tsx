"use client";

import { SearchX } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VisaFileDetail } from "@/features/visas/components/VisaFileDetail";
import { VisaReview } from "@/features/visas/components/VisaReview";
import { useVisa } from "@/features/visas/hooks";

/**
 * Loads one visa file in the browser.
 *
 * Both detail screens fetched it on the server, where there is no session
 * to fetch it with: the bearer token lives in localStorage, so the call
 * was unauthenticated, failed, and every file showed the "no file" state
 * however far along it was.
 */
export function VisaFileLoader({
  id,
  backHref,
  variant,
}: {
  id: string;
  backHref: string;
  /** The staff review carries the actions; the employer only follows along. */
  variant: "review" | "tracking";
}) {
  const t = useTranslations("visaFile");
  const { data, isPending, isError } = useVisa(id);

  if (isPending) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  if (isError || !data) {
    return (
      <EmptyState
        icon={SearchX}
        title={t("noFiles")}
        description={t("noFilesHint")}
        action={
          <Button asChild variant="outline" size="sm">
            <Link href={backHref}>{t("trackingTitle")}</Link>
          </Button>
        }
      />
    );
  }

  return variant === "review" ? (
    <VisaReview visa={data.data} />
  ) : (
    <VisaFileDetail visa={data.data} />
  );
}
