import { Plane } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { VisaFileLoader } from "@/features/visas/components/VisaFileLoader";

/** U2 — staff review of a work-visa file, with role-specific actions. */
export default async function StaffVisaDetailPage({
  params,
}: PageProps<"/espace/visas/[id]">) {
  const t = await getTranslations();
  const { id } = await params;

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("visaFile.trackingTitle")}
        subtitle={t("visaFile.trackingSubtitle")}
        icon={Plane}
        breadcrumb={[
          { label: t("staff.visasTitle"), href: "/espace/visas" },
          { label: id },
        ]}
      />
      <VisaFileLoader id={id} backHref="/espace/visas" variant="review" />
    </section>
  );
}
