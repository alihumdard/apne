import { IdCard } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { CardTable } from "@/features/cards/components/CardTable";

/** Mockup 07 — ANPE card management (QR only in Version 1). */
export default async function StaffCardsPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("cardsTitle")}
        subtitle={t("cardsSubtitle")}
        icon={IdCard}
        breadcrumb={[
          { label: t("dashboardTitle"), href: "/espace" },
          { label: t("cardsTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <CardTable />
      </Suspense>
    </section>
  );
}
