import { FileText } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { SeekerApplications } from "@/features/applications/components/SeekerApplications";

/** S10 — my applications. */
export default async function SeekerApplicationsPage() {
  const t = await getTranslations("seeker");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("applicationsTitle")}
        subtitle={t("applicationsSubtitle")}
        icon={FileText}
        breadcrumb={[{ label: t("applicationsTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <SeekerApplications />
      </Suspense>
    </section>
  );
}
