"use client";

import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

/**
 * Announces that something worked, in front of the page.
 *
 * The counterpart to ConfirmDialog, which asks before a destructive
 * action and carries its warning icon and its Cancel/Delete pair. This
 * one reports a result, so it has a single way out.
 *
 * It is a modal rather than a line of text under the form because the
 * message after registration says what to do next — go and open the
 * confirmation e-mail — and under a long form that line sits below the
 * fold, where the visitor submits and sees nothing happen.
 *
 * Built on the native <dialog> for the same reason as ConfirmDialog: the
 * browser supplies the focus trap, the backdrop and Escape-to-close.
 */
export function SuccessDialog({
  open,
  title,
  description,
  closeLabel,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  description?: string;
  closeLabel?: string;
  onClose: () => void;
  children?: ReactNode;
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
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-xl border border-border-subtle bg-surface p-0 text-foreground shadow-lg backdrop:bg-black/40"
    >
      <div className="space-y-4 p-6 text-center">
        <span
          className="mx-auto flex size-14 items-center justify-center rounded-full bg-status-success-subtle"
          aria-hidden="true"
        >
          <CheckCircle2 className="size-7 text-status-success" />
        </span>

        <div className="space-y-2">
          <h2 className="text-lg font-extrabold text-primary-dark">{title}</h2>
          {description ? (
            <p className="text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>

        {children}

        <Button className="w-full" onClick={onClose}>
          {closeLabel ?? t("close")}
        </Button>
      </div>
    </dialog>
  );
}
