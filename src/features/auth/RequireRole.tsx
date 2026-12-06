"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { ROLE_HOME, type Role } from "@/config/roles";
import { useSession } from "@/features/auth/session-provider";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Keeps a workspace to the roles it belongs to.
 *
 * None of the three zones checked: an employer could open the job
 * seeker's ANPE card, and a job seeker could open the administration
 * screens. The server refuses the data either way, so what they met was
 * an empty screen rather than a refusal — confusing, and it implied
 * access that is not theirs.
 */
export function RequireRole({
  allowed,
  children,
}: {
  allowed: readonly Role[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { session, isHydrated } = useSession();

  const permitted = allowed.includes(session.role);

  useEffect(() => {
    // Wait for the stored session: before it is read every role looks
    // like the default one, and redirecting then would bounce the very
    // people who belong here.
    if (!isHydrated || permitted) return;
    router.replace(ROLE_HOME[session.role] ?? "/");
  }, [isHydrated, permitted, router, session.role]);

  if (!isHydrated || !permitted) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  return <>{children}</>;
}
