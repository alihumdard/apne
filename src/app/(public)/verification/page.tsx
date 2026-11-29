import { ScanLine } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { CardVerifier } from "@/features/cards/components/CardVerifier";

export const metadata: Metadata = {
  title: "Vérification de la carte ANPE",
};

/**
 * S03 — public card verification. Mobile friendly, no sidebar, and no
 * sensitive personal data in the response.
 */
export default async function VerificationPage() {
  const t = await getTranslations("verification");

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("title")}
          subtitle={t("subtitle")}
          icon={ScanLine}
          breadcrumb={[{ label: t("title") }]}
        />
        <CardVerifier />
      </Container>
    </section>
  );
}
