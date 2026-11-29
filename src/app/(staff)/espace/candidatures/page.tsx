import { FileText } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { CandidateTable } from "@/features/applications/components/CandidateTable";

export default async function StaffPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("applicationsTitle")}
        subtitle={t("applicationsSubtitle")}
        icon={FileText}
        breadcrumb={[
          { label: t("dashboardTitle"), href: "/espace" },
          { label: t("applicationsTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <CandidateTable />
      </Suspense>
    </section>
  );
}
