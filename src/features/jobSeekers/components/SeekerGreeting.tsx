"use client";

import { LayoutDashboard } from "lucide-react";
import { useTranslations } from "next-intl";

import { PageHeader } from "@/components/shared/PageHeader";
import { useSession } from "@/features/auth/session-provider";

/**
 * The dashboard's own header.
 *
 * It greets by name, which has to come from the signed-in session: the
 * page read a mock fixture, so every job seeker was greeted as whoever
 * the fixture happened to name.
 */
export function SeekerGreeting() {
  const t = useTranslations("seeker");
  const { session } = useSession();

  return (
    <PageHeader
      title={t("welcome", { name: session.prenom })}
      subtitle={t("welcomeSubtitle")}
      icon={LayoutDashboard}
      breadcrumb={[{ label: t("dashboardTitle") }]}
    />
  );
}
