import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { Skeleton } from "@/components/ui/skeleton";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { EmailVerification } from "@/features/auth/components/EmailVerification";

export const metadata: Metadata = {
  title: "Confirmation de l'adresse e-mail",
};

/**
 * §6.1 — where the confirmation link lands.
 *
 * The token arrives in the query string, which `useSearchParams` reads, so
 * the result sits behind a Suspense boundary and the shell above it stays
 * prerendered.
 */
export default async function EmailVerificationPage() {
  const t = await getTranslations("auth");

  return (
    <AuthLayout title={t("verifyEmailTitle")} compact>
      <Suspense fallback={<Skeleton className="h-48 rounded-xl" />}>
        <EmailVerification />
      </Suspense>
    </AuthLayout>
  );
}
