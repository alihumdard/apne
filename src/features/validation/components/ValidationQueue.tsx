"use client";

import { Check, FileText, Inbox, Info, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { EmptyState } from "@/components/shared/EmptyState";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NameCell, ReferenceCell } from "@/components/shared/NameCell";
import { REGIONS } from "@/config/roles";
import {
  useDecideValidation,
  useValidationCounts,
  useValidationQueue,
} from "@/features/validation/hooks";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import { cn } from "@/lib/utils";
import type { ValidationItem } from "@/types/supervision";

const TABS = [
  { type: "demandeur", labelKey: "queue.tabSeekers" },
  { type: "employeur", labelKey: "queue.tabEmployers" },
  { type: "offre", labelKey: "queue.tabOffers" },
] as const;

/**
 * How long a file may wait before the queue calls attention to it.
 *
 * The specification sets no deadline for validating an account — only the
 * visa steps carry one — so this is the screen's own threshold. It is
 * deliberately generous: marking every row made the column a block of
 * colour, which says no more than marking none of them.
 */
const WAITING_TARGET_DAYS = 10;

/** Past this, a count of days stops being something anyone reads. */
const WAITING_MONTHS_FROM_DAYS = 60;

/**
 * How long a file has waited, in the unit that still means something.
 *
 * "321 jours" is a number nobody converts; at that range what the
 * counsellor needs to know is "about ten months". The column header
 * already says Attente, so the cell does not repeat "depuis".
 */
function waitingLabel(
  days: number,
  t: ReturnType<typeof useTranslations>,
): string {
  if (days < WAITING_MONTHS_FROM_DAYS) return t("queue.waitingDays", { days });

  return t("queue.waitingMonths", { months: Math.round(days / 30.44) });
}

