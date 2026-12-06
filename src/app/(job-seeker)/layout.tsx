import type { ReactNode } from "react";

import { AppShell } from "@/components/shared/AppShell";
import { RequireRole } from "@/features/auth/RequireRole";

/** Job seeker space (S07–S11). */
export default function JobSeekerLayout({ children }: { children: ReactNode }) {
  return (
    <AppShell navKey="jobSeeker">
      <RequireRole allowed={["demandeur"]}>{children}</RequireRole>
    </AppShell>
  );
}
