import { GitBranch } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { VisaCircuit } from "@/features/admin/components/VisaCircuit";

export default async function AdminPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("admin.circuitTitle")}
        subtitle={t("admin.circuitSubtitle")}
        icon={GitBranch}
        breadcrumb={[
          { label: t("nav.staff.administration"), href: "/espace/administration/utilisateurs" },
          { label: t("admin.circuitTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <VisaCircuit />
      </Suspense>
    </section>
  );
}
