"use client";

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { Badge } from "@/components/ui/badge";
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
          onChange={(event) =>
            setValues((current) => ({ ...current, nom: event.target.value }))
          }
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
            onChange={(event) =>
              setValues((current) => ({ ...current, code: event.target.value }))
            }
          />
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
                <TableRow key={entry.id}>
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

        {/* Worded and laid out as DataTable's own footer, so a list here
            pages the same way every other list screen does. */}
        {rows.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle px-4 py-3">
            <p className="text-xs text-muted-foreground">
              {t("table.showing", {
                from: (current - 1) * PER_PAGE + 1,
                to: Math.min(current * PER_PAGE, rows.length),
                total: rows.length,
              })}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                disabled={current <= 1}
                onClick={() => setPage(current - 1)}
                aria-label={t("table.previousPage")}
              >
                <ChevronLeft aria-hidden="true" />
                {t("common.previous")}
              </Button>
              <span className="text-xs font-semibold text-foreground">
                {t("table.page", { page: current, last: pageCount })}
              </span>
              <Button
                variant="ghost"
                size="sm"
                disabled={current >= pageCount}
                onClick={() => setPage(current + 1)}
                aria-label={t("table.nextPage")}
              >
                {t("common.next")}
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : null}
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
