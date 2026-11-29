import { SlidersHorizontal } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { MatchingSettings } from "@/features/admin/components/MatchingSettings";

export default async function AdminPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("admin.matchingTitle")}
        subtitle={t("admin.matchingSubtitle")}
        icon={SlidersHorizontal}
        breadcrumb={[
          { label: t("nav.staff.administration"), href: "/espace/administration/utilisateurs" },
          { label: t("admin.matchingTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <MatchingSettings />
      </Suspense>
    </section>
  );
}
