import { Users } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { StaffAccounts } from "@/features/admin/components/StaffAccounts";

export default async function AdminPage() {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("admin.usersTitle")}
        subtitle={t("admin.usersSubtitle")}
        icon={Users}
        breadcrumb={[
          { label: t("nav.staff.administration"), href: "/espace/administration/utilisateurs" },
          { label: t("admin.usersTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <StaffAccounts />
      </Suspense>
    </section>
  );
}
