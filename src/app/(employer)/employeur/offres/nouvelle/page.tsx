import { Plus } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { PublishOfferForm } from "@/features/offers/components/PublishOfferForm";

/** S14 — publish a job offer. */
export default async function PublishOfferPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("publishOffer")}
        subtitle="Créez et soumettez une nouvelle offre d'emploi."
        icon={Plus}
        breadcrumb={[
          { label: t("offersTitle"), href: "/employeur/offres" },
          { label: t("publishOffer") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <PublishOfferForm />
      </Suspense>
    </section>
  );
}
