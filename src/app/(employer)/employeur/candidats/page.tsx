import { Users } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { CandidateTable } from "@/features/applications/components/CandidateTable";
import { currentEmployer } from "@/mocks/handlers/employers";

/** U1 — candidates with compatibility scores. */
export default async function EmployerCandidatesPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("candidatesTitle")}
        subtitle={t("candidatesSubtitle")}
        icon={Users}
        breadcrumb={[{ label: t("candidatesTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <CandidateTable employerId={currentEmployer.id} />
      </Suspense>
    </section>
  );
}
