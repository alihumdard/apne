import { Globe } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { NewVisaWizard } from "@/features/visas/components/NewVisaWizard";

/** S15 — new work-visa application. */
export default async function NewVisaPage() {
  const t = await getTranslations("visaFile");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("newTitle")}
        subtitle={t("newSubtitle")}
        icon={Globe}
        breadcrumb={[
          { label: t("trackingTitle"), href: "/employeur/visas" },
          { label: t("newTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <NewVisaWizard />
      </Suspense>
    </section>
  );
}
