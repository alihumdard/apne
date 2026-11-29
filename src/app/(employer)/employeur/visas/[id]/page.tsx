import { Globe, SearchX } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VisaFileDetail } from "@/features/visas/components/VisaFileDetail";
import { visasService } from "@/services/visas";

/** S16 — work-visa file tracking. */
export default async function EmployerVisaDetailPage({
  params,
}: PageProps<"/employeur/visas/[id]">) {
  const t = await getTranslations("visaFile");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("trackingTitle")}
        subtitle={t("trackingSubtitle")}
        icon={Globe}
        breadcrumb={[
          { label: t("trackingTitle"), href: "/employeur/visas" },
          { label: t("fileNumber") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <VisaLoader params={params} />
      </Suspense>
    </section>
  );
}

async function VisaLoader({
  params,
}: {
  params: PageProps<"/employeur/visas/[id]">["params"];
}) {
  const { id } = await params;
  const t = await getTranslations("visaFile");
  const visa = await visasService.get(id).catch(() => null);

  if (!visa) {
    return (
      <EmptyState
        icon={SearchX}
        title={t("noFiles")}
        description={t("noFilesHint")}
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/employeur/visas">{t("trackingTitle")}</Link>
          </Button>
        }
      />
    );
  }

  return <VisaFileDetail visa={visa.data} />;
}
