"use client";

import {
  ArrowDown,
  ArrowUp,
  Check,
  Clock,
  FileText,
  Pencil,
  Plus,
  Settings2,
  Trash2,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { useVisaWorkflow, useVisaWorkflowAdmin } from "@/features/admin/hooks";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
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
import { VISA_REQUIRED_DOCUMENTS } from "@/config/workflows";
import type { VisaStepDraft, VisaWorkflowStep } from "@/services/admin";

/** The actors a step may belong to — §5.2's roles, plus the platform. */
const ACTORS = [
  "employeur",
  "agent_visas",
  "representant_ministeriel",
  "directeur",
  "administrateur",
  "plateforme",
] as const;

/**
 * S23 — the work-visa approval circuit, as the administrator configures it.
 *
 * §9.5: "Les étapes, les acteurs et les délais cibles sont paramétrables
 * par l'administrateur." The screen used to render the circuit from
 * config/workflows.ts with an "Ajouter une étape" button and a "Save"
 * button that did nothing, so it promised an edit it could not make.
 */
export function VisaCircuit() {
  const t = useTranslations();
  const { data, isPending } = useVisaWorkflow();
  const { add, update, remove } = useVisaWorkflowAdmin();

  const [editing, setEditing] = useState<VisaWorkflowStep | null>(null);
  const [creating, setCreating] = useState(false);
  const [removing, setRemoving] = useState<VisaWorkflowStep | null>(null);
  const [error, setError] = useState<string | null>(null);

  const steps = data?.data?.etapes ?? [];
  const totalDays = data?.data?.delai_total_jours ?? 0;
  const busy = add.isPending || update.isPending || remove.isPending;

  /** Moves a step one place up or down the circuit. */
  const move = (step: VisaWorkflowStep, by: -1 | 1) => {
    setError(null);
    update.mutate(
      { id: step.id, body: { ordre: step.ordre + by } },
      { onError: (e) => setError(e.message) },
    );
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        <CardHeader>
          <CardTitle>
            <Settings2 className="size-4" aria-hidden="true" />
            {t("admin.circuitSteps", { count: steps.length })}
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={() => {
              setError(null);
              setCreating(true);
            }}
          >
            <Plus aria-hidden="true" />
            {t("admin.addStep")}
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {error ? (
            <p
              role="alert"
              className="rounded-lg bg-status-danger/10 px-3 py-2 text-sm text-status-danger"
            >
              {error}
            </p>
          ) : null}

          {isPending ? (
            <p className="text-sm text-muted-foreground">
              {t("common.loading")}
            </p>
          ) : (
            <ol className="space-y-3">
              {steps.map((step, index) => (
                <li
                  key={step.id}
                  className="flex flex-wrap items-center gap-3 rounded-lg border border-border-subtle p-4"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {step.ordre}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-primary-dark">
                      {step.libelle}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("admin.stepActor")} :{" "}
                      {step.acteur === "plateforme"
                        ? t("admin.automatic")
                        : t(`roles.${step.acteur}`)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {step.automatique ? (
                      <Badge tone="info">
                        <Zap aria-hidden="true" />
                        {t("admin.automatic")}
                      </Badge>
                    ) : (
                      <Badge tone="muted">
                        <Check aria-hidden="true" />
                        {t("admin.stepRequired")}
                      </Badge>
                    )}
                    {step.delai_jours ? (
                      <Badge tone="pending">
                        <Clock aria-hidden="true" />
                        {step.delai_jours} j
                      </Badge>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={busy || index === 0}
                      aria-label={t("admin.moveStepUp")}
                      onClick={() => move(step, -1)}
                    >
                      <ArrowUp aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={busy || index === steps.length - 1}
                      aria-label={t("admin.moveStepDown")}
                      onClick={() => move(step, 1)}
                    >
                      <ArrowDown aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={busy}
                      aria-label={t("admin.editStep")}
                      onClick={() => {
                        setError(null);
                        setEditing(step);
                      }}
                    >
                      <Pencil aria-hidden="true" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={busy}
                      aria-label={t("admin.removeStep")}
                      onClick={() => {
                        setError(null);
                        setRemoving(step);
                      }}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </CardContent>
      </Card>

      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>
              <Clock className="size-4" aria-hidden="true" />
              {t("admin.targetTime")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Read from the circuit the agency runs, not from a constant:
                changing a step's target changes what applicants are
                promised, and this is where that shows. */}
            <p className="text-3xl font-extrabold text-primary-dark">
              {totalDays} j
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {steps
                .filter((step) => step.delai_jours)
                .map((step) => step.delai_jours)
                .join(" + ")}{" "}
              = {totalDays}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <FileText className="size-4" aria-hidden="true" />
              {t("admin.requiredDocuments")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2">
              {VISA_REQUIRED_DOCUMENTS.map((document, index) => (
                <li
                  key={document}
                  className="flex items-center gap-2.5 text-sm"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-canvas text-xs font-bold text-muted-foreground">
                    {index + 1}
                  </span>
                  {t(`documentTypes.${document}`)}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <StepDialog
        open={creating}
        step={null}
        pending={add.isPending}
        onClose={() => setCreating(false)}
        onSubmit={(body) =>
          add.mutate(body, {
            onSuccess: () => setCreating(false),
            onError: (e) => setError(e.message),
          })
        }
      />

      <StepDialog
        open={editing !== null}
        step={editing}
        pending={update.isPending}
        onClose={() => setEditing(null)}
        onSubmit={(body) =>
          update.mutate(
            { id: editing!.id, body },
            {
              onSuccess: () => setEditing(null),
              onError: (e) => setError(e.message),
            },
          )
        }
      />

      <Dialog
        open={removing !== null}
        onOpenChange={(next) => (next ? undefined : setRemoving(null))}
      >
        <DialogContent closeLabel={t("common.close")}>
          <DialogHeader>
            <DialogTitle>{t("admin.removeStep")}</DialogTitle>
            <DialogDescription>
              {t("admin.removeStepHint", { step: removing?.libelle ?? "" })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              disabled={remove.isPending}
              onClick={() => setRemoving(null)}
            >
              {t("common.cancel")}
            </Button>
            <Button
              disabled={remove.isPending}
              onClick={() =>
                remove.mutate(removing!.id, {
                  onSuccess: () => setRemoving(null),
                  onError: (e) => {
                    setError(e.message);
                    setRemoving(null);
                  },
                })
              }
            >
              {t("admin.removeStep")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/** Adds a step, or edits the one given. */
function StepDialog({
  open,
  step,
  pending,
  onClose,
  onSubmit,
}: {
  open: boolean;
  step: VisaWorkflowStep | null;
  pending: boolean;
  onClose: () => void;
  onSubmit: (body: VisaStepDraft) => void;
}) {
  const t = useTranslations();

  // Keyed on the step, so opening the dialog for another step starts from
  // that step's own values rather than the last one's.
  return (
    <Dialog open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <DialogContent closeLabel={t("common.close")}>
        <StepForm
          key={step?.id ?? "new"}
          step={step}
          pending={pending}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}

function StepForm({
  step,
  pending,
  onClose,
  onSubmit,
}: {
  step: VisaWorkflowStep | null;
  pending: boolean;
  onClose: () => void;
  onSubmit: (body: VisaStepDraft) => void;
}) {
  const t = useTranslations();
  const [libelle, setLibelle] = useState(step?.libelle ?? "");
  const [code, setCode] = useState(step?.code ?? "");
  const [acteur, setActeur] = useState(step?.acteur ?? "agent_visas");
  const [delai, setDelai] = useState(
    step?.delai_jours === null || step?.delai_jours === undefined
      ? ""
      : String(step.delai_jours),
  );

  // The API requires a code of lowercase letters, digits and underscores.
  const codeOk = step !== null || /^[a-z0-9_]+$/.test(code);
  const valid = libelle.trim() !== "" && codeOk;

  const submit = () =>
    onSubmit({
      code: step?.code ?? code,
      libelle: libelle.trim(),
      acteur,
      // A step the platform runs is instant, so it carries no target.
      delai_jours: delai === "" ? null : Number(delai),
    });

  return (
    <>
      <DialogHeader>
        <DialogTitle>
          {step ? t("admin.editStep") : t("admin.addStep")}
        </DialogTitle>
        <DialogDescription>{t("admin.stepFormHint")}</DialogDescription>
      </DialogHeader>

      <DialogBody className="space-y-4">
        <div>
          <Label htmlFor="step-libelle">{t("admin.stepLabel")}</Label>
          <Input
            id="step-libelle"
            className="mt-1.5"
            value={libelle}
            onChange={(event) => setLibelle(event.target.value)}
          />
        </div>

        {step ? null : (
          <div>
            <Label htmlFor="step-code">{t("admin.stepCode")}</Label>
            <Input
              id="step-code"
              className="mt-1.5 font-mono"
              value={code}
              placeholder="avis_securite"
              onChange={(event) => setCode(event.target.value)}
            />
            {code !== "" && !codeOk ? (
              <p className="mt-1 text-xs text-status-danger">
                {t("admin.stepCodeHint")}
              </p>
            ) : null}
          </div>
        )}

        <div>
          <Label htmlFor="step-acteur">{t("admin.stepActor")}</Label>
          <Select value={acteur} onValueChange={setActeur}>
            <SelectTrigger id="step-acteur" className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ACTORS.map((role) => (
                <SelectItem key={role} value={role}>
                  {role === "plateforme"
                    ? t("admin.automatic")
                    : t(`roles.${role}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="step-delai">{t("admin.stepTarget")}</Label>
          <Input
            id="step-delai"
            type="number"
            min={1}
            max={365}
            className="mt-1.5"
            value={delai}
            onChange={(event) => setDelai(event.target.value)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            {t("admin.stepTargetHint")}
          </p>
        </div>
      </DialogBody>

      <DialogFooter>
        <Button variant="ghost" onClick={onClose} disabled={pending}>
          {t("common.cancel")}
        </Button>
        <Button disabled={pending || !valid} onClick={submit}>
          {t("common.save")}
        </Button>
      </DialogFooter>
    </>
  );
}