/** S17 — validation queue for pending accounts and offers. */
export function ValidationQueue() {
  const t = useTranslations();
  const { params, setParams } = useListParams({
    filter: { type: "demandeur" },
  });
  const { data, isPending, isError, refetch } = useValidationQueue(params);
  const { data: counts } = useValidationCounts();

  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState<{
    kind: string;
    /** The file it is about, so it does not follow the panel. */
    libelle: string;
  } | null>(null);
  const decide = useDecideValidation();

  const rows = data?.data ?? [];
  const selectedId = params.filter?.selected as string | undefined;
  const selected = rows.find((row) => row.id === selectedId) ?? rows[0];
  const activeType = (params.filter?.type as string) ?? "demandeur";

  const columns: Column<ValidationItem>[] = [
    {
      key: "libelle",
      header: t("common.name"),
      cell: (item) => <NameCell name={item.libelle} />,
    },
    {
      key: "reference",
      header: t("common.reference"),
      cell: (item) => <ReferenceCell reference={item.reference} />,
    },
    {
      key: "email_confirme",
      header: t("queue.emailConfirmed"),
      // §6.1's first step. Two files are otherwise identical on screen,
      // and only one of them can be accepted.
      cell: (item) =>
        item.email_confirme === undefined ? null : item.email_confirme ? (
          <span className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap text-status-success">
            <Check className="size-3.5" aria-hidden="true" />
            {t("queue.emailConfirmedYes")}
          </span>
        ) : (
          <Badge tone="pending">{t("queue.emailConfirmedNo")}</Badge>
        ),
    },
    {
      key: "region_code",
      header: t("common.region"),
      cell: (item) => (
        <span className="text-sm">
          {REGIONS.find((region) => region.code === item.region_code)?.name}
        </span>
      ),
    },
    {
      key: "date_demande",
      header: t("queue.requestDate"),
      cell: (item) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(item.date_demande)}
        </span>
      ),
    },
    {
      key: "attente",
      header: t("queue.waiting"),
      // Only a file that has waited past the target is a badge. Every row
      // carrying one made the column a wall of red and left nothing for
      // the overdue ones to stand out against.
      cell: (item) => {
        const label = waitingLabel(item.attente_jours, t);
        return item.attente_jours > WAITING_TARGET_DAYS ? (
          <Badge tone="danger">{label}</Badge>
        ) : (
          <span className="text-sm whitespace-nowrap text-muted-foreground">
            {label}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      <div role="tablist" className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const isActive = activeType === tab.type;
          const count = counts?.data[tab.type];
          return (
            <button
              key={tab.type}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setFeedback(null);
                setReason("");
                setParams({
                  filter: { type: tab.type, selected: undefined },
                });
              }}
              className={cn(
                "flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors",
                "focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-muted-foreground hover:bg-canvas",
              )}
            >
              {t(tab.labelKey)}
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  isActive
                    ? "bg-primary-foreground/20"
                    : "bg-canvas text-muted-foreground",
                )}
              >
                {count ?? "–"}
              </span>
            </button>
          );
        })}
      </div>

      {/* The panel joins the table side by side only at 2xl. At xl its
          fixed width left the table 660px for the 698 it needs, so the
          name column was cut off on a 1366 laptop — the commonest width
          there is.
          Below that it sits above the queue, not under it: it is what
          the counsellor acts in, and under a list of ten it was off the
          bottom of the screen. The order flips back at 2xl, where it is
          the right-hand column. */}
      <div className="grid gap-5 2xl:grid-cols-[minmax(0,1fr)_360px]">
        <DataTable
          className="max-[1535px]:order-2"
          columns={columns}
          rows={rows}
          rowKey={(item) => item.id}
          meta={data?.meta}
          params={params}
          onParamsChange={setParams}
          isLoading={isPending}
          isError={isError}
          onRetry={() => refetch()}
          selectedKey={selected?.id}
          onRowClick={(item) => {
            setFeedback(null);
            setReason("");
            setParams({ filter: { ...params.filter, selected: item.id } });
          }}
          emptyTitle={t("queue.emptyQueue")}
          emptyDescription={t("queue.emptyQueueHint")}
        />

        {/* The ring picks the card out from the queue below it: the two
            are the same white on the same grey, and stacked they read as
            one long block.
            sticky from 2xl so it stays beside the queue while the list
            is scrolled; top-20 clears the sticky top bar. */}
        <Card className="h-fit overflow-hidden border-t-4 border-t-primary ring-1 ring-black/5 max-[1535px]:order-1 2xl:sticky 2xl:top-20">
          {selected ? (
            <>
              <CardHeader className="max-[1535px]:py-3">
                <CardTitle>{selected.libelle}</CardTitle>
                <StatusBadge kind="account" status="en_attente" />
              </CardHeader>
              <CardContent className="space-y-3 max-[1535px]:pt-3">
                <dl className="divide-y divide-border-subtle text-sm 2xl:divide-y max-[1535px]:grid max-[1535px]:grid-cols-3 max-[1535px]:gap-4 max-[1535px]:divide-y-0">
                  <Row
                    label={t("queue.reference")}
                    value={selected.reference}
                  />
                  <Row
                    label={t("common.region")}
                    value={
                      REGIONS.find(
                        (region) => region.code === selected.region_code,
                      )?.name ?? ""
                    }
                  />
                  <Row
                    label={t("queue.requestDate")}
                    value={formatDate(selected.date_demande)}
                  />
                </dl>

                {selected.documents.length ? (
                  <div>
                    <p className="mb-2 flex items-center gap-2 text-sm font-bold text-primary-dark">
                      <FileText className="size-4" aria-hidden="true" />
                      {t("queue.submittedDocuments")}
                    </p>
                    <ul className="space-y-2">
                      {selected.documents.map((document) => (
                        <li
                          key={document.fichier}
                          className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle px-3 py-2"
                        >
                          <span className="min-w-0 flex-1 truncate text-sm">
                            {t(`documentTypes.${document.type}`)}
                          </span>
                          <StatusBadge
                            kind="document"
                            status={
                              document.statut === "verifie"
                                ? "verifie"
                                : "en_attente"
                            }
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <Label htmlFor="reject-reason">
                    {t("queue.rejectReason")}
                  </Label>
                  <Textarea
                    id="reject-reason"
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                    placeholder={t("queue.rejectPlaceholder")}
                    rows={2}
                    className="max-[1535px]:min-h-0 max-[1535px]:py-2"
                  />
                </div>

                {feedback ? (
                  <p
                    role="status"
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm",
                      feedback.kind === "reason-required"
                        ? "bg-status-danger-subtle text-status-danger"
                        : "bg-status-success-subtle text-status-success",
                    )}
                  >
                    {feedback.kind === "reason-required"
                      ? t("queue.reasonRequired")
                      : feedback.kind === "rejected"
                        ? t("queue.rejected", { nom: feedback.libelle })
                        : selected.type === "offre"
                          ? t("queue.validatedOffer", { nom: feedback.libelle })
                          : t("queue.validated", { nom: feedback.libelle })}
                  </p>
                ) : null}

                {/* Stacked, not side by side: the panel is a narrow
                    column, and two buttons in it broke "Valider le
                    compte" across two lines. */}
                {/* Two to a row once the card is the full width of the
                    page, where a single column made each button a bar
                    the width of the screen. */}
                {selected.email_confirme === false ? (
                  <p className="flex items-start gap-2 rounded-lg bg-status-pending-subtle px-3 py-2.5 text-sm leading-6 text-status-pending">
                    <Info className="mt-1 size-4 shrink-0" aria-hidden="true" />
                    {t("queue.emailNotConfirmed")}
                  </p>
                ) : null}

                <div className="grid gap-2 max-[1535px]:grid-cols-2 max-[1535px]:justify-self-end max-[1535px]:*:min-w-56">
                  <Button
                    // The server refuses this too; disabling it here
                    // spares the counsellor a rejected request and says
                    // why in the notice above.
                    disabled={
                      decide.isPending || selected.email_confirme === false
                    }
                    onClick={() => {
                      setFeedback(null);
                      decide.mutate(
                        { id: selected.reference, decision: "valide" },
                        {
                          onSuccess: () =>
                            setFeedback({
                              kind: "validated",
                              libelle: selected.libelle,
                            }),
                        },
                      );
                    }}
                  >
                    <Check aria-hidden="true" />
                    {selected.type === "offre"
                      ? t("queue.validateOffer")
                      : t("queue.validate")}
                  </Button>
                  <Button
                    variant="danger"
                    disabled={decide.isPending}
                    onClick={() => {
                      // The architecture requires a reason on every refusal,
                      // and the server enforces it too.
                      if (!reason.trim()) {
                        setFeedback({
                          kind: "reason-required",
                          libelle: selected.libelle,
                        });
                        return;
                      }

                      setFeedback(null);
                      decide.mutate(
                        {
                          id: selected.reference,
                          decision: "rejete",
                          motif: reason.trim(),
                        },
                        {
                          onSuccess: () => {
                            setReason("");
                            setFeedback({
                              kind: "rejected",
                              libelle: selected.libelle,
                            });
                          },
                        },
                      );
                    }}
                  >
                    <X aria-hidden="true" />
                    {t("queue.reject")}
                  </Button>
                </div>
              </CardContent>
            </>
          ) : isPending ? (
            <CardContent className="space-y-3 py-8">
              <Skeleton className="mx-auto h-4 w-40" />
              <Skeleton className="mx-auto h-4 w-64" />
            </CardContent>
          ) : (
            <CardContent>
              <EmptyState
                icon={Inbox}
                title={t("queue.selectItem")}
                description={t("queue.selectItemHint")}
              />
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}

/**
 * One fact about the selected file.
 *
 * Label and value sit on one line in the narrow column beside the
 * queue, where that is the only way three of them fit. Under the queue
 * the card is the full width of the page and they are three cells of a
 * row, so the value goes beneath its label: spread across a wide cell,
 * "Référence ........ ANPE-NE-2026-000033" ran into the next pair.
 */
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="gap-2 py-2 max-[1535px]:py-0 2xl:flex 2xl:items-center 2xl:justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold text-primary-dark max-[1535px]:mt-0.5 2xl:text-right">
        {value}
      </dd>
    </div>
  );
}
