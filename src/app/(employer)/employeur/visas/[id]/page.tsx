import { Globe } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { VisaFileLoader } from "@/features/visas/components/VisaFileLoader";

/** S16 — work-visa file tracking. */
export default async function EmployerVisaDetailPage({
  params,
}: PageProps<"/employeur/visas/[id]">) {
  const t = await getTranslations("visaFile");
  const { id } = await params;

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("trackingTitle")}
        subtitle={t("trackingSubtitle")}
        icon={Globe}
        breadcrumb={[
          { label: t("trackingTitle"), href: "/employeur/visas" },
          { label: id },
        ]}
      />
      <VisaFileLoader id={id} backHref="/employeur/visas" variant="tracking" />
    </section>
  );
}
