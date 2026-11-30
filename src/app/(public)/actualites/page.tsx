import { Newspaper } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { NewsList } from "@/features/news/components/NewsList";

export const metadata: Metadata = { title: "Actualités" };

/** Agency news. */
export default async function ActualitesPage() {
  const t = await getTranslations("news");

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("title")}
          subtitle={t("subtitle")}
          icon={Newspaper}
          breadcrumb={[{ label: t("title") }]}
        />
        <NewsList />
      </Container>
    </section>
  );
}
