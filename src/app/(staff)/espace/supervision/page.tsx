import { Gauge } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { AgentSupervision } from "@/features/supervision/components/AgentSupervision";

/** S18 — agent supervision. */
export default async function SupervisionPage() {
  const t = await getTranslations("supervision");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("title")}
        subtitle={t("subtitle")}
        icon={Gauge}
        breadcrumb={[{ label: t("title") }]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <AgentSupervision />
      </Suspense>
    </section>
  );
}
