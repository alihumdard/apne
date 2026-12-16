"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { FormField } from "@/components/shared/FormField";
import { SelectField } from "@/components/shared/SelectField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { formErrors } from "@/features/auth/hooks";
import { useUpdateJobSeeker } from "@/features/jobSeekers/hooks";
import {
  useQualificationLevels,
  useRegions,
  useSectors,
} from "@/features/reference/hooks";
import type { JobSeeker } from "@/types/jobSeekers";
import { EXPERIENCE_LEVELS } from "@/types/offers";

/** Stored as codes; the labels come from availabilityLevels. */
const AVAILABILITY = ["immediate", "sous_1_mois", "sous_3_mois"] as const;

type Values = {
  metier: string;
  secteur: string;
  experience: string;
  niveau_etudes: string;
  disponibilite: string;
  region_code: string;
  profil_resume: string;
};

/**
 * S08 — the seeker corrects their own profile.
 *
 * In a dialog, like every other form on these screens. It is Radix's
 * Dialog and not the native <dialog>, which cannot hold a Radix Select
 * — see components/ui/dialog.
 */
export function ProfileEditForm({
  seeker,
  open,
  onClose,
}: {
  seeker: JobSeeker;
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations();
  const update = useUpdateJobSeeker(seeker.id);
  const { data: regions } = useRegions();
  const { data: sectors } = useSectors();
  const { data: levels } = useQualificationLevels();

  const { register, control, handleSubmit, setError, reset, formState } =
    useForm<Values>({
      defaultValues: {
        metier: seeker.metier ?? "",
        secteur: seeker.secteur ?? "",
        experience: seeker.experience ?? "",
        niveau_etudes: seeker.niveau_etudes ?? "",
        disponibilite: seeker.disponibilite ?? "",
        region_code: seeker.region_code ?? "",
        profil_resume: seeker.profil_resume ?? "",
      },
    });

  // A 422 names the fields it rejected.
  useEffect(() => {
    if (!update.error) return;
    for (const [name, message] of Object.entries(
      formErrors(update.error).fields,
    )) {
      setError(name as keyof Values, { message });
    }
  }, [update.error, setError]);

  const failure = update.error ? formErrors(update.error).message : null;

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <DialogContent closeLabel={t("common.close")}>
        <form
          className="flex min-h-0 flex-col"
        onSubmit={handleSubmit((values) =>
          update.mutate(
            {
              // An empty select means "not stated", which the API
              // stores as null rather than an empty string.
              metier: values.metier || null,
              secteur: values.secteur || null,
              experience: values.experience || null,
              niveau_etudes: values.niveau_etudes || null,
              disponibilite: values.disponibilite || null,
              region_code: values.region_code || null,
              profil_resume: values.profil_resume || null,
            },
            { onSuccess: () => onClose() },
          ),
        )}
        noValidate
      >
          <DialogHeader>
            <DialogTitle>{t("seeker.editProfile")}</DialogTitle>
            <DialogDescription>
              {t("seeker.editProfileHint")}
            </DialogDescription>
          </DialogHeader>

          <DialogBody className="grid gap-4 sm:grid-cols-2">
          <FormField
            label={t("seeker.trade")}
            error={formState.errors.metier?.message}
          >
            {(field) => (
              <Input
                {...field}
                {...register("metier")}
                placeholder={t("seeker.tradePlaceholder")}
              />
            )}
          </FormField>

          <SelectField
            control={control}
            name="secteur"
            label={t("common.sector")}
            placeholder={t("auth.selectSector")}
            error={formState.errors.secteur?.message}
            options={(sectors?.data ?? []).map((sector) => ({
              value: sector.code,
              label: sector.nom,
            }))}
          />

          <SelectField
            control={control}
            name="experience"
            label={t("offers.experience")}
            placeholder={t("offers.experience")}
            error={formState.errors.experience?.message}
            options={EXPERIENCE_LEVELS.map((level) => ({
              value: level,
              label: t(`experienceLevels.${level}`),
            }))}
          />

          <SelectField
            control={control}
            name="niveau_etudes"
            label={t("offers.educationLevel")}
            placeholder={t("offers.educationLevel")}
            error={formState.errors.niveau_etudes?.message}
            options={(levels?.data ?? []).map((level) => ({
              value: level.code,
              label: level.nom,
            }))}
          />

          <SelectField
            control={control}
            name="disponibilite"
            label={t("seeker.availability")}
            placeholder={t("seeker.availability")}
            error={formState.errors.disponibilite?.message}
            options={AVAILABILITY.map((value) => ({
              value,
              label: t(`availabilityLevels.${value}`),
            }))}
          />

          <SelectField
            control={control}
            name="region_code"
            label={t("common.region")}
            placeholder={t("auth.selectRegion")}
            error={formState.errors.region_code?.message}
            options={(regions?.data ?? []).map((region) => ({
              value: region.code,
              label: region.nom,
            }))}
          />

          <FormField
            label={t("seeker.summary")}
            hint={t("seeker.summaryHint")}
            error={formState.errors.profil_resume?.message}
            className="sm:col-span-2"
          >
            {(field) => (
              <Textarea {...field} {...register("profil_resume")} rows={4} />
            )}
          </FormField>

          {failure ? (
            <p
              role="alert"
              className="rounded-lg bg-status-danger-subtle px-3 py-2.5 text-sm text-status-danger sm:col-span-2"
            >
              {failure}
            </p>
          ) : null}
          </DialogBody>

          <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            disabled={update.isPending}
            onClick={onClose}
          >
            {t("common.cancel")}
          </Button>
          <Button type="submit" disabled={update.isPending}>
            {update.isPending ? t("common.loading") : t("common.save")}
          </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
