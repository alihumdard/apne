import { scoreTone, type MatchingCriterion } from "@/config/workflows";
import { cn } from "@/lib/utils";

const TONE_TEXT = {
  success: "text-status-success",
  pending: "text-status-pending",
  danger: "text-status-danger",
} as const;

const TONE_BG = {
  success: "bg-status-success",
  pending: "bg-status-pending",
  danger: "bg-status-danger",
} as const;

const TONE_SUBTLE = {
  success: "bg-status-success-subtle text-status-success",
  pending: "bg-status-pending-subtle text-status-pending",
  danger: "bg-status-danger-subtle text-status-danger",
} as const;

/**
 * Compatibility score pill (U1, S07, S10, S12).
 * Thresholds come from config: green >= 75, orange 50-74, red below.
 */
export function ScoreBadge({
  score,
  className,
}: {
  score: number;
  className?: string;
}) {
  const tone = scoreTone(score);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold tabular-nums",
        TONE_SUBTLE[tone],
        className,
      )}
    >
      {score} %
    </span>
  );
}

/** Score with a coloured progress bar, for table cells (U1). */
export function ScoreBar({
  score,
  className,
}: {
  score: number;
  className?: string;
}) {
  const tone = scoreTone(score);
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className="h-1.5 w-16 overflow-hidden rounded-full bg-border-subtle"
        role="presentation"
      >
        <div
          className={cn("h-full rounded-full", TONE_BG[tone])}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      <span className={cn("text-xs font-bold tabular-nums", TONE_TEXT[tone])}>
        {score} %
      </span>
    </div>
  );
}

/** Per-criterion breakdown shown in the detail panel (U1, S22). */
export function ScoreBreakdownList({
  detail,
  labels,
  className,
}: {
  detail: Record<MatchingCriterion, { obtenu: number; total: number }>;
  labels: Record<MatchingCriterion, string>;
  className?: string;
}) {
  return (
    <dl className={cn("space-y-2.5", className)}>
      {(Object.entries(detail) as [
        MatchingCriterion,
        { obtenu: number; total: number },
      ][]).map(([criterion, value]) => {
        const ratio = value.total ? (value.obtenu / value.total) * 100 : 0;
        return (
          <div key={criterion} className="flex items-center gap-3">
            <dt className="w-28 shrink-0 text-xs text-muted-foreground">
              {labels[criterion]}
              <span className="ml-1 opacity-70">({value.total} %)</span>
            </dt>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border-subtle">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${ratio}%` }}
              />
            </div>
            <dd className="w-14 shrink-0 text-right text-xs font-bold tabular-nums text-primary-dark">
              {value.obtenu}/{value.total}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
