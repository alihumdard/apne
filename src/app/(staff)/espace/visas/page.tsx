import { Plane } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { VisaTable } from "@/features/visas/components/VisaTable";

/** Mockup 08 — staff work-visa queue. Work visas only in Version 1. */
export default async function StaffVisasPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("visasTitle")}
        subtitle={t("visasSubtitle")}
        icon={Plane}
        breadcrumb={[
          { label: t("dashboardTitle"), href: "/espace" },
          { label: t("visasTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <VisaTable basePath="/espace/visas" />
      </Suspense>
    </section>
  );
}
