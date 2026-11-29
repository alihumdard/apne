import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ActivationForm } from "@/features/auth/components/ActivationForm";
import { AuthLayout } from "@/features/auth/components/AuthLayout";

export const metadata: Metadata = {
  title: "Activation du compte agent",
};

/** S06 — staff account activation. */
export default async function ActivationPage() {
  const t = await getTranslations("auth");

  return (
    <AuthLayout title={t("activationTitle")}>
      <ActivationForm />
    </AuthLayout>
  );
}
