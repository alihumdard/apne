import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { SeekerSettings } from "@/features/settings/components/SeekerSettings";

/** S11 — job seeker settings. */
export default async function SeekerSettingsPage() {
  const t = await getTranslations("seeker");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("settingsTitle")}
        subtitle={t("settingsSubtitle")}
        icon={Settings}
        breadcrumb={[{ label: t("settingsTitle") }]}
      />
      <SeekerSettings />
    </section>
  );
}
