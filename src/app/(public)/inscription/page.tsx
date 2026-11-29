import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { RegistrationForm } from "@/features/auth/components/RegistrationForm";

export const metadata: Metadata = {
  title: "Créer un compte",
};

/** S05 — public registration. */
export default async function InscriptionPage() {
  const t = await getTranslations("auth");

  return (
    <AuthLayout title={t("registerTitle")}>
      <RegistrationForm />
    </AuthLayout>
  );
}
