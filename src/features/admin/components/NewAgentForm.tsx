"use client";

import { Copy, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { FormField } from "@/components/shared/FormField";
import { SelectField } from "@/components/shared/SelectField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  useActivationCode,
  useCreateStaffAccount,
} from "@/features/admin/hooks";
import { formErrors } from "@/features/auth/hooks";
import { useOffices, useRegions } from "@/features/reference/hooks";
import { STAFF_ROLES } from "@/config/roles";
import { ACTIVATION_CODE_VALIDITY_DAYS } from "@/config/workflows";

type Values = {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  role: string;
  region_code: string;
  bureau: string;
};

const EMPTY: Values = {
  prenom: "",
  nom: "",
  email: "",
  telephone: "",
  role: "conseiller",
  region_code: "",
  bureau: "",
};

/**
 * S22 — the administrator adds an agent and hands over its code.
 *
 * Two steps, in order: the account is created pending, and the code is
 * minted for it afterwards. The plain code exists only in the response
 * that mints it — only its hash is stored — so it is shown once, here,
 * and the administrator passes it on.
 *
 * In a dialog behind a button, not a panel always open: adding an agent
 * is occasional, and six fields standing open beneath the list of
 * accounts was most of the page for something rarely used. It is
 * Radix's Dialog rather than the native <dialog>, which cannot hold a
 * Radix Select — see components/ui/dialog.
 */
