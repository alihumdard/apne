import { Check, Circle, Clock, X } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type TimelineItemState = "done" | "current" | "upcoming" | "rejected";

export type TimelineItem = {
  key: string;
  title: string;
  description?: string;
  date?: string;
  state: TimelineItemState;
  /** Rendered at the right of the row, e.g. an SLA badge. */
  aside?: ReactNode;
};

const STATE_STYLES: Record<
  TimelineItemState,
  { dot: string; icon: typeof Check; line: string }
> = {
  done: {
    dot: "bg-status-success text-primary-foreground",
    icon: Check,
    line: "bg-status-success",
  },
  current: {
    dot: "bg-status-pending text-accent-foreground ring-4 ring-status-pending-subtle",
    icon: Clock,
    line: "bg-border",
  },
  upcoming: {
    dot: "bg-border-subtle text-muted-foreground",
    icon: Circle,
    line: "bg-border",
  },
  rejected: {
    dot: "bg-status-danger text-primary-foreground",
    icon: X,
    line: "bg-border",
  },
};

/**
 * Vertical timeline for the visa circuit (S16, U2), application progress
 * (S10) and the agent's daily activity (S19).
 */
export function Timeline({
  items,
  className,
}: {
  items: readonly TimelineItem[];
  className?: string;
}) {
  return (
    <ol className={cn("relative", className)}>
      {items.map((item, index) => {
        const styles = STATE_STYLES[item.state];
        const Icon = styles.icon;
        const isLast = index === items.length - 1;

        return (
          <li
            key={item.key}
            className="relative flex gap-3 pb-5 last:pb-0"
            aria-current={item.state === "current" ? "step" : undefined}
          >
            {!isLast ? (
              <span
                className={cn(
                  "absolute top-8 left-[15px] h-[calc(100%-2rem)] w-0.5",
                  styles.line,
                )}
                aria-hidden="true"
              />
            ) : null}

            <span
              className={cn(
                "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full",
                styles.dot,
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>

            <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-2 pt-1">
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-sm font-semibold",
                    item.state === "upcoming"
                      ? "text-muted-foreground"
                      : "text-primary-dark",
                  )}
                >
                  {item.title}
                </p>
                {item.description ? (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
                {item.date ? (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.date}
                  </p>
                ) : null}
              </div>
              {item.aside}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
