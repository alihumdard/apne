import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TONE_CLASSES, type StatusTone } from "@/config/statuses";
import { cn } from "@/lib/utils";

/** KPI tile used on every dashboard (mockups 02, S07, S12, S18, S20). */
export function KpiCard({
  label,
  value,
  icon: Icon,
  tone = "success",
  hint,
  trend,
  className,
}: {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  tone?: StatusTone;
  hint?: string;
  /** Percentage change; positive renders as success, negative as danger. */
  trend?: number;
  className?: string;
}) {
  return (
    <Card className={cn("p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 text-2xl font-extrabold text-primary-dark">
            {value}
          </p>
          {hint ? (
            <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
          ) : null}
          {trend != null ? (
            <p
              className={cn(
                "mt-1 text-xs font-semibold",
                trend >= 0 ? "text-status-success" : "text-status-danger",
              )}
            >
              {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)} %
            </p>
          ) : null}
        </div>
        {Icon ? (
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-lg",
              TONE_CLASSES[tone],
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
        ) : null}
      </div>
    </Card>
  );
}

export function KpiCardSkeleton() {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-7 w-16" />
        </div>
        <Skeleton className="size-11 rounded-lg" />
      </div>
    </Card>
  );
}
