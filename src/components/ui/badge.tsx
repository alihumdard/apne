import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * Tones mirror the design system's status colours. Domain statuses should go
 * through `StatusBadge`, which resolves the tone from config/statuses.ts
 * rather than letting each screen pick one.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap [&_svg]:size-3.5",
  {
    variants: {
      tone: {
        success: "bg-status-success-subtle text-status-success",
        pending: "bg-status-pending-subtle text-status-pending",
        danger: "bg-status-danger-subtle text-status-danger",
        info: "bg-status-info-subtle text-status-info",
        muted: "bg-status-muted-subtle text-muted-foreground",
        primary: "bg-primary-subtle text-primary",
        accent: "bg-accent-subtle text-accent-hover",
      },
    },
    defaultVariants: { tone: "muted" },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { badgeVariants };
