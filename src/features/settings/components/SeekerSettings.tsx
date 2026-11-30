"use client";

import { Eye } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { SettingsSection } from "@/components/shared/SettingsSection";
import { ToggleRow } from "@/components/shared/ToggleRow";
import {
  AccountSettings,
  type NotificationOption,
} from "@/features/settings/components/AccountSettings";

const NOTIFICATIONS: NotificationOption[] = [
  { key: "settingsNotifyOffers", defaultOn: true },
  { key: "settingsNotifyApplications", defaultOn: true },
  { key: "settingsNotifyCard", defaultOn: true },
  { key: "settingsNotifyNewsletter", defaultOn: false },
];

/**
 * S11 — the job seeker's settings.
 *
 * Adds profile visibility, which only a job seeker has: an employer's record
 * is visible to the agency by definition.
 */
export function SeekerSettings() {
  const t = useTranslations("seeker");
  const [visible, setVisible] = useState(true);

  return (
    <AccountSettings namespace="seeker" notifications={NOTIFICATIONS}>
      <SettingsSection icon={Eye} title={t("settingsVisibility")}>
        <ToggleRow
          label={t("settingsVisibility")}
          hint={t("settingsVisibilityHint")}
          checked={visible}
          onCheckedChange={setVisible}
        />
      </SettingsSection>
    </AccountSettings>
  );
}
