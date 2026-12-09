"use client";

import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";

/**
 * Asks before an action that cannot be undone.
 *
 * Built on the native <dialog>, so the browser supplies the focus trap,
 * the backdrop and Escape-to-close rather than this component
 * reimplementing them.
 */
export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = useTranslations("common");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    // showModal() throws if the dialog is already open, and the element
    // keeps its own state, so both sides are guarded.
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      // Escape and the backdrop both cancel; the caller decides what that
      // means rather than the dialog closing behind its own state.
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onCancel();
      }}
      onClick={(event) => {
        if (event.target === ref.current && !busy) onCancel();
      }}
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-xl border border-border-subtle bg-surface p-0 text-foreground shadow-lg backdrop:bg-black/40"
    >
      <div className="space-y-4 p-5">
        <div className="flex gap-3">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-status-danger-subtle"
            aria-hidden="true"
          >
            <TriangleAlert className="size-5 text-status-danger" />
          </span>
          <div className="min-w-0 space-y-1">
            <h2 className="font-bold text-primary-dark">{title}</h2>
            {description ? (
              <p className="text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="ghost" size="sm" disabled={busy} onClick={onCancel}>
            {t("cancel")}
          </Button>
          <Button variant="danger" size="sm" disabled={busy} onClick={onConfirm}>
            {busy ? t("loading") : (confirmLabel ?? t("delete"))}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
