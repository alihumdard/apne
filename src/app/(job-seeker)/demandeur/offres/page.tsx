import { Sparkles } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { RecommendedOffers } from "@/features/jobSeekers/components/RecommendedOffers";

/** Recommended offers — the S01 list reused with match scores. */
export default async function RecommendedOffersPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("seeker.recommendedTitle")}
        subtitle={t("offers.publicSubtitle")}
        icon={Sparkles}
        breadcrumb={[{ label: t("nav.jobSeeker.recommended") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <RecommendedOffers />
      </Suspense>
    </section>
  );
}
