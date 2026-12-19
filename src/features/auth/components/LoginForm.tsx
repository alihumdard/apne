"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField } from "@/components/shared/CheckboxField";
import { FormField } from "@/components/shared/FormField";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formErrors, useLogin } from "@/features/auth/hooks";
import { loginSchema, type LoginValues } from "@/features/auth/schemas";

/** S04 — sign in. */
export function LoginForm() {
  const t = useTranslations("auth");
  const login = useLogin();

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = handleSubmit((values) => {
    login.mutate({ email: values.email, password: values.password });
  });

  // A 422 carries per-field messages; put them on the fields they name.
  useEffect(() => {
    if (!login.error) return;

    for (const [name, message] of Object.entries(
      formErrors(login.error).fields,
    )) {
      setError(name as keyof LoginValues, { message });
    }
  }, [login.error, setError]);

  const failure = login.error ? formErrors(login.error).message : null;

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
          <LogIn className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xl font-extrabold text-primary-dark">
            {t("loginTitle")}
          </p>
        </div>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("loginSubtitle")}
      </p>

      {/* method="post": before hydration a click submits the form
          natively, and a GET would put the password in the address bar,
          the browser history and the access log. POST keeps it in the
          body; React takes over once it has loaded. */}
      <form method="post" onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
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
          label={t("password")}
          error={errors.password?.message}
          required
        >
          {(field) => (
            <PasswordInput
              {...field}
              {...register("password")}
              autoComplete="current-password"
              placeholder={t("passwordPlaceholder")}
            />
          )}
        </FormField>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <CheckboxField
            control={control}
            name="remember"
            label={t("rememberMe")}
          />
          <Link
            href="/connexion"
            className="rounded-sm text-sm font-semibold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            {t("forgotPassword")}
          </Link>
        </div>

        {failure ? (
          <p
            role="alert"
            className="rounded-lg bg-status-danger-subtle px-3 py-2 text-sm text-status-danger"
          >
            {failure}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={isSubmitting || login.isPending}>
          <LogIn aria-hidden="true" />
          {t("signIn")}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">{t("or")}</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button asChild variant="outline">
          <Link href="/inscription">
            <UserPlus aria-hidden="true" />
            {t("createAccount")}
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/activation">
            <KeyRound aria-hidden="true" />
            {t("activateStaff")}
          </Link>
        </Button>
      </div>
    </div>
  );
}
