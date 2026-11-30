"use client";

import { Users } from "lucide-react";
import { useTranslations } from "next-intl";

import { SettingsSection } from "@/components/shared/SettingsSection";
import {
  AccountSettings,
  type NotificationOption,
} from "@/features/settings/components/AccountSettings";

const NOTIFICATIONS: NotificationOption[] = [
  { key: "settingsNotifyApplications", defaultOn: true },
  { key: "settingsNotifyOfferStatus", defaultOn: true },
  { key: "settingsNotifyVisas", defaultOn: true },
  { key: "settingsNotifyNewsletter", defaultOn: false },
];

/**
 * S16 — the employer's settings.
 *
 * Team accounts are managed on « Mon entreprise », so this block points there
 * rather than duplicating the table.
 */
export function EmployerSettings() {
  const t = useTranslations("employer");

  return (
    <AccountSettings namespace="employer" notifications={NOTIFICATIONS}>
      <SettingsSection icon={Users} title={t("settingsTeam")}>
        <p className="text-sm text-muted-foreground">{t("settingsTeamHint")}</p>
      </SettingsSection>
    </AccountSettings>
  );
}
