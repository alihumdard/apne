"use client";

import { Calendar, Check, UserCheck, X } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ApplicationStatus } from "@/config/statuses";
import { useChangeApplicationStatus } from "@/features/applications/hooks";
import { formErrors } from "@/features/auth/hooks";
import type { Application } from "@/types/applications";

/** Whether anything can still be decided about this candidature. */
export function hasDecision(status: ApplicationStatus): boolean {
  return (NEXT[status]?.length ?? 0) > 0;
}

/**
 * The steps open to a candidature from where it stands — §9.2.
 *
 * The lifecycle runs Reçue → Présélectionnée → Entretien → Retenue, with
 * a rejection possible at any point before the end. Showing all five
 * buttons at once would offer moves that make no sense (preselecting a
 * candidate already interviewed), so each status names what may follow it.
 *
 * A decided candidature — retenue or rejetée — is final here: reopening
 * one is a conversation to have, not a button to press.
 */
const NEXT: Record<ApplicationStatus, readonly ApplicationStatus[]> = {
  recue: ["preselectionnee", "entretien", "rejetee"],
  preselectionnee: ["entretien", "retenue", "rejetee"],
  entretien: ["retenue", "rejetee"],
  retenue: [],
  rejetee: [],
};

const ICONS = {
  preselectionnee: UserCheck,
  entretien: Calendar,
  retenue: Check,
  rejetee: X,
} as const;

export function CandidateDecision({
  application,
}: {
  application: Application;
}) {
  const t = useTranslations();
  const change = useChangeApplicationStatus();

  /** The step being confirmed; null while nothing is open. */
  const [step, setStep] = useState<ApplicationStatus | null>(null);
  const [motif, setMotif] = useState("");
  const [date, setDate] = useState("");
  const [lieu, setLieu] = useState("");
  const [type, setType] = useState("presentiel");

  const available = NEXT[application.statut] ?? [];
  if (available.length === 0) {
    return null;
  }

  const close = () => {
    setStep(null);
    setMotif("");
    setDate("");
    setLieu("");
    setType("presentiel");
    change.reset();
  };

  const submit = () => {
    if (step === null) return;

    change.mutate(
      {
        id: application.id,
        statut: step,
        // The API requires a reason on refusal and nothing else, so
        // only send what the step actually carries.
        commentaire: step === "rejetee" ? motif.trim() : undefined,
        entretien:
          step === "entretien" && date !== "" && lieu.trim() !== ""
            ? { date, lieu: lieu.trim(), type }
            : undefined,
      },
      { onSuccess: close },
    );
  };

  // A refusal cannot be filed without its reason; the server enforces
  // this too, but the button should not invite a round trip that fails.
  const incomplete = step === "rejetee" && motif.trim() === "";
  const failure = change.error ? formErrors(change.error).message : null;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {available.map((next) => {
          const Icon = ICONS[next as keyof typeof ICONS];
          const isRefusal = next === "rejetee";
          return (
            <Button
              key={next}
              size="sm"
              variant={
                isRefusal ? "outline" : next === "retenue" ? "accent" : "outline"
              }
              className={isRefusal ? "text-status-danger" : undefined}
              onClick={() => setStep(next)}
            >
              <Icon aria-hidden="true" />
              {t(`applications.actions.${next}`)}
            </Button>
          );
        })}
      </div>

      <Dialog open={step !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent closeLabel={t("common.close")}>
          <DialogHeader>
            <DialogTitle>
              {step ? t(`applications.actions.${step}`) : ""}
            </DialogTitle>
          </DialogHeader>

          <DialogBody className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {t("applications.decisionFor", {
                name: `${application.demandeur.prenom} ${application.demandeur.nom}`,
              })}
            </p>

            {step === "entretien" ? (
              <div className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="entretien-date">
                      {t("applications.interviewDate")}
                    </Label>
                    <Input
                      id="entretien-date"
                      type="datetime-local"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="entretien-type">
                      {t("applications.interviewType")}
                    </Label>
                    <Select value={type} onValueChange={setType}>
                      <SelectTrigger id="entretien-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="presentiel">
                          {t("applications.interviewInPerson")}
                        </SelectItem>
                        <SelectItem value="visioconference">
                          {t("applications.interviewRemote")}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="entretien-lieu">
                    {t("applications.interviewPlace")}
                  </Label>
                  <Input
                    id="entretien-lieu"
                    value={lieu}
                    onChange={(event) => setLieu(event.target.value)}
                    placeholder={t("applications.interviewPlaceHint")}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("applications.interviewOptional")}
                </p>
              </div>
            ) : null}

            {step === "rejetee" ? (
              <div className="space-y-1.5">
                <Label htmlFor="decision-motif">
                  {t("applications.refusalReason")}
                  <span aria-hidden="true" className="text-status-danger">
                    {" *"}
                  </span>
                </Label>
                <textarea
                  id="decision-motif"
                  rows={4}
                  value={motif}
                  onChange={(event) => setMotif(event.target.value)}
                  placeholder={t("applications.refusalReasonHint")}
                  className="w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                />
                <p className="text-xs text-muted-foreground">
                  {t("applications.refusalReasonNote")}
                </p>
              </div>
            ) : null}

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
              variant={step === "rejetee" ? "danger" : "accent"}
              disabled={incomplete || change.isPending}
              onClick={submit}
            >
              {change.isPending ? t("common.loading") : t("common.confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
