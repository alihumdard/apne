import { LayoutDashboard } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";

export default async function StaffDashboardPage() {
  const t = await getTranslations("nav.staff");
  return (
    <section className="space-y-6">
      <PageHeader
        title={t("dashboard")}
        subtitle="Vue d'ensemble de la plateforme ANPE."
        icon={LayoutDashboard}
        breadcrumb={[{ label: t("dashboard") }]}
      />
    </section>
  );
}
