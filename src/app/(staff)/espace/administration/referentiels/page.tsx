import { ListTree } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { ReferenceLists } from "@/features/admin/components/ReferenceLists";

/** S20 — the reference lists behind the platform's filters and forms. */
export default async function ReferenceDataPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("admin.referenceTitle")}
        subtitle={t("admin.referenceSubtitle")}
        icon={ListTree}
        breadcrumb={[
          {
            label: t("nav.staff.administration"),
            href: "/espace/administration/utilisateurs",
          },
          { label: t("admin.referenceTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <ReferenceLists />
      </Suspense>
    </section>
  );
}
