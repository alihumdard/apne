import { LayoutDashboard } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";

export default async function EmployerDashboardPage() {
  const t = await getTranslations("nav.employer");
  return (
    <section className="space-y-6">
      <PageHeader
        title={t("dashboard")}
        subtitle="Bienvenue dans votre espace entreprise."
        icon={LayoutDashboard}
        breadcrumb={[{ label: t("dashboard") }]}
      />
    </section>
  );
}
