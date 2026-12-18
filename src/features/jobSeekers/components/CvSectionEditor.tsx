"use client";

import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";

import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCvSection } from "@/features/jobSeekers/hooks";
import type { CvDraft, CvSection } from "@/services/jobSeekers";

/** One editable field of a CV entry. */
export type CvField = {
  name: string;
  label: string;
  type?: "text" | "date" | "number" | "textarea";
  required?: boolean;
  /** Present for a field chosen from a fixed scale, such as a skill level. */
  options?: readonly { value: string; label: string }[];
};

type Entry = { id: string } & Record<string, unknown>;

/**
 * S08 — add, correct and withdraw the entries of one CV section.
 *
 * The form opens in place rather than in a dialog: these are short forms
 * on a page the seeker is already reading, and an inline form keeps the
 * surrounding CV visible while they type.
 */
export function CvSectionEditor<S extends CvSection>({
  seekerId,
  section,
  fields,
  entries,
  addLabel,
  renderEntry,
}: {
  seekerId: string;
  section: S;
  fields: readonly CvField[];
  entries: readonly Entry[];
  addLabel: string;
  renderEntry: (entry: Entry) => ReactNode;
}) {
  const t = useTranslations();
  const { add, update, remove } = useCvSection(seekerId, section);

  // null = closed; "new" = adding; otherwise the id being corrected.
  const [open, setOpen] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const start = (entry?: Entry) => {
    setFailed(false);
    setOpen(entry ? entry.id : "new");
    setValues(
      Object.fromEntries(
        fields.map((field) => {
          const stored = entry?.[field.name];
          if (stored != null) return [field.name, String(stored)];

          // A select with no stored value shows its first option, so
          // that is the value it holds. Starting it empty sent null for
          // a field the screen showed as chosen, and the save failed on
          // a rule the person had no way to see they had broken.
          return [field.name, field.options ? field.options[0].value : ""];
        }),
      ),
    );
  };

  const close = () => {
    setOpen(null);
    setValues({});
    setFailed(false);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setFailed(false);

    // An empty optional field is sent as null, not "", so the API stores an
    // absent value rather than a blank one.
    const body = Object.fromEntries(
      fields.map((field) => {
        const raw = values[field.name] ?? "";
        if (raw === "") return [field.name, null];
        return [field.name, field.type === "number" ? Number(raw) : raw];
      }),
    ) as CvDraft<S>;

    const onError = () => setFailed(true);

    if (open === "new") {
      add.mutate(body, { onSuccess: close, onError });
      return;
    }
    if (open) {
      update.mutate({ entryId: open, body }, { onSuccess: close, onError });
    }
  };

  const busy = add.isPending || update.isPending;

  const form = (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `${section}-${field.name}`;
          return (
            <div
              key={field.name}
              className={field.type === "textarea" ? "sm:col-span-2" : undefined}
            >
              <Label htmlFor={id} required={field.required}>
                {field.label}
              </Label>
              {field.options ? (
                <Select
                  value={values[field.name] ?? field.options[0].value}
                  onValueChange={(value) =>
                    setValues((current) => ({ ...current, [field.name]: value }))
                  }
                >
                  <SelectTrigger id={id}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={id}
                  rows={3}
                  value={values[field.name] ?? ""}
                  required={field.required}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                />
              ) : (
                <Input
                  id={id}
                  type={field.type ?? "text"}
                  value={values[field.name] ?? ""}
                  required={field.required}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      {failed ? (
        <p
          role="alert"
          className="rounded-lg bg-status-danger-subtle px-3 py-2 text-sm text-status-danger"
        >
          {t("seeker.cvSaveFailed")}
        </p>
      ) : null}

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={close}>
          <X aria-hidden="true" />
          {t("common.cancel")}
        </Button>
        <Button type="submit" variant="accent" size="sm" disabled={busy}>
          {busy ? t("common.loading") : t("common.save")}
        </Button>
      </div>
    </form>
  );

  return (
    <div className="space-y-3">
      {/* In a dialog, not under the list: five fields opened 300px of
          page on a screen that already carries four of these sections,
          and the entry being corrected scrolled away from its own
          form. */}
      <Dialog
        open={open !== null}
        onOpenChange={(next) => (next ? start() : close())}
      >
        <DialogTrigger asChild>
          <Button variant="accent" size="sm">
            <Plus aria-hidden="true" />
            {addLabel}
          </Button>
        </DialogTrigger>

        <DialogContent closeLabel={t("common.close")}>
          <DialogHeader>
            <DialogTitle>
              {open === "new" ? addLabel : t("common.edit")}
            </DialogTitle>
          </DialogHeader>
          <DialogBody>{form}</DialogBody>
        </DialogContent>
      </Dialog>

      {entries.map((entry) => (
          <article
            key={entry.id}
            className="rounded-lg border border-border-subtle px-3 py-2.5"
          >
            {/* No wrap: in a narrow column — Langues and Compétences sit
                two to a row — the two icon buttons dropped onto a line
                of their own and doubled the height of an entry that is
                one line of text. */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">{renderEntry(entry)}</div>
              <div className="flex shrink-0 gap-0.5">
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  aria-label={t("common.edit")}
                  onClick={() => start(entry)}
                >
                  <Pencil className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t("common.delete")}
                  className="size-8 text-status-danger"
                  disabled={remove.isPending}
                  onClick={() => setPendingDelete(entry.id)}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
      ))}

      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("seeker.cvEmpty")}</p>
      ) : null}

      <ConfirmDialog
        open={pendingDelete !== null}
        title={t("seeker.confirmDeleteCvEntry")}
        busy={remove.isPending}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          remove.mutate(pendingDelete, {
            onSettled: () => setPendingDelete(null),
          });
        }}
      />
    </div>
  );
}
