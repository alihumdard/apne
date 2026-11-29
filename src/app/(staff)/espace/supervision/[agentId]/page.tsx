import { Gauge } from "lucide-react";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { AgentReport } from "@/features/supervision/components/AgentReport";

/** S19 — agent activity and daily report. */
export default async function AgentReportPage({
  params,
}: PageProps<"/espace/supervision/[agentId]">) {
  const t = await getTranslations("supervision");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("reportTitle")}
        subtitle={t("reportSubtitle")}
        icon={Gauge}
        breadcrumb={[
          { label: t("title"), href: "/espace/supervision" },
          { label: t("reportTitle") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <ReportLoader params={params} />
      </Suspense>
    </section>
  );
}

async function ReportLoader({
  params,
}: {
  params: PageProps<"/espace/supervision/[agentId]">["params"];
}) {
  const { agentId } = await params;
  return <AgentReport agentId={agentId} />;
}
