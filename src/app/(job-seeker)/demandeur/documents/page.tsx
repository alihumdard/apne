import { Files } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { SeekerDocuments } from "@/features/jobSeekers/components/SeekerDocuments";

/** S09 — my documents. */
export default async function SeekerDocumentsPage() {
  const t = await getTranslations("seeker");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("documentsTitle")}
        subtitle={t("documentsSubtitle")}
        icon={Files}
        breadcrumb={[{ label: t("documentsTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <SeekerDocuments />
      </Suspense>
    </section>
  );
}
