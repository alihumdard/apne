import { LayoutDashboard } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";

export default async function JobSeekerDashboardPage() {
  const t = await getTranslations("nav.jobSeeker");
  return (
    <section className="space-y-6">
      <PageHeader
        title={t("dashboard")}
        subtitle="Bienvenue sur votre espace ANPE."
        icon={LayoutDashboard}
        breadcrumb={[{ label: t("dashboard") }]}
      />
    </section>
  );
}
