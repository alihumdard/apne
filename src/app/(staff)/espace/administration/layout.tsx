import type { ReactNode } from "react";

import { AdminTabs } from "@/features/admin/components/AdminTabs";

/**
 * The administration section.
 *
 * Its screens shared no navigation: the sidebar linked only to the user
 * accounts, so roles, the audit log, the matching weights and the visa
 * circuit could be reached by typing their address and no other way.
 */
export default function AdministrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="space-y-5">
      <AdminTabs />
      {children}
    </div>
  );
}
