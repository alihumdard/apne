import { LayoutDashboard } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { SeekerDashboard } from "@/features/jobSeekers/components/SeekerDashboard";
import { currentJobSeeker } from "@/mocks/fixtures/jobSeekers";

/** S07 — job seeker dashboard. */
export default async function JobSeekerDashboardPage() {
  const t = await getTranslations("seeker");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("welcome", { name: currentJobSeeker.prenom })}
        subtitle={t("welcomeSubtitle")}
        icon={LayoutDashboard}
        breadcrumb={[{ label: t("cardTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <SeekerDashboard />
      </Suspense>
    </section>
  );
}
