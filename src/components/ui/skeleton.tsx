import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * Loading placeholder. Used in Suspense fallbacks on the public zone and for
 * pending query states in the authenticated zone.
 */
export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-border-subtle", className)}
      {...props}
    />
  );
}
