import { Clock, FileText, Globe, Send } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  VISA_REQUIRED_DOCUMENTS,
  VISA_STEPS,
  VISA_TOTAL_SLA_DAYS,
} from "@/config/workflows";

export const metadata: Metadata = {
  title: "Visas de travail",
};

/**
 * Public explainer for the work-visa circuit. Steps come from
 * config/workflows.ts, so this page cannot drift from the staff screens.
 * Version 1 covers work visas only — there is no study-visa workflow.
 */
export default async function VisasTravailPage() {
  const t = await getTranslations();

  const documentLabels: Record<string, string> = {
    passeport: t("publicPages.docPassport"),
    diplome: t("publicPages.docDiploma"),
    contrat_travail: t("publicPages.docContract"),
    casier_judiciaire: t("publicPages.docPolice"),
    justificatif_entreprise: t("publicPages.docCompany"),
  };

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("publicPages.visasTitle")}
          subtitle={t("publicPages.visasSubtitle")}
          icon={Globe}
          breadcrumb={[{ label: t("publicPages.visasTitle") }]}
          actions={
            <Button asChild variant="accent">
              <Link href="/connexion">
                <Send aria-hidden="true" />
                {t("publicPages.visasCta")}
              </Link>
            </Button>
          }
        />

        <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
          {t("publicPages.visasIntro")}
        </p>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Card>
            <CardHeader>
              <CardTitle>{t("publicPages.visasStepsTitle")}</CardTitle>
              <Badge tone="primary">
                {VISA_STEPS.length} étapes
              </Badge>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                {VISA_STEPS.map((step) => (
                  <li key={step.key} className="flex items-start gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-sm font-bold text-primary">
                      {step.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-primary-dark">
                        {t(step.labelKey)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {step.automatic
                          ? "Traitement automatique"
                          : t(`roles.${step.actor}`, {}) || step.actor}
                      </p>
                    </div>
                    {step.slaDays ? (
                      <Badge tone="pending">
                        <Clock aria-hidden="true" />
                        {step.slaDays} j
                      </Badge>
                    ) : null}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <div className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>
                  <FileText className="size-4" aria-hidden="true" />
                  {t("publicPages.visasDocsTitle")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2">
                  {VISA_REQUIRED_DOCUMENTS.map((doc, index) => (
                    <li key={doc} className="flex items-center gap-2 text-sm">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-canvas text-xs font-bold text-muted-foreground">
                        {index + 1}
                      </span>
                      {documentLabels[doc]}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  <Clock className="size-4" aria-hidden="true" />
                  {t("publicPages.visasSlaTitle")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-extrabold text-primary-dark">
                  {VISA_TOTAL_SLA_DAYS} j
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t("publicPages.visasSlaText", {
                    days: VISA_TOTAL_SLA_DAYS,
                  })}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
