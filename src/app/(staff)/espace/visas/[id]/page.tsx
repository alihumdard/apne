import { Plane, SearchX } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VisaReview } from "@/features/visas/components/VisaReview";
import { visasService } from "@/services/visas";

/** U2 — staff review of a work-visa file, with role-specific actions. */
export default async function StaffVisaDetailPage({
  params,
}: PageProps<"/espace/visas/[id]">) {
  const t = await getTranslations();

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("visaFile.trackingTitle")}
        subtitle={t("visaFile.trackingSubtitle")}
        icon={Plane}
        breadcrumb={[
          { label: t("staff.visasTitle"), href: "/espace/visas" },
          { label: t("visaFile.fileNumber") },
        ]}
      />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <Loader params={params} />
      </Suspense>
    </section>
  );
}

async function Loader({
  params,
}: {
  params: PageProps<"/espace/visas/[id]">["params"];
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
            <Link href="/espace/visas">{t("trackingTitle")}</Link>
          </Button>
        }
      />
    );
  }

  return <VisaReview visa={visa.data} />;
}
