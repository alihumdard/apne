"use client";

import {
  Check,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/shared/Pagination";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  SELECTED_ROW,
} from "@/components/ui/table";
import { useReferenceList } from "@/features/admin/hooks";
import {
  REFERENCE_LISTS,
  type ReferenceDraft,
  type ReferenceList,
} from "@/services/admin";

/**
 * S20 — the reference lists the administrator keeps.
 *
 * Each list is a tab rather than a page, because they are short, read the
 * same way and are edited in the same sitting.
 */
/** Rows per page, matching the list screens built on DataTable. */
const PER_PAGE = 12;

export function ReferenceLists() {
  const t = useTranslations();
  const [list, setList] = useState<ReferenceList>(REFERENCE_LISTS[0]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {REFERENCE_LISTS.map((entry) => (
          <Button
            key={entry}
            role="tab"
            aria-selected={entry === list}
            variant={entry === list ? "accent" : "ghost"}
            size="sm"
            onClick={() => setList(entry)}
          >
            {t(`admin.referenceLists.${entry}`)}
          </Button>
        ))}
      </div>

      {/* Keyed so switching tabs resets the open form with the list. */}
      <ReferenceTable key={list} list={list} />
    </div>
  );
}

function ReferenceTable({ list }: { list: ReferenceList }) {
  const t = useTranslations();
  const { query, add, update, remove } = useReferenceList(list);

  const [open, setOpen] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  /** Once the code is typed by hand it stops following the label. */
  const [codeEdited, setCodeEdited] = useState(false);
  const [page, setPage] = useState(1);

  const rows = query.data?.data ?? [];

  // The endpoint returns a whole list, which is short enough to hold but
  // long enough to read badly: skills alone run to nearly forty rows.
  const pageCount = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const current = Math.min(page, pageCount);
  const visible = rows.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  // A skill is identified by its name; every other list carries a code,
  // and a qualification level is ordered as well.
  const hasCode = list !== "skills";
  const hasRank = list === "qualification-levels";

  const start = (entry?: (typeof rows)[number]) => {
    setError(null);
    setCodeEdited(false);
    setOpen(entry ? entry.id : "new");
    setValues({
      nom: entry?.nom ?? "",
      code: entry?.code ?? "",
      rang: entry?.rang == null ? "" : String(entry.rang),
    });
  };

  const close = () => {
    setOpen(null);
    setValues({});
    setError(null);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    const body: ReferenceDraft = { nom: values.nom };
    if (hasCode) body.code = values.code;
    if (hasRank) body.rang = Number(values.rang);

    const onError = () => setError(t("admin.referenceSaveFailed"));

    if (open === "new") {
      add.mutate(body, { onSuccess: close, onError });
      return;
    }
    if (open) update.mutate({ id: open, body }, { onSuccess: close, onError });
  };

  if (query.isPending) {
    return <Skeleton className="h-96 rounded-xl" />;
  }

  /**
   * The identifier form of a label: lowercase, unaccented, underscores.
   *
   * "Mines & Énergie" becomes "mines_energie", which is the shape the
   * existing codes take and the one the field accepts.
   */
  function slug(value: string): string {
    return value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
  }

  const form = (
    <form
      onSubmit={submit}
      className="grid gap-3 rounded-lg border border-border-subtle bg-canvas p-4 sm:grid-cols-[1fr_1fr_auto]"
    >
      <div>
        <Label htmlFor="ref-nom" required>
          {t("admin.referenceName")}
        </Label>
        <Input
          id="ref-nom"
          value={values.nom ?? ""}
          required
          onChange={(event) => {
            const nom = event.target.value;
            setValues((current) => ({
              ...current,
              nom,
              // Follow the label only while the code has not been
              // written by hand, and never on an entry already saved:
              // other records store the code, so changing it is not a
              // rename.
              code:
                open === "new" && !codeEdited ? slug(nom) : current.code,
            }));
          }}
        />
      </div>

      {hasCode ? (
        <div>
          <Label htmlFor="ref-code" required>
            {t("admin.referenceCode")}
          </Label>
          <Input
            id="ref-code"
            value={values.code ?? ""}
            required
            pattern="[a-z0-9_]+"
            // The code is an identifier other records store, not a label.
            title={t("admin.referenceCodeHint")}
            // Without this the browser refuses it in its own language —
            // "Please match the format requested" on a French screen.
            onInvalid={(event) =>
              event.currentTarget.setCustomValidity(
                t("admin.referenceCodeHint"),
              )
            }
            onChange={(event) => {
              event.currentTarget.setCustomValidity("");
              setCodeEdited(true);
              setValues((current) => ({
                ...current,
                code: slug(event.target.value),
              }));
            }}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            {t("admin.referenceCodeHint")}
          </p>
        </div>
      ) : null}

      {hasRank ? (
        <div>
          <Label htmlFor="ref-rang" required>
            {t("admin.referenceRank")}
          </Label>
          <Input
            id="ref-rang"
            type="number"
            min={1}
            max={100}
            value={values.rang ?? ""}
            required
            onChange={(event) =>
              setValues((current) => ({ ...current, rang: event.target.value }))
            }
          />
        </div>
      ) : null}

      <div className="flex items-end gap-2">
        <Button type="submit" variant="accent" size="sm" disabled={add.isPending || update.isPending}>
          <Check aria-hidden="true" />
          {t("common.save")}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={close}>
          <X aria-hidden="true" />
          {t("common.cancel")}
        </Button>
      </div>

      {error ? (
        <p
          role="alert"
          className="rounded-lg bg-status-danger-subtle px-3 py-2 text-sm text-status-danger sm:col-span-full"
        >
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {t(`admin.referenceLists.${list}`)} ({rows.length})
        </CardTitle>
        {open === "new" ? null : (
          <Button variant="accent" size="sm" onClick={() => start()}>
            <Plus aria-hidden="true" />
            {t("admin.referenceAdd")}
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {open === "new" ? form : null}

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-canvas">
              <TableHead>{t("admin.referenceName")}</TableHead>
              {hasCode ? <TableHead>{t("admin.referenceCode")}</TableHead> : null}
              {hasRank ? <TableHead>{t("admin.referenceRank")}</TableHead> : null}
              <TableHead className="text-right">{t("admin.referenceUsage")}</TableHead>
              <TableHead className="text-right">{t("common.actions")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((entry) =>
              open === entry.id ? (
                // The row being corrected keeps the mark the lists use
                // for the row whose detail is open.
                <TableRow key={entry.id} className={SELECTED_ROW}>
                  <TableCell colSpan={5}>{form}</TableCell>
                </TableRow>
              ) : (
                <TableRow key={entry.id}>
                  <TableCell className="font-semibold text-primary-dark">
                    {entry.nom}
                  </TableCell>
                  {hasCode ? (
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {entry.code}
                    </TableCell>
                  ) : null}
                  {hasRank ? (
                    <TableCell className="text-sm">{entry.rang}</TableCell>
                  ) : null}
                  <TableCell className="text-right">
                    <Badge tone={entry.utilisations ? "primary" : "muted"}>
                      {entry.utilisations}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={t("common.edit")}
                        onClick={() => start(entry)}
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={t("common.delete")}
                        className="text-status-danger"
                        // An entry records still point at cannot be removed,
                        // so the action is greyed out rather than refused.
                        disabled={entry.utilisations > 0 || remove.isPending}
                        title={
                          entry.utilisations > 0
                            ? t("admin.referenceInUse")
                            : undefined
                        }
                        onClick={() => setPendingDelete(entry.id)}
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ),
            )}
          </TableBody>
        </Table>

        <Pagination
          page={current}
          lastPage={pageCount}
          from={(current - 1) * PER_PAGE + 1}
          to={Math.min(current * PER_PAGE, rows.length)}
          total={rows.length}
          onPageChange={setPage}
        />
      </CardContent>

      <ConfirmDialog
        open={pendingDelete !== null}
        title={t("admin.confirmDeleteReference")}
        description={t("admin.confirmDeleteReferenceHint")}
        busy={remove.isPending}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          remove.mutate(pendingDelete, {
            onSettled: () => setPendingDelete(null),
          });
        }}
      />
    </Card>
  );
}
