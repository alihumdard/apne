import { Building2 } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { CompanyProfile } from "@/features/employers/components/CompanyProfile";

/** S13 — company profile and users. */
export default async function CompanyPage() {
  const t = await getTranslations("employer");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("companyTitle")}
        subtitle={t("companySubtitle")}
        icon={Building2}
        breadcrumb={[{ label: t("companyTitle") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <CompanyProfile />
      </Suspense>
    </section>
  );
}
