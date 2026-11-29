import { ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { PermissionMatrix } from "@/features/admin/components/PermissionMatrix";

export default async function AdminPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("admin.rolesTitle")}
        subtitle={t("admin.rolesSubtitle")}
        icon={ShieldCheck}
        breadcrumb={[
          { label: t("nav.staff.administration"), href: "/espace/administration/utilisateurs" },
          { label: t("admin.rolesTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <PermissionMatrix />
      </Suspense>
    </section>
  );
}
