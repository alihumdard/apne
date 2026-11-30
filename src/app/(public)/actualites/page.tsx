import { Newspaper } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Actualités" };

/**
 * News listing. The spec defines no news module for Version 1, so this shows
 * an empty state until ANPE supplies content.
 */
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
        <Card>
          <CardContent>
            <EmptyState
              icon={Newspaper}
              title={t("empty")}
              description={t("emptyHint")}
            />
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
