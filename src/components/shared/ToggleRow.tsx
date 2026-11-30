"use client";

import { useId } from "react";

import { Checkbox } from "@/components/ui/checkbox";

/**
 * A single on/off preference with its explanation.
 *
 * Uses a checkbox rather than a switch: the spec's primitive set has no
 * switch, and a checkbox carries the same semantics to a screen reader
 * without a new dependency.
 */
export function ToggleRow({
  label,
  hint,
  checked,
  onCheckedChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
}) {
  const id = useId();

  return (
    <div className="flex items-start gap-3 py-2.5">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        className="mt-0.5"
      />
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="block cursor-pointer text-sm">
          {label}
        </label>
        {hint ? (
          <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}
