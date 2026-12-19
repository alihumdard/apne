"use client";

import {
  Archive,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Send,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { OfferStatus } from "@/config/statuses";
import { useChangeOfferStatus } from "@/features/offers/hooks";
import { formErrors } from "@/features/auth/hooks";
import type { JobOffer } from "@/types/offers";

/**
 * What an employer may do with an offer of their own.
 *
 * Not the whole lifecycle: publishing and refusing belong to a
 * conseiller under §6.2, and the API refuses them from an employer
 * account. What is left is withdrawing an offer that is filled or no
 * longer open, and sending an archived or draft one back for review.
 *
 * Staff reach the same offers through the validation queue, which is
 * where their decisions live, so this renders for the employer only.
 */
const MOVES: Record<string, readonly OfferStatus[]> = {
  brouillon: ["en_attente"],
  en_attente: ["archivee"],
  // §9.1: a published offer can be hidden for a while, or closed once
  // the recruitment is over. Closing is final; suspending is not.
  publiee: ["suspendue", "cloturee"],
  // A suspended offer goes back through a conseiller: §9.1 gives
  // "publiée" to them, and the API refuses it from an employer. The
  // panel had offered a move that could only come back as an error.
  suspendue: ["en_attente", "cloturee"],
  cloturee: ["archivee"],
  archivee: ["en_attente"],
};

const ICONS: Partial<Record<OfferStatus, typeof Archive>> = {
  en_attente: Send,
  publiee: Eye,
  suspendue: EyeOff,
  cloturee: CheckCircle2,
  archivee: Archive,
};

/** Whether this offer still has a move open to its employer. */
export function hasOfferMoves(status: string): boolean {
  return (MOVES[status]?.length ?? 0) > 0;
}

export function OfferActions({ offer }: { offer: JobOffer }) {
  const t = useTranslations();
  const change = useChangeOfferStatus();
  const [step, setStep] = useState<OfferStatus | null>(null);

  /** What a move is called, given where the offer is coming from. */
  const nameFor = (next: OfferStatus) =>
    next === "en_attente" &&
    (offer.statut === "archivee" || offer.statut === "suspendue")
      ? "resubmit"
      : next;

  const moves = MOVES[offer.statut] ?? [];
  if (moves.length === 0) {
    return null;
  }

  const close = () => {
    setStep(null);
    change.reset();
  };

  const failure = change.error ? formErrors(change.error).message : null;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {moves.map((next) => {
          // Returning a withdrawn or suspended offer to review is a
          // resubmission, not a first filing, so it is named for what
          // it does rather than for the status it lands in.
          // Returning an archived offer to review is a resubmission,
          // not the same act as filing a new one, so it is named for
          // what it does rather than for the status it lands in.
          const key = nameFor(next);
          const Icon = ICONS[next] ?? RotateCcw;

          return (
            <Button
              key={next}
              size="sm"
              variant="outline"
              onClick={() => setStep(next)}
            >
              <Icon aria-hidden="true" />
              {t(`offers.actions.${key}`)}
            </Button>
          );
        })}
      </div>

      <Dialog open={step !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent closeLabel={t("common.close")}>
          <DialogHeader>
            <DialogTitle>
              {step ? t(`offers.actions.${nameFor(step)}`) : ""}
            </DialogTitle>
          </DialogHeader>

          <DialogBody className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {step
                ? t(`offers.notes.${nameFor(step)}`, { title: offer.intitule })
                : ""}
            </p>

            {failure ? (
              <p
                role="alert"
                className="rounded-lg bg-status-danger-subtle px-3 py-2.5 text-sm text-status-danger"
              >
                {failure}
              </p>
            ) : null}
          </DialogBody>

          <DialogFooter>
            <Button variant="ghost" onClick={close}>
              {t("common.cancel")}
            </Button>
            <Button
              variant="accent"
              disabled={change.isPending}
              onClick={() =>
                step &&
                change.mutate(
                  { id: offer.id, statut: step },
                  { onSuccess: close },
                )
              }
            >
              {change.isPending ? t("common.loading") : t("common.confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
