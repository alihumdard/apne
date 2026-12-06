"use client";

import { ArrowLeft, ArrowRight, Check, Info, Send, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { FileUpload } from "@/components/shared/FileUpload";
import { FormField } from "@/components/shared/FormField";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Stepper } from "@/components/shared/Stepper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formErrors } from "@/features/auth/hooks";
import { useCreateVisa } from "@/features/visas/hooks";
import { VISA_REQUIRED_DOCUMENTS } from "@/config/workflows";

/**
 * S15 — new work-visa application.
 *
 * Four steps, with a live completeness gauge: the mockup shows 4 of 5
 * documents at 80 %, and the submit action stays disabled until all five are
 * supplied, matching the stated rule.
 */
/** What the wizard collects before it is sent. */
type VisaDraft = {
  nom: string;
  prenom: string;
  nationalite: string;
  date_naissance: string;
  passeport: string;
  poste: string;
  type_contrat: string;
  duree_mois: number;
};

export function NewVisaWizard() {
  const t = useTranslations();
  const [step, setStep] = useState(0);
  const [provided, setProvided] = useState<string[]>([
    "passeport",
    "diplome",
    "contrat_travail",
    "casier_judiciaire",
  ]);
  const lodge = useCreateVisa();

  // The inputs were uncontrolled, each carrying a defaultValue, so nothing
  // they collected could be read back. The same values are the form's
  // defaults now, and the wizard sends what the user actually typed.
  const { register, handleSubmit, setError } = useForm<VisaDraft>({
    defaultValues: {
      nom: "Kumar",
      prenom: "Rajesh",
      nationalite: "Indienne",
      date_naissance: "1990-03-14",
      passeport: "N6547823",
      poste: "Ingenieur minier",
      type_contrat: "cdd",
      duree_mois: 24,
    },
  });

  useEffect(() => {
    if (!lodge.error) return;

    for (const [name, message] of Object.entries(formErrors(lodge.error).fields)) {
      // The endpoint names nested fields as "travailleur.nom".
      setError(name.split(".").pop() as keyof VisaDraft, { message });
    }
  }, [lodge.error, setError]);

  const failure = lodge.error ? formErrors(lodge.error).message : null;

  const onSubmit = handleSubmit((values) => {
    lodge.mutate({
      travailleur: {
        nom: values.nom,
        prenom: values.prenom,
        nationalite: values.nationalite,
        date_naissance: values.date_naissance,
        passeport: values.passeport,
      },
      poste: values.poste,
      type_contrat: values.type_contrat,
      duree_mois: Number(values.duree_mois) || 1,
    });
  });

  const steps = [
    { key: "worker", label: t("visaFile.step1") },
    { key: "position", label: t("visaFile.step2") },
    { key: "documents", label: t("visaFile.step3") },
    { key: "review", label: t("visaFile.step4") },
  ];

  const total = VISA_REQUIRED_DOCUMENTS.length;
  const percent = Math.round((provided.length / total) * 100);
  const isComplete = provided.length === total;

  return (
    <div className="space-y-5">
      <Card>
        <CardContent>
          <Stepper steps={steps} currentIndex={step} />
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader>
            <CardTitle>{steps[step].label}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label={t("common.name")} required>
                  {(field) => <Input {...field} {...register("nom")} />}
                </FormField>
                <FormField label={t("auth.firstName")} required>
                  {(field) => <Input {...field} {...register("prenom")} />}
                </FormField>
                <FormField label={t("visaFile.nationality")} required>
                  {(field) => <Input {...field} {...register("nationalite")} />}
                </FormField>
                <FormField label={t("visaFile.birthDate")} required>
                  {(field) => (
                    <Input {...field} type="date" {...register("date_naissance")} />
                  )}
                </FormField>
                <FormField label={t("visaFile.passportNumber")} required>
                  {(field) => <Input {...field} {...register("passeport")} />}
                </FormField>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label={t("visaFile.position")} required>
                  {(field) => (
                    <Input {...field} {...register("poste")} />
                  )}
                </FormField>
                <FormField label={t("offers.contractType")} required>
                  {(field) => <Input {...field} {...register("type_contrat")} />}
                </FormField>
                <FormField label={t("visaFile.contractDuration")} required>
                  {(field) => (
                    <Input {...field} type="number" {...register("duree_mois")} />
                  )}
                </FormField>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-4">
                <ul className="space-y-2">
                  {VISA_REQUIRED_DOCUMENTS.map((document, index) => {
                    const isProvided = provided.includes(document);
                    return (
                      <li
                        key={document}
                        className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle px-3 py-2.5"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-canvas text-xs font-bold text-muted-foreground">
                            {index + 1}
                          </span>
                          <span className="truncate text-sm font-semibold">
                            {t(`documentTypes.${document}`)}
                          </span>
                        </span>
                        <div className="flex items-center gap-2">
                          <StatusBadge
                            kind="document"
                            status={isProvided ? "verifie" : "a_fournir"}
                          />
                          {!isProvided ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setProvided((current) => [...current, document])
                              }
                            >
                              <Upload aria-hidden="true" />
                              {t("common.upload")}
                            </Button>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <FileUpload
                  onFiles={() =>
                    setProvided(Array.from(VISA_REQUIRED_DOCUMENTS))
                  }
                />
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <dl className="divide-y divide-border-subtle text-sm">
                  <Row label={t("visaFile.worker")} value="Rajesh Kumar" />
                  <Row label={t("visaFile.nationality")} value="Indienne" />
                  <Row
                    label={t("visaFile.position")}
                    value="Ingénieur minier"
                  />
                  <Row
                    label={t("visaFile.contractDuration")}
                    value={t("visaFile.months", { count: 24 })}
                  />
                  <Row
                    label={t("visaFile.documentsTitle", { count: total })}
                    value={t("visaFile.documentsProvided", {
                      provided: provided.length,
                      total,
                    })}
                  />
                </dl>

                {lodge.isSuccess ? (
                  <p
                    role="status"
                    className="rounded-lg bg-status-success-subtle px-3 py-2.5 text-sm text-status-success"
                  >
                    {t("visaFile.submitted")}
                  </p>
                ) : null}

                {failure ? (
                  <p
                    role="alert"
                    className="rounded-lg bg-status-danger-subtle px-3 py-2.5 text-sm text-status-danger"
                  >
                    {failure}
                  </p>
                ) : null}

                <Button
                  variant="accent"
                  className="w-full"
                  disabled={!isComplete || lodge.isPending}
                  onClick={onSubmit}
                >
                  <Send aria-hidden="true" />
                  {t("visaFile.submit")}
                </Button>
              </div>
            ) : null}

            <div className="flex justify-between gap-3 border-t border-border-subtle pt-4">
              <Button
                variant="ghost"
                disabled={step === 0}
                onClick={() => setStep((current) => current - 1)}
              >
                <ArrowLeft aria-hidden="true" />
                {t("common.previous")}
              </Button>
              <Button
                disabled={step === steps.length - 1}
                onClick={() => setStep((current) => current + 1)}
              >
                {t("common.next")}
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>{t("visaFile.completion", { percent })}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="h-2 overflow-hidden rounded-full bg-border-subtle">
                <div
                  className={`h-full rounded-full transition-[width] ${isComplete ? "bg-status-success" : "bg-status-pending"}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                {t("visaFile.documentsProvided", {
                  provided: provided.length,
                  total,
                })}
              </p>
              {!isComplete ? (
                <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-3 py-2.5 text-xs text-status-info">
                  <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {t("visaFile.requiredDocsNotice")}
                </p>
              ) : (
                <p className="flex items-center gap-2 text-sm font-semibold text-status-success">
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                  {t("visaFile.step4")}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold text-primary-dark">{value}</dd>
    </div>
  );
}
