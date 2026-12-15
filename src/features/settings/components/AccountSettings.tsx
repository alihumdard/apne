"use client";

import {
  Bell,
  CheckCircle2,
  Globe,
  Loader2,
  LogOut,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { SettingsSection } from "@/components/shared/SettingsSection";
import { ToggleRow } from "@/components/shared/ToggleRow";
import { REGIONS } from "@/config/roles";
import { useSession } from "@/features/auth/session-provider";

/** One switchable notification, named by its translation key. */
export type NotificationOption = {
  key: string;
  defaultOn: boolean;
};

/**
 * S11 / S16 — the account settings screen, shared by the job seeker and the
 * employer.
 *
 * The two differ only in which notifications they offer and in the extra block
 * each adds, so both are props rather than two near-identical screens.
 *
 * Saving is local for now: the mock layer has no settings endpoint, and a
 * button that silently did nothing would be worse than one that shows the
 * state it would send.
 */
export function AccountSettings({
  namespace,
  notifications,
  children,
}: {
  namespace: "seeker" | "employer";
  notifications: NotificationOption[];
  children?: React.ReactNode;
}) {
  const t = useTranslations(namespace);
  const tc = useTranslations("common");
  const { session, isHydrated } = useSession();

  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(notifications.map((item) => [item.key, item.defaultOn])),
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const region = REGIONS.find((item) => item.code === session.regionCode);

  if (!isHydrated) {
    return <Skeleton className="h-[42rem] rounded-xl" />;
  }

  async function onSave() {
    setSaving(true);
    setSaved(false);
    // Stands in for the mutation until the settings endpoint exists.
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSaving(false);
    setSaved(true);
  }

  return (
    <div className="space-y-5">
      <SettingsSection
        icon={UserRound}
        title={t("settingsAccount")}
        hint={t("settingsAccountHint")}
      >
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <Field
            label={t("settingsEmail")}
            value={`${session.prenom.toLowerCase()}.${session.nom.toLowerCase()}@exemple.ne`}
          />
          <Field label={t("settingsPhone")} value="+227 00 00 00 00" />
          <Field
            label={t("settingsRegion")}
            value={region?.name ?? "—"}
          />
          {session.publicId ? (
            <Field label="Identifiant" value={session.publicId} mono />
          ) : null}
        </dl>
      </SettingsSection>

      <SettingsSection
        icon={ShieldCheck}
        title={t("settingsSecurity")}
        hint={t("settingsSecurityHint")}
      >
        <div className="grid max-w-xl gap-4">
          <LabelledField label={t("settingsCurrentPassword")}>
            {(id) => <PasswordInput id={id} autoComplete="current-password" />}
          </LabelledField>
          <LabelledField
            label={t("settingsNewPassword")}
            hint={t("settingsPasswordHint")}
          >
            {(id) => <PasswordInput id={id} autoComplete="new-password" />}
          </LabelledField>
          <LabelledField label={t("settingsConfirmPassword")}>
            {(id) => <PasswordInput id={id} autoComplete="new-password" />}
          </LabelledField>
          <div>
            <Button variant="outline" size="sm" type="button">
              {t("settingsChangePassword")}
            </Button>
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          <p className="text-sm font-medium">{t("settingsSessions")}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-canvas px-3 py-2.5">
            <span className="flex min-w-0 items-center gap-2 text-sm">
              <Monitor className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate">{t("settingsSessionCurrent")}</span>
            </span>
            <Button variant="ghost" size="sm" type="button">
              <LogOut aria-hidden="true" />
              {t("settingsSessionSignOutAll")}
            </Button>
          </div>
        </div>
      </SettingsSection>

      <SettingsSection
        icon={Bell}
        title={t("settingsNotifications")}
        hint={t("settingsNotificationsHint")}
      >
        <div className="divide-y divide-border">
          {notifications.map((item) => (
            <ToggleRow
              key={item.key}
              label={t(item.key)}
              checked={enabled[item.key] ?? false}
              onCheckedChange={(next) => {
                setEnabled((current) => ({ ...current, [item.key]: next }));
                setSaved(false);
              }}
            />
          ))}
        </div>
      </SettingsSection>

      {children}

      <SettingsSection
        icon={Globe}
        title={t("settingsPreferences")}
        hint={t("settingsPreferencesHint")}
      >
        <LabelledField
          label={t("settingsLanguage")}
          hint={t("settingsLanguageHint")}
          className="max-w-xs"
        >
          {(id) => <Input id={id} value="Français" readOnly />}
        </LabelledField>
      </SettingsSection>

      <SettingsSection
        icon={ShieldAlert}
        title={t("settingsDanger")}
        hint={t("settingsDangerHint")}
      >
        <p className="text-sm text-muted-foreground">
          {t("settingsDeactivateHint")}
        </p>
        <div className="mt-3">
          <Button variant="outline" size="sm" type="button" className="text-status-danger">
            {t("settingsDeactivate")}
          </Button>
        </div>
      </SettingsSection>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" onClick={onSave} disabled={saving}>
          {saving ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : null}
          {tc("save")}
        </Button>
        {saved ? (
          <span className="flex items-center gap-1.5 text-sm text-status-success">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            {t("settingsSaved")}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className={`mt-0.5 truncate text-sm ${mono ? "font-mono" : ""}`}>
        {value}
      </dd>
    </div>
  );
}

/** A label bound to one control, without pulling in react-hook-form. */
function LabelledField({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: (id: string) => React.ReactNode;
}) {
  const id = `field-${label.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <div className={`space-y-1.5 ${className ?? ""}`}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children(id)}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
