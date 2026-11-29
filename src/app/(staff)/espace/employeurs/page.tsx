import { Building2 } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

/** Mockup 04 — employer management. */
export default async function StaffEmployersPage() {
  const t = await getTranslations("staff");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("employersTitle")}
        subtitle={t("employersSubtitle")}
        icon={Building2}
        breadcrumb={[
          { label: t("dashboardTitle"), href: "/espace" },
          { label: t("employersTitle") },
        ]}
      />
      <Card>
        <CardContent>
          <EmptyState
            icon={Building2}
            title={t("employersTitle")}
            description={t("employersSubtitle")}
          />
        </CardContent>
      </Card>
    </section>
  );
}
