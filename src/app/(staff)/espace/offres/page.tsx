import { Briefcase } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { StaffOfferTable } from "@/features/offers/components/StaffOfferTable";

/** Staff offer management (original mockup 05). */
export default async function StaffOffersPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("offers.staffTitle")}
        subtitle={t("offers.staffSubtitle")}
        icon={Briefcase}
        breadcrumb={[
          { label: t("nav.staff.dashboard"), href: "/espace" },
          { label: t("offers.staffTitle") },
        ]}
      />

      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <StaffOfferTable />
      </Suspense>
    </section>
  );
}
