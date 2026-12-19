"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Check, Info, UserPlus, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import {
  useForm,
  useWatch,
  type Control,
  type Path,
} from "react-hook-form";

import { CheckboxField } from "@/components/shared/CheckboxField";
import { FormField } from "@/components/shared/FormField";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { SelectField } from "@/components/shared/SelectField";
import { SuccessDialog } from "@/components/shared/SuccessDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  checkPasswordRules,
  employerRegistrationSchema,
  jobSeekerRegistrationSchema,
  type EmployerRegistrationValues,
  type JobSeekerRegistrationValues,
} from "@/features/auth/schemas";
import { formErrors, useRegister } from "@/features/auth/hooks";
import { useRegions, useSectors } from "@/features/reference/hooks";
import { cn } from "@/lib/utils";

type Tab = "demandeur" | "employeur";

/** S05 — public registration, job seeker or employer. */
export function RegistrationForm() {
  const t = useTranslations("auth");
  const [tab, setTab] = useState<Tab>("demandeur");

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
          <UserPlus className="size-5" aria-hidden="true" />
        </span>
        <p className="text-xl font-extrabold text-primary-dark">
          {t("registerTitle")}
        </p>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("registerSubtitle")}
      </p>

      <div
        role="tablist"
        aria-label={t("registerTitle")}
        className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-canvas p-1"
      >
        {(
          [
            { id: "demandeur", label: t("tabJobSeeker"), icon: UserPlus },
            { id: "employeur", label: t("tabEmployer"), icon: Building2 },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const isSelected = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors",
                "focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-surface",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        className="mt-5"
      >
        {tab === "demandeur" ? <JobSeekerFields /> : <EmployerFields />}
      </div>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        {t("alreadyHaveAccount")}{" "}
        <Link
          href="/connexion"
          className="rounded-sm font-semibold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          {t("signIn")}
        </Link>
      </p>
    </div>
  );
}

/**
 * What happens after the form is sent (§6.1).
 *
 * Both steps, not just the second: the visitor confirms their address
 * first, and only then does a counsellor see the file.
 */
function ValidationNotice() {
  const t = useTranslations("auth");
  return (
    <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-3 py-2.5 text-sm leading-6 text-status-info">
      <Info className="mt-1 size-4 shrink-0" aria-hidden="true" />
      {t("validationNotice")}
    </p>
  );
}

/**
 * Confirms the account in front of the page rather than under the form.
 *
 * As a line below the submit button it sat past the fold on a form this
 * long, so the visitor pressed "Créer mon compte" and saw nothing move.
 * Dismissing it is enough: the account exists either way, and the step
 * that remains is in the visitor's mailbox, not on this screen.
 */
function SubmittedNotice() {
  const t = useTranslations("auth");
  const [dismissed, setDismissed] = useState(false);

  return (
    <SuccessDialog
      open={!dismissed}
      title={t("registerDoneTitle")}
      description={t("registerCheckEmail")}
      onClose={() => setDismissed(true)}
    >
      <p className="text-xs text-muted-foreground">{t("registerDoneHint")}</p>
    </SuccessDialog>
  );
}

function JobSeekerFields() {
  const t = useTranslations("auth");
  const registration = useRegister();
  const { data: regions } = useRegions();

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<JobSeekerRegistrationValues>({
    resolver: zodResolver(jobSeekerRegistrationSchema),
  });

  // A 422 names the fields it rejected; put its messages on them.
  useEffect(() => {
    if (!registration.error) return;

    for (const [name, message] of Object.entries(
      formErrors(registration.error).fields,
    )) {
      setError(name as keyof JobSeekerRegistrationValues, { message });
    }
  }, [registration.error, setError]);

  const failure = registration.error
    ? formErrors(registration.error).message
    : null;

  return (
    <form method="post"
      onSubmit={handleSubmit((values) => {
        registration.mutate({
          nom: values.nom,
          prenom: values.prenom,
          email: values.email,
          telephone: values.telephone,
          password: values.password,
          region_code: values.region_code,
          role: "demandeur",
        });
      })}
      className="space-y-4"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={t("lastName")} error={errors.nom?.message} required>
          {(field) => (
            <Input {...field} {...register("nom")} autoComplete="family-name" />
          )}
        </FormField>
        <FormField
          label={t("firstName")}
          error={errors.prenom?.message}
          required
        >
          {(field) => (
            <Input {...field} {...register("prenom")} autoComplete="given-name" />
          )}
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label={t("birthDate")}
          error={errors.date_naissance?.message}
          required
        >
          {(field) => (
            <Input {...field} {...register("date_naissance")} type="date" />
          )}
        </FormField>
        <SelectField
          control={control}
          name="sexe"
          label={t("sex")}
          placeholder={t("selectSex")}
          error={errors.sexe?.message}
          required
          options={[
            { value: "masculin", label: t("sexMale") },
            { value: "feminin", label: t("sexFemale") },
          ]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label={t("phone")}
          error={errors.telephone?.message}
          required
        >
          {(field) => (
            <Input
              {...field}
              {...register("telephone")}
              type="tel"
              autoComplete="tel"
              placeholder={t("phonePlaceholder")}
            />
          )}
        </FormField>
        <FormField label={t("email")} error={errors.email?.message} required>
          {(field) => (
            <Input
              {...field}
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
            />
          )}
        </FormField>
      </div>

      <SelectField
        control={control}
        name="region_code"
        label={t("region")}
        placeholder={t("selectRegion")}
        error={errors.region_code?.message}
        required
        options={(regions?.data ?? []).map((region) => ({
          value: region.code,
          label: region.nom,
        }))}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label={t("password")}
          error={errors.password?.message}
          required
        >
          {(field) => (
            <>
              <PasswordInput
                {...field}
                {...register("password")}
                autoComplete="new-password"
              />
              <PasswordRules control={control} />
            </>
          )}
        </FormField>
        <FormField
          label={t("confirmPassword")}
          error={errors.password_confirmation?.message}
          required
        >
          {(field) => (
            <PasswordInput
              {...field}
              {...register("password_confirmation")}
              autoComplete="new-password"
            />
          )}
        </FormField>
      </div>

      <CheckboxField
        control={control}
        name="accept_terms"
        label={t("acceptTerms")}
        error={errors.accept_terms?.message}
      />

      {failure ? (
        <p
          role="alert"
          className="rounded-lg bg-status-danger-subtle px-3 py-2 text-sm text-status-danger"
        >
          {failure}
        </p>
      ) : null}
      {registration.isSuccess ? <SubmittedNotice /> : null}

      <Button type="submit" variant="accent" className="w-full">
        <UserPlus aria-hidden="true" />
        {t("submitRegister")}
      </Button>

      <ValidationNotice />
    </form>
  );
}

function EmployerFields() {
  const t = useTranslations("auth");
  const registration = useRegister();
  const { data: regions } = useRegions();
  const { data: sectors } = useSectors();

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<EmployerRegistrationValues>({
    resolver: zodResolver(employerRegistrationSchema),
  });

  useEffect(() => {
    if (!registration.error) return;

    for (const [name, message] of Object.entries(
      formErrors(registration.error).fields,
    )) {
      setError(name as keyof EmployerRegistrationValues, { message });
    }
  }, [registration.error, setError]);

  const failure = registration.error
    ? formErrors(registration.error).message
    : null;

  return (
    <form method="post"
      onSubmit={handleSubmit((values) => {
        // The form collects one name for the company's representative; the
        // endpoint takes a given name and a surname.
        const [prenom = "", ...rest] = values.representant.trim().split(/\s+/);

        registration.mutate({
          nom: rest.join(" ") || prenom,
          prenom,
          email: values.email,
          telephone: values.telephone,
          password: values.password,
          region_code: values.region_code,
          role: "employeur",
          // The company itself. These were collected and dropped: an
          // employer who registered ended up with no company at all.
          raison_sociale: values.raison_sociale,
          rccm: values.rccm,
          nif: values.nif,
          secteur: values.secteur,
        });
      })}
      className="space-y-4"
      noValidate
    >
      <FormField
        label={t("companyName")}
        error={errors.raison_sociale?.message}
        required
      >
        {(field) => (
          <Input
            {...field}
            {...register("raison_sociale")}
            autoComplete="organization"
            placeholder={t("companyNamePlaceholder")}
          />
        )}
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={t("rccm")} error={errors.rccm?.message} required>
          {(field) => (
            <Input
              {...field}
              {...register("rccm")}
              placeholder={t("rccmPlaceholder")}
            />
          )}
        </FormField>
        {/* Beside the RCCM: the agency identifies a company by both its
            trade register entry and its tax number. */}
        <FormField label={t("nif")} error={errors.nif?.message} required>
          {(field) => (
            <Input
              {...field}
              {...register("nif")}
              placeholder={t("nifPlaceholder")}
            />
          )}
        </FormField>
        <SelectField
          control={control}
          name="secteur"
          label={t("sector")}
          placeholder={t("selectSector")}
          error={errors.secteur?.message}
          required
          options={(sectors?.data ?? []).map((sector) => ({
            value: sector.code,
            label: sector.nom,
          }))}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          control={control}
          name="region_code"
          label={t("region")}
          placeholder={t("selectRegion")}
          error={errors.region_code?.message}
          required
          options={(regions?.data ?? []).map((region) => ({
            value: region.code,
            label: region.nom,
          }))}
        />
        <FormField
          label={t("representative")}
          error={errors.representant?.message}
          required
        >
          {(field) => <Input {...field} {...register("representant")} />}
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={t("email")} error={errors.email?.message} required>
          {(field) => (
            <Input
              {...field}
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
            />
          )}
        </FormField>
        <FormField
          label={t("phone")}
          error={errors.telephone?.message}
          required
        >
          {(field) => (
            <Input
              {...field}
              {...register("telephone")}
              type="tel"
              placeholder={t("phonePlaceholder")}
            />
          )}
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label={t("password")}
          error={errors.password?.message}
          required
        >
          {(field) => (
            <>
              <PasswordInput
                {...field}
                {...register("password")}
                autoComplete="new-password"
              />
              <PasswordRules control={control} />
            </>
          )}
        </FormField>
        <FormField
          label={t("confirmPassword")}
          error={errors.password_confirmation?.message}
          required
        >
          {(field) => (
            <PasswordInput
              {...field}
              {...register("password_confirmation")}
              autoComplete="new-password"
            />
          )}
        </FormField>
      </div>

      <CheckboxField
        control={control}
        name="accept_terms"
        label={t("acceptTerms")}
        error={errors.accept_terms?.message}
      />

      {failure ? (
        <p
          role="alert"
          className="rounded-lg bg-status-danger-subtle px-3 py-2 text-sm text-status-danger"
        >
          {failure}
        </p>
      ) : null}
      {registration.isSuccess ? <SubmittedNotice /> : null}

      <Button type="submit" variant="accent" className="w-full">
        <Building2 aria-hidden="true" />
        {t("submitRegister")}
      </Button>

      <ValidationNotice />
    </form>
  );
}

/**
 * The password rules, ticking as they are met.
 *
 * They were enforced and never shown, so the only way to learn them was
 * to submit and read "le mot de passe ne respecte pas les règles", which
 * does not say which rule was broken.
 */
function PasswordRules<T extends { password: string }>({
  control,
}: {
  control: Control<T>;
}) {
  const t = useTranslations("auth");
  const value = useWatch({
    control,
    // Both forms name the field the same; the generic keeps each one's
    // own values typed rather than widening either to any.
    name: "password" as Path<T>,
  }) as string | undefined;
  const met = checkPasswordRules(value ?? "");

  const rules = [
    { ok: met.length, label: t("ruleLength") },
    { ok: met.upper, label: t("ruleUpper") },
    { ok: met.lower, label: t("ruleLower") },
    { ok: met.digit, label: t("ruleDigit") },
  ];

  return (
    // Laid out as chips that wrap: in two fixed columns each rule broke
    // across two lines and the tick drifted to the middle of them.
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
      {rules.map((rule) => (
        <li
          key={rule.label}
          className={`flex items-center gap-1.5 text-xs whitespace-nowrap ${
            rule.ok ? "text-status-success" : "text-muted-foreground"
          }`}
        >
          {rule.ok ? (
            <Check className="size-3.5 shrink-0" strokeWidth={2.6} aria-hidden="true" />
          ) : (
            <X className="size-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
          )}
          {rule.label}
        </li>
      ))}
    </ul>
  );
}
