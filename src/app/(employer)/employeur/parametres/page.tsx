import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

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
      <Card>
        <CardContent>
          <EmptyState
            icon={Settings}
            title={t("settingsTitle")}
            description={t("settingsSubtitle")}
          />
        </CardContent>
      </Card>
    </section>
  );
}
