"use client";

import { Check, Clock, FileText, Plus, Save, Settings2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";

import { useVisaWorkflow } from "@/features/admin/hooks";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  VISA_REQUIRED_DOCUMENTS,
  VISA_STEPS,
  VISA_TOTAL_SLA_DAYS,
} from "@/config/workflows";

/**
 * S23 — work-visa approval circuit.
 *
 * Rendered from config/workflows.ts, the same source the staff review screen
 * and the public explainer use, so the three cannot disagree.
 */
export function VisaCircuit() {
  const t = useTranslations();

  // The circuit the agency actually runs comes from the API; the config
  // constant is the shape to show while it loads, so the screen cannot
  // disagree with the workflow the server enforces.
  const { data } = useVisaWorkflow();
  const steps =
    data?.data?.etapes?.map((etape) => ({
      key: etape.code,
      order: etape.ordre,
      actor: etape.acteur,
      slaDays: etape.delai_jours,
      automatic: etape.automatique,
    })) ?? VISA_STEPS;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        <CardHeader>
          <CardTitle>
            <Settings2 className="size-4" aria-hidden="true" />
            {t("admin.circuitSteps", { count: steps.length })}
          </CardTitle>
          <Button variant="outline" size="sm">
            <Plus aria-hidden="true" />
            {t("admin.addStep")}
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          <ol className="space-y-3">
            {steps.map((step) => (
              <li
                key={step.key}
                className="flex flex-wrap items-center gap-3 rounded-lg border border-border-subtle p-4"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {step.order}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-primary-dark">
                    {t(`visa.steps.${step.key}`)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("admin.stepActor")} :{" "}
                    {/* Automatic steps are the platform's own; the type
                        guarantees the rest name a real role. */}
                    {step.automatic
                      ? t("admin.automatic")
                      : t(`roles.${step.actor}`)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {step.automatic ? (
                    <Badge tone="info">
                      <Zap aria-hidden="true" />
                      {t("admin.automatic")}
                    </Badge>
                  ) : (
                    <Badge tone="muted">
                      <Check aria-hidden="true" />
                      {t("admin.stepRequired")}
                    </Badge>
                  )}
                  {step.slaDays ? (
                    <Badge tone="pending">
                      <Clock aria-hidden="true" />
                      {step.slaDays} j
                    </Badge>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          <div className="flex justify-end">
            <Button>
              <Save aria-hidden="true" />
              {t("common.save")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>
              <Clock className="size-4" aria-hidden="true" />
              {t("admin.targetTime")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-extrabold text-primary-dark">
              {VISA_TOTAL_SLA_DAYS} j
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {VISA_STEPS.filter((step) => step.slaDays)
                .map((step) => step.slaDays)
                .join(" + ")}{" "}
              = {VISA_TOTAL_SLA_DAYS}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <FileText className="size-4" aria-hidden="true" />
              {t("admin.requiredDocuments")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2">
              {VISA_REQUIRED_DOCUMENTS.map((document, index) => (
                <li
                  key={document}
                  className="flex items-center gap-2.5 text-sm"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-canvas text-xs font-bold text-muted-foreground">
                    {index + 1}
                  </span>
                  {t(`documentTypes.${document}`)}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
