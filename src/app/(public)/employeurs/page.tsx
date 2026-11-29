import { Building2, ClipboardCheck, FileCheck, Send, Users } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Espace employeurs",
};

/** Public landing for employers, explaining how to join and recruit. */
export default async function EmployeursPage() {
  const t = await getTranslations("publicPages");

  const steps = [
    {
      icon: Building2,
      title: t("employersStep1Title"),
      text: t("employersStep1Text"),
    },
    {
      icon: ClipboardCheck,
      title: t("employersStep2Title"),
      text: t("employersStep2Text"),
    },
    {
      icon: FileCheck,
      title: t("employersStep3Title"),
      text: t("employersStep3Text"),
    },
    {
      icon: Users,
      title: t("employersStep4Title"),
      text: t("employersStep4Text"),
    },
  ];

  return (
    <section className="bg-canvas pb-14">
      <Container className="space-y-6 py-6">
        <PageHeader
          title={t("employersTitle")}
          subtitle={t("employersSubtitle")}
          icon={Building2}
          breadcrumb={[{ label: t("employersTitle") }]}
          actions={
            <Button asChild variant="accent">
              <Link href="/inscription">
                <Send aria-hidden="true" />
                {t("employersCta")}
              </Link>
            </Button>
          }
        />

        <ol className="grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <Card className="h-full">
                  <CardContent className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-accent">
                        Étape {index + 1}
                      </p>
                      <p className="mt-0.5 font-bold text-primary-dark">
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {step.text}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
