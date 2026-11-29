import { ScrollText } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { AuditLog } from "@/features/admin/components/AuditLog";

export default async function AdminPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("admin.auditTitle")}
        subtitle={t("admin.auditSubtitle")}
        icon={ScrollText}
        breadcrumb={[
          { label: t("nav.staff.administration"), href: "/espace/administration/utilisateurs" },
          { label: t("admin.auditTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <AuditLog />
      </Suspense>
    </section>
  );
}
