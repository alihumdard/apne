import type { ReactNode } from "react";

import { AppShell } from "@/components/shared/AppShell";

/** Job seeker space (S07–S11). */
export default function JobSeekerLayout({ children }: { children: ReactNode }) {
  return <AppShell navKey="jobSeeker">{children}</AppShell>;
}
