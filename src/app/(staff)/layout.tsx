import type { ReactNode } from "react";

import { AppShell } from "@/components/shared/AppShell";

/**
 * ANPE staff workspace (administrator, director, counsellor, visa officer,
 * ministry representative). The sidebar filters itself by role.
 */
export default function StaffLayout({ children }: { children: ReactNode }) {
  return <AppShell navKey="staff">{children}</AppShell>;
}
