import { LayoutDashboard } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { StaffDashboard } from "@/features/stats/components/StaffDashboard";

/** Mockup 02 + U3 — staff dashboard with filters, exports and quick actions. */
export default async function StaffDashboardPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("dashboardTitle")}
        subtitle={t("dashboardSubtitle")}
        icon={LayoutDashboard}
        breadcrumb={[{ label: t("dashboardTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <StaffDashboard />
      </Suspense>
    </section>
  );
}
