import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Connexion",
};

/** S04 — sign in. */
export default async function ConnexionPage() {
  const t = await getTranslations("auth");

  return (
    <AuthLayout title={t("loginTitle")}>
      <LoginForm />
    </AuthLayout>
  );
}
