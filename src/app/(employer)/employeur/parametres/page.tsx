import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { EmployerSettings } from "@/features/settings/components/EmployerSettings";

/** S16 — employer settings. */
export default async function EmployerSettingsPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("settingsTitle")}
        subtitle={t("settingsSubtitle")}
        icon={Settings}
        breadcrumb={[{ label: t("settingsTitle") }]}
      />
      <EmployerSettings />
    </section>
  );
}
