import type { ReactNode } from "react";

import { AppShell } from "@/components/shared/AppShell";

/** Employer space (S12–S16). */
export default function EmployerLayout({ children }: { children: ReactNode }) {
  return <AppShell navKey="employer">{children}</AppShell>;
}
