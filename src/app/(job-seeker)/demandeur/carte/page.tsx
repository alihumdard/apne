import { IdCard } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { MyAnpeCard } from "@/features/cards/components/MyAnpeCard";

/** S11 — my ANPE card. */
export default async function SeekerCardPage() {
  const t = await getTranslations("seeker");

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("cardTitle")}
        subtitle={t("cardSubtitle")}
        icon={IdCard}
        breadcrumb={[{ label: t("cardTitle") }]}
      />
      <MyAnpeCard />
    </section>
  );
}
