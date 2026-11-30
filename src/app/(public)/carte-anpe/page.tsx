import { Check, IdCard, QrCode, ScanLine } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Carte ANPE",
};

/**
 * Public explainer for the ANPE card.
 * Version 1 is QR only — no NFC, which is a later option.
 */
export default async function CarteAnpePage() {
  const t = await getTranslations("publicPages");

  const features = [
    t("cardFeature1"),
    t("cardFeature2"),
    t("cardFeature3"),
    t("cardFeature4"),
  ];

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("cardTitle")}
          subtitle={t("cardSubtitle")}
          icon={IdCard}
          breadcrumb={[{ label: t("cardTitle") }]}
        />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card>
            <CardHeader>
              <CardTitle>{t("cardWhatTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-7 text-muted-foreground">
                {t("cardWhatText")}
              </p>
              <ul className="space-y-2">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check
                      className="size-4 shrink-0 text-status-success"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle>
                <ScanLine className="size-4" aria-hidden="true" />
                {t("cardVerifyTitle")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <span
                className="mx-auto flex size-24 items-center justify-center rounded-xl bg-primary-subtle text-primary"
                aria-hidden="true"
              >
                <QrCode className="size-12" />
              </span>
              <p className="text-sm text-muted-foreground">
                {t("cardVerifyText")}
              </p>
              <Button asChild className="w-full">
                <Link href="/verification">{t("cardVerifyCta")}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}
