import { LayoutDashboard } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { EmployerDashboard } from "@/features/employers/components/EmployerDashboard";
import { currentEmployer } from "@/mocks/handlers/employers";

/** S12 — employer dashboard. */
export default async function EmployerDashboardPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("dashboardTitle")}
        subtitle={currentEmployer.raison_sociale}
        icon={LayoutDashboard}
        breadcrumb={[{ label: t("dashboardTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <EmployerDashboard />
      </Suspense>
    </section>
  );
}
