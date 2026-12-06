import type { ReactNode } from "react";

import { AppShell } from "@/components/shared/AppShell";
import { STAFF_ROLES } from "@/config/roles";
import { RequireRole } from "@/features/auth/RequireRole";

/**
 * ANPE staff workspace (administrator, director, counsellor, visa officer,
 * ministry representative). The sidebar filters itself by role.
 */
export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell navKey="staff">
      <RequireRole allowed={STAFF_ROLES}>{children}</RequireRole>
    </AppShell>
  );
}
