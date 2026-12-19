"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check, CheckCircle2, Info, KeyRound, X } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { FormField } from "@/components/shared/FormField";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Stepper } from "@/components/shared/Stepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ACTIVATION_CODE_VALIDITY_DAYS } from "@/config/workflows";
import {
  activationCodeSchema,
  activationPasswordSchema,
  checkPasswordRules,
  type ActivationCodeValues,
  type ActivationPasswordValues,
} from "@/features/auth/schemas";
import { cn } from "@/lib/utils";

/**
 * S06 — staff account activation.
 *
 * Staff never self-register: an administrator creates the account and the
 * platform issues a single-use code valid for 7 days (architecture §6.2).
 */
export function ActivationForm() {
  const t = useTranslations("auth");
  const [step, setStep] = useState(0);
  const [agent, setAgent] = useState<string | null>(null);

  const steps = [
    { key: "code", label: t("activationStep1") },
    { key: "password", label: t("activationStep2") },
    { key: "done", label: t("activationStep3") },
  ];

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
          <KeyRound className="size-5" aria-hidden="true" />
        </span>
        <p className="text-xl font-extrabold text-primary-dark">
          {t("activationTitle")}
        </p>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("activationSubtitle")}
      </p>

      <Stepper steps={steps} currentIndex={step} className="mt-7" />

      <div className="mt-7">
        {step === 0 ? (
          <CodeStep
            onVerified={(name) => {
              setAgent(name);
              setStep(1);
            }}
          />
        ) : null}

        {step === 1 ? (
          <PasswordStep agent={agent} onDone={() => setStep(2)} />
        ) : null}

        {step === 2 ? <DoneStep /> : null}
      </div>
    </div>
  );
}

function CodeStep({ onVerified }: { onVerified: (agent: string) => void }) {
  const t = useTranslations("auth");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ActivationCodeValues>({
    resolver: zodResolver(activationCodeSchema),
    defaultValues: { code: "" },
  });

  return (
    <form method="post"
      // Prototype: any well-formed code resolves to the sample agent from the
      // mockups. A real activation checks the hashed code server-side.
      onSubmit={handleSubmit(() => onVerified("Ibrahim Soumana"))}
      className="space-y-4"
      noValidate
    >
      <FormField
        label={t("activationCode")}
        error={errors.code?.message}
        hint={t("activationCodeHint")}
        required
      >
        {(field) => (
          <Input
            {...field}
            {...register("code")}
            placeholder={t("activationCodePlaceholder")}
            autoComplete="one-time-code"
            className="font-mono tracking-widest uppercase"
          />
        )}
      </FormField>

      <p className="flex items-start gap-2 rounded-lg bg-status-info-subtle px-3 py-2.5 text-sm text-status-info">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Code à usage unique, valable {ACTIVATION_CODE_VALIDITY_DAYS} jours.
      </p>

      <Button type="submit" className="w-full">
        {t("verifyCode")}
      </Button>

      <Button asChild variant="ghost" className="w-full">
        <Link href="/connexion">
          <ArrowLeft aria-hidden="true" />
          {t("signIn")}
        </Link>
      </Button>
    </form>
  );
}

function PasswordStep({
  agent,
  onDone,
}: {
  agent: string | null;
  onDone: () => void;
}) {
  const t = useTranslations("auth");
  const [password, setPassword] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ActivationPasswordValues>({
    resolver: zodResolver(activationPasswordSchema),
    defaultValues: { password: "", password_confirmation: "" },
  });

  const rules = checkPasswordRules(password);
  const ruleItems = [
    { key: "length", label: t("ruleLength"), met: rules.length },
    { key: "upper", label: t("ruleUpper"), met: rules.upper },
    { key: "lower", label: t("ruleLower"), met: rules.lower },
    { key: "digit", label: t("ruleDigit"), met: rules.digit },
  ];

  const passwordField = register("password");

  return (
    <form method="post" onSubmit={handleSubmit(onDone)} className="space-y-4" noValidate>
      {agent ? (
        <p className="flex items-center gap-2 rounded-lg bg-status-success-subtle px-3 py-2.5 text-sm text-status-success">
          <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
          <span>
            Agent : <strong>{agent}</strong>
          </span>
        </p>
      ) : null}

      <FormField
        label={t("newPassword")}
        error={errors.password?.message}
        required
      >
        {(field) => (
          <PasswordInput
            {...field}
            {...passwordField}
            autoComplete="new-password"
            onChange={(event) => {
              passwordField.onChange(event);
              setPassword(event.target.value);
            }}
          />
        )}
      </FormField>

      <FormField
        label={t("confirmNewPassword")}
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

      <div className="rounded-lg border border-border-subtle p-3">
        <p className="text-xs font-semibold text-foreground">
          {t("passwordRules")}
        </p>
        <ul className="mt-2 space-y-1">
          {ruleItems.map((rule) => (
            <li
              key={rule.key}
              className={cn(
                "flex items-center gap-2 text-xs",
                rule.met ? "text-status-success" : "text-muted-foreground",
              )}
            >
              {rule.met ? (
                <Check className="size-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <X className="size-3.5 shrink-0" aria-hidden="true" />
              )}
              {rule.label}
            </li>
          ))}
        </ul>
      </div>

      <Button type="submit" className="w-full">
        <KeyRound aria-hidden="true" />
        {t("activateAccount")}
      </Button>
    </form>
  );
}

function DoneStep() {
  const t = useTranslations("auth");

  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-status-success-subtle text-status-success">
        <CheckCircle2 className="size-7" aria-hidden="true" />
      </span>
      <p className="font-bold text-primary-dark">{t("activationSuccess")}</p>
      <p className="max-w-sm text-sm text-muted-foreground">
        {t("activationSuccessHint")}
      </p>
      <Button asChild className="mt-2">
        <Link href="/connexion">{t("signIn")}</Link>
      </Button>
    </div>
  );
}
