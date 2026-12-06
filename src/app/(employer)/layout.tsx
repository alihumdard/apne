import type { ReactNode } from "react";

import { AppShell } from "@/components/shared/AppShell";
import { RequireRole } from "@/features/auth/RequireRole";

/** Employer space (S12–S16). */
export default function EmployerLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell navKey="employer">
      <RequireRole allowed={["employeur"]}>{children}</RequireRole>
    </AppShell>
  );
}
