import { IdCard } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHeader } from "@/components/shared/PageHeader";
import { AnpeCardView } from "@/features/cards/components/AnpeCardView";
import { cardFixtures } from "@/mocks/fixtures/cards";

/** S11 — my ANPE card. */
export default async function SeekerCardPage() {
  const t = await getTranslations("seeker");
  const card = cardFixtures[0];

  return (
    <section className="space-y-5">
      <PageHeader
        title={t("cardTitle")}
        subtitle={t("cardSubtitle")}
        icon={IdCard}
        breadcrumb={[{ label: t("cardTitle") }]}
      />
      <AnpeCardView card={card} />
    </section>
  );
}
