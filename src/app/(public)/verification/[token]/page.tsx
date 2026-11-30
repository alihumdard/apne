import { ScanLine } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { CardVerifier } from "@/features/cards/components/CardVerifier";

export const metadata: Metadata = {
  title: "Vérification de la carte ANPE",
};

/**
 * S03 — the page a scanned QR code lands on. The token is read from the URL
 * and verified on arrival, so the holder scans and reads the answer.
 *
 * `params` is awaited inside a Suspense boundary, which keeps the shell above
 * it prerenderable under cacheComponents.
 */
async function VerifierForToken({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  return <CardVerifier initialToken={decodeURIComponent(token)} />;
}

export default async function VerificationTokenPage({
  params,
}: PageProps<"/verification/[token]">) {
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
        <Suspense fallback={<CardVerifier />}>
          <VerifierForToken params={params} />
        </Suspense>
      </Container>
    </section>
  );
}
