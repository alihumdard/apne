"use client";

import { FlaskConical } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { REGIONS, ROLES, type RegionCode, type Role } from "@/config/roles";
import { useSession } from "@/features/auth/session-provider";

const NATIONAL = "__national__";

/**
 * Development-only preview of the 7 roles and 8 regions.
 *
 * Changing either clears the React Query cache (see app/providers.tsx) because
 * cached rows belong to the previous scope. Without that, switching from
 * administrator to counsellor would briefly show the administrator's data.
 */
export function RoleSwitcher() {
  const t = useTranslations();
  const { session, setSession } = useSession();

  if (process.env.NODE_ENV === "production") return null;

  return (
    <div
      className="flex items-center gap-2 rounded-lg border border-dashed border-accent bg-accent-subtle px-2 py-1.5"
      title={t("devTools.description")}
    >
      <FlaskConical
        className="size-4 shrink-0 text-accent-hover"
        aria-hidden="true"
      />

      <Select
        value={session.role}
        onValueChange={(role) =>
          setSession({ ...session, role: role as Role })
        }
      >
        <SelectTrigger
          aria-label={t("devTools.role")}
          className="h-8 w-auto min-w-44 border-0 bg-transparent text-xs font-semibold"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ROLES.map((role) => (
            <SelectItem key={role} value={role}>
              {t(`roles.${role}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={session.regionCode ?? NATIONAL}
        onValueChange={(region) =>
          setSession({
            ...session,
            regionCode: region === NATIONAL ? null : (region as RegionCode),
          })
        }
      >
        <SelectTrigger
          aria-label={t("devTools.region")}
          className="h-8 w-auto min-w-36 border-0 bg-transparent text-xs font-semibold"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={NATIONAL}>{t("devTools.nationalScope")}</SelectItem>
          {REGIONS.map((region) => (
            <SelectItem key={region.code} value={region.code}>
              {region.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
