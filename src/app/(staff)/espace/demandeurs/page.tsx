import { Users } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { JobSeekerTable } from "@/features/jobSeekers/components/JobSeekerTable";

export default async function StaffPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("seekersTitle")}
        subtitle={t("seekersSubtitle")}
        icon={Users}
        breadcrumb={[
          { label: t("dashboardTitle"), href: "/espace" },
          { label: t("seekersTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <JobSeekerTable />
      </Suspense>
    </section>
  );
}
