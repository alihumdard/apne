import { Briefcase } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/shared/Container";
import { Skeleton } from "@/components/ui/skeleton";
import { PublicOfferList } from "@/features/offers/components/PublicOfferList";

export const metadata: Metadata = {
  title: "Offres d'emploi",
};

/**
 * S01 — public job search.
 *
 * The banner is static and prerendered; the list reads `useSearchParams` and
 * therefore sits behind a Suspense boundary, which Cache Components requires.
 */
export default async function OffresPage() {
  const t = await getTranslations();

  return (
    <section className="bg-canvas pb-12">
      <Container className="space-y-5 py-6">
        <PageHeader
          title={t("offers.publicTitle")}
          subtitle={t("offers.publicSubtitle")}
          icon={Briefcase}
          breadcrumb={[{ label: t("offers.publicTitle") }]}
        />

        <Suspense fallback={<OfferListSkeleton />}>
          <PublicOfferList />
        </Suspense>
      </Container>
    </section>
  );
}

function OfferListSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-[68px] rounded-xl" />
      <div className="grid gap-3 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-40 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
