"use client";

import { Eye, FileText, Info, Save, Send } from "lucide-react";
import { useTranslations } from "next-intl";

import { useCurrentEmployer } from "@/features/employers/hooks";
import {
  useContractTypes,
  useRegions,
  useSectors,
} from "@/features/reference/hooks";

import { formErrors } from "@/features/auth/hooks";
import { useCreateOffer } from "@/features/offers/hooks";
import { useEffect } from "react";

import { FormField } from "@/components/shared/FormField";
import { SelectField } from "@/components/shared/SelectField";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { formatDate, formatSalaryRange } from "@/lib/format";
import { useForm, useWatch } from "react-hook-form";
import { EDUCATION_LEVELS, EXPERIENCE_LEVELS } from "@/types/offers";

type OfferDraft = {
  intitule: string;
  secteur: string;
  region_code: string;
  type_contrat: string;
  nombre_postes: number;
  description: string;
  competences: string;
  experience: string;
  niveau_etudes: string;
  salaire_min: string;
  salaire_max: string;
  date_limite: string;
};

/**
 * S14 — publish a job offer, with the live preview beside the form so the
 * employer sees the card exactly as job seekers will.
 */
export function PublishOfferForm() {
  const t = useTranslations();
  const publish = useCreateOffer();
  const { data: employer } = useCurrentEmployer();
  const { data: sectors } = useSectors();
  const { data: regions } = useRegions();
  const { data: contractTypes } = useContractTypes();

  const { register, control, handleSubmit, setError, reset, formState } =
    useForm<OfferDraft>({
    defaultValues: {
      intitule: "",
      secteur: "numerique",
      region_code: "niamey",
      type_contrat: "cdi",
      nombre_postes: 1,
      description: "",
      competences: "",
      experience: "1_3_ans",
      niveau_etudes: "licence",
      salaire_min: "",
      salaire_max: "",
      date_limite: "",
    },
  });

  // useWatch subscribes to the form store rather than returning a function,
  // so the live preview re-renders without defeating the React Compiler.
  const draft = useWatch({ control });
  const skills = (draft.competences ?? "")
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  // A 422 names the fields it rejected.
  useEffect(() => {
    if (!publish.error) return;

    for (const [name, message] of Object.entries(
      formErrors(publish.error).fields,
    )) {
      setError(name as keyof OfferDraft, { message });
    }
  }, [publish.error, setError]);

  const failure = publish.error ? formErrors(publish.error).message : null;

  return (
    <form
      onSubmit={handleSubmit((values) => {
        publish.mutate({
          intitule: values.intitule,
          secteur: values.secteur,
          region_code: values.region_code,
          type_contrat: values.type_contrat,
          niveau_etudes: values.niveau_etudes,
          experience: values.experience,
          nombre_postes: Number(values.nombre_postes) || 1,
          description: values.description,
          // The skills the offer asks for, which carry 40% of the
          // matching score. The field was filled in and shown in the
          // preview, and then left out of the request.
          competences: values.competences,
          // Empty means "to be negotiated", which the API stores as null.
          salaire_min: values.salaire_min ? Number(values.salaire_min) : null,
          salaire_max: values.salaire_max ? Number(values.salaire_max) : null,
          date_limite: values.date_limite || null,
        }, {
          // Clear the form on success, so the next offer starts empty
          // rather than carrying the one just submitted.
          onSuccess: () => reset(),
        });
      })}
      className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]"
      noValidate
    >
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>
              <Info className="size-4" aria-hidden="true" />
              {t("publishOffer.generalInfo")}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              error={formState.errors.intitule?.message} label={t("employer.offerTitle")} required className="sm:col-span-2">
              {(field) => (
                <Input
                  {...field}
                  {...register("intitule")}
                  placeholder={t("publishOffer.titlePlaceholder")}
                />
              )}
            </FormField>
            <SelectField
              error={formState.errors.secteur?.message}
              control={control}
              name="secteur"
              label={t("common.sector")}
              placeholder={t("auth.selectSector")}
              required
              options={(sectors?.data ?? []).map((sector) => ({
                value: sector.code,
                label: sector.nom,
              }))}
            />
            <SelectField
              error={formState.errors.region_code?.message}
              control={control}
              name="region_code"
              label={t("common.region")}
              placeholder={t("auth.selectRegion")}
              required
              options={(regions?.data ?? []).map((region) => ({
                value: region.code,
                label: region.nom,
              }))}
            />
            <SelectField
              error={formState.errors.type_contrat?.message}
              control={control}
              name="type_contrat"
              label={t("offers.contractType")}
              placeholder={t("offers.contractType")}
              required
              options={(contractTypes?.data ?? []).map((type) => ({
                value: type.code,
                label: type.nom,
              }))}
            />
            <FormField
              error={formState.errors.nombre_postes?.message} label={t("offers.positions")} required>
              {(field) => (
                <Input
                  {...field}
                  {...register("nombre_postes", { valueAsNumber: true })}
                  type="number"
                  min={1}
                />
              )}
            </FormField>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <FileText className="size-4" aria-hidden="true" />
              {t("offers.description")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              error={formState.errors.description?.message} label={t("offers.description")} required>
              {(field) => (
                <Textarea
                  {...field}
                  {...register("description")}
                  rows={6}
                  placeholder={t("publishOffer.descriptionPlaceholder")}
                />
              )}
            </FormField>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("offers.profile")}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              error={formState.errors.competences?.message}
              label={t("offers.skills")}
              hint={t("publishOffer.skillsHint")}
              required
              className="sm:col-span-2"
            >
              {(field) => (
                <Input
                  {...field}
                  {...register("competences")}
                  placeholder={t("publishOffer.skillsPlaceholder")}
                />
              )}
            </FormField>
            <SelectField
              error={formState.errors.experience?.message}
              control={control}
              name="experience"
              label={t("offers.experience")}
              placeholder={t("offers.experience")}
              required
              options={EXPERIENCE_LEVELS.map((level) => ({
                value: level,
                label: t(`experienceLevels.${level}`),
              }))}
            />
            <SelectField
              error={formState.errors.niveau_etudes?.message}
              control={control}
              name="niveau_etudes"
              label={t("offers.educationLevel")}
              placeholder={t("offers.educationLevel")}
              required
              options={EDUCATION_LEVELS.map((level) => ({
                value: level,
                label: t(`educationLevels.${level}`),
              }))}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("publishOffer.conditions")}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <FormField
              error={formState.errors.salaire_min?.message} label={t("publishOffer.salaryMin")}>
              {(field) => (
                <Input
                  {...field}
                  {...register("salaire_min")}
                  type="number"
                  placeholder="350000"
                />
              )}
            </FormField>
            <FormField
              error={formState.errors.salaire_max?.message} label={t("publishOffer.salaryMax")}>
              {(field) => (
                <Input
                  {...field}
                  {...register("salaire_max")}
                  type="number"
                  placeholder="450000"
                />
              )}
            </FormField>
            <FormField
              error={formState.errors.date_limite?.message} label={t("offers.deadline")} required>
              {(field) => (
                <Input {...field} {...register("date_limite")} type="date" />
              )}
            </FormField>
          </CardContent>
        </Card>
      </div>

      <aside className="space-y-5">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle>
              <Eye className="size-4" aria-hidden="true" />
              {t("publishOffer.preview")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">
              {t("publishOffer.previewHint")}
            </p>

            <div className="rounded-xl border border-border-subtle p-4">
              <p className="font-bold text-primary-dark">
                {draft.intitule || t("employer.offerTitle")}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {employer?.data.raison_sociale ?? ""}
              </p>

              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <Badge tone="muted">
                  {regions?.data.find((r) => r.code === draft.region_code)?.nom}
                </Badge>
                <Badge tone="muted">
                  {t(`contractTypes.${draft.type_contrat ?? "cdi"}`)}
                </Badge>
                <Badge tone="muted">
                  {t("publishOffer.positions", {
                    count: draft.nombre_postes ?? 1,
                  })}
                </Badge>
              </div>

              <p className="mt-3">
                <Badge tone="primary">
                  {formatSalaryRange(
                    draft.salaire_min ? Number(draft.salaire_min) : null,
                    draft.salaire_max ? Number(draft.salaire_max) : null,
                    t("offers.negotiable"),
                  )}
                </Badge>
              </p>

              {draft.description ? (
                <p className="mt-3 line-clamp-3 text-xs leading-5 text-muted-foreground">
                  {draft.description}
                </p>
              ) : null}

              {skills.length ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-primary-subtle px-2 py-0.5 text-[11px] text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : null}

              {draft.date_limite ? (
                <p className="mt-3 text-xs text-muted-foreground">
                  {t("offers.deadline")} : {formatDate(draft.date_limite)}
                </p>
              ) : null}
            </div>

            <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-3 py-2.5 text-xs text-status-info">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {t("publishOffer.validationNotice")}
            </p>

            {failure ? (
              <p
                role="alert"
                className="rounded-lg bg-status-danger-subtle px-3 py-2.5 text-sm text-status-danger"
              >
                {failure}
              </p>
            ) : null}

            {publish.isSuccess ? (
              <p
                role="status"
                className="rounded-lg bg-status-success-subtle px-3 py-2.5 text-sm text-status-success"
              >
                {t("publishOffer.submitted")}
              </p>
            ) : null}

            {/* Stacked: the preview column is 380px, so two buttons in
                a row left each about 170 and broke "Soumettre pour
                validation" across two lines inside a 44px button. */}
            <div className="grid gap-2">
              <Button
                type="submit"
                variant="outline"
                disabled={publish.isPending}
              >
                <Save aria-hidden="true" />
                {t("publishOffer.saveDraft")}
              </Button>
              <Button type="submit" variant="accent">
                <Send aria-hidden="true" />
                {t("publishOffer.submit")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </aside>
    </form>
  );
}
