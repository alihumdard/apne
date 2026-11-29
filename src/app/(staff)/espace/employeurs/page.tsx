import { Building2 } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { EmployerTable } from "@/features/employers/components/EmployerTable";

/** Mockup 04 — employer management. */
export default async function StaffEmployersPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("employersTitle")}
        subtitle={t("employersSubtitle")}
        icon={Building2}
        breadcrumb={[
          { label: t("dashboardTitle"), href: "/espace" },
          { label: t("employersTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <EmployerTable />
      </Suspense>
    </section>
  );
}
