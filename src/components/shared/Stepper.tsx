import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export type Step = {
  key: string;
  label: string;
  /** Optional caption, e.g. the actor or target time on a visa step. */
  caption?: string;
};

/**
 * Horizontal progress indicator, shared by the activation wizard (S06), the
 * visa application wizard (S15) and the 7-step approval circuit (U2/S23).
 */
export function Stepper({
  steps,
  currentIndex,
  className,
}: {
  steps: readonly Step[];
  /** Zero-based index of the step in progress. */
  currentIndex: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex items-start gap-2", className)}>
      {steps.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <li
            key={step.key}
            className="flex min-w-0 flex-1 flex-col items-center gap-2"
            aria-current={isCurrent ? "step" : undefined}
          >
            <div className="flex w-full items-center gap-2">
              {/* Connector before every step except the first. */}
              {index > 0 ? (
                <span
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    isDone || isCurrent ? "bg-primary" : "bg-border",
                  )}
                  aria-hidden="true"
                />
              ) : (
                <span className="flex-1" aria-hidden="true" />
              )}

              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                  isDone && "bg-primary text-primary-foreground",
                  isCurrent &&
                    "bg-primary text-primary-foreground ring-4 ring-primary-subtle",
                  !isDone && !isCurrent && "bg-border-subtle text-muted-foreground",
                )}
              >
                {isDone ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>

              {index < steps.length - 1 ? (
                <span
                  className={cn(
                    "h-0.5 flex-1 rounded-full",
                    isDone ? "bg-primary" : "bg-border",
                  )}
                  aria-hidden="true"
                />
              ) : (
                <span className="flex-1" aria-hidden="true" />
              )}
            </div>

            <span className="hidden min-w-0 text-center sm:block">
              <span
                className={cn(
                  "block truncate text-xs font-semibold",
                  isCurrent ? "text-primary" : "text-muted-foreground",
                )}
              >
                {step.label}
              </span>
              {step.caption ? (
                <span className="block truncate text-[11px] text-muted-foreground">
                  {step.caption}
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