export function NewAgentForm() {
  const t = useTranslations();
  const create = useCreateStaffAccount();
  const issue = useActivationCode();
  const { data: regions } = useRegions();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const { register, control, handleSubmit, setError, reset, formState } =
    useForm<Values>({ defaultValues: EMPTY });

  // Only an open dialog needs the bureaux, and the list is behind a token.
  const { data: offices } = useOffices(open);

  // useWatch rather than watch(), which re-renders the whole form and
  // cannot be depended on from a memo.
  const chosenRegion = useWatch({ control, name: "region_code" });

  /**
   * The bureaux worth offering for the region in hand.
   *
   * A regional account belongs to a unit of its own region, but the
   * headquarters serves every region, so those stay on the list whatever
   * is chosen. With no region picked, the account is national and the
   * whole chart applies.
   */
  const bureaux = useMemo(() => {
    const all = offices?.data ?? [];
    if (!chosenRegion) return all;

    return all.filter(
      (office) =>
        office.region_code === chosenRegion ||
        office.type === "direction_generale" ||
        office.type === "direction_centrale" ||
        office.type === "service",
    );
  }, [offices, chosenRegion]);

  // A 422 names the fields it rejected — a duplicate address, most often.
  useEffect(() => {
    if (!create.error) return;
    for (const [name, message] of Object.entries(
      formErrors(create.error).fields,
    )) {
      setError(name as keyof Values, { message });
    }
  }, [create.error, setError]);

  const failure = create.error ? formErrors(create.error).message : null;
  const code = issue.data?.data.code ?? null;
  const busy = create.isPending || issue.isPending;

  const close = () => {
    setOpen(false);
    // Leave the next opening a clean form, but only after the dialog
    // has gone, so the code is not seen to vanish first.
    window.setTimeout(() => {
      issue.reset();
      create.reset();
      setCopied(false);
      reset(EMPTY);
    }, 200);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => (next ? setOpen(true) : close())}
    >
      <DialogTrigger asChild>
        <Button variant="accent">
          <UserPlus aria-hidden="true" />
          {t("admin.newAgent")}
        </Button>
      </DialogTrigger>

      <DialogContent closeLabel={t("common.close")}>
        <DialogHeader>
          <DialogTitle>{t("admin.newAgent")}</DialogTitle>
          <DialogDescription>{t("admin.newAgentHint")}</DialogDescription>
        </DialogHeader>

        <DialogBody className="space-y-4">
        {code ? (
          <>
            <div className="rounded-lg border border-border-subtle p-4 text-center">
              <p className="text-xs font-semibold text-muted-foreground">
                {t("admin.generatedCode")}
              </p>
              <p className="mt-2 font-mono text-2xl font-extrabold tracking-widest text-primary">
                {code}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => {
                  navigator.clipboard?.writeText(code).catch(() => {});
                  setCopied(true);
                }}
              >
                <Copy aria-hidden="true" />
                {copied ? t("admin.codeCopied") : t("admin.copyCode")}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              {t("admin.singleUseCode", {
                days: ACTIVATION_CODE_VALIDITY_DAYS,
              })}
            </p>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                issue.reset();
                create.reset();
                setCopied(false);
                reset(EMPTY);
              }}
            >
              <UserPlus aria-hidden="true" />
              {t("admin.newAgent")}
            </Button>
          </>
        ) : (
          <form
            className="space-y-4"
            noValidate
            onSubmit={handleSubmit((values) =>
              create.mutate(
                {
                  prenom: values.prenom,
                  nom: values.nom,
                  email: values.email,
                  telephone: values.telephone || null,
                  role: values.role,
                  region_code: values.region_code || null,
                  bureau: values.bureau ? Number(values.bureau) : null,
                },
                {
                  // The code is minted for the account that was just
                  // created, so it waits for the matricule.
                  onSuccess: (created) =>
                    issue.mutate(created.data.matricule),
                },
              ),
            )}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <FormField
                label={t("auth.firstName")}
                error={formState.errors.prenom?.message}
                required
              >
                {(field) => <Input {...field} {...register("prenom")} />}
              </FormField>
              <FormField
                label={t("auth.lastName")}
                error={formState.errors.nom?.message}
                required
              >
                {(field) => <Input {...field} {...register("nom")} />}
              </FormField>
            </div>

            <FormField
              label={t("common.email")}
              error={formState.errors.email?.message}
              required
            >
              {(field) => (
                <Input {...field} {...register("email")} type="email" />
              )}
            </FormField>

            <FormField
              label={t("common.phone")}
              error={formState.errors.telephone?.message}
            >
              {(field) => <Input {...field} {...register("telephone")} />}
            </FormField>

            <SelectField
              control={control}
              name="role"
              label={t("common.role")}
              placeholder={t("common.role")}
              required
              error={formState.errors.role?.message}
              options={STAFF_ROLES.map((role) => ({
                value: role,
                label: t(`roles.${role}`),
              }))}
            />

            <SelectField
              control={control}
              name="region_code"
              label={t("common.region")}
              placeholder={t("admin.nationalScope")}
              error={formState.errors.region_code?.message}
              options={(regions?.data ?? []).map((region) => ({
                value: region.code,
                label: region.nom,
              }))}
            />

            {/* §6.2 attaches an account to a bureau as well as a region.
                Picking a region narrows the list to the units that sit in
                it, plus the headquarters, which serves every region. */}
            <SelectField
              control={control}
              name="bureau"
              label={t("common.office")}
              placeholder={t("admin.noOffice")}
              error={formState.errors.bureau?.message}
              options={bureaux.map((office) => ({
                value: String(office.id),
                label: office.sigle
                  ? `${office.sigle} — ${office.nom}`
                  : office.nom,
              }))}
            />

            {failure ? (
              <p
                role="alert"
                className="rounded-lg bg-status-danger-subtle px-3 py-2.5 text-sm text-status-danger"
              >
                {failure}
              </p>
            ) : null}

            <p className="text-xs text-muted-foreground">
              {t("admin.singleUseCode", {
                days: ACTIVATION_CODE_VALIDITY_DAYS,
              })}
            </p>

            <Button
              type="submit"
              variant="accent"
              className="w-full"
              disabled={busy}
            >
              <UserPlus aria-hidden="true" />
              {busy ? t("common.loading") : t("admin.createAccount")}
            </Button>
          </form>
        )}
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}
