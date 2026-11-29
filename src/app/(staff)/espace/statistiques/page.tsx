import { ChartColumn } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { StaffDashboard } from "@/features/stats/components/StaffDashboard";

/**
 * Statistics. Reuses the dashboard's charts and filters rather than
 * duplicating them; the exports and region/period controls are the same.
 */
export default async function StatisticsPage() {
  const t = await getTranslations("nav.staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("statistics")}
        subtitle="Indicateurs, répartitions et exports."
        icon={ChartColumn}
        breadcrumb={[
          { label: t("dashboard"), href: "/espace" },
          { label: t("statistics") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <StaffDashboard />
      </Suspense>
    </section>
  );
}
