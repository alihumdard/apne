"use client";

import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  ScrollText,
  Users,
  XCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FactRow } from "@/components/shared/FactRow";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterBar } from "@/components/shared/FilterBar";
import { KpiCard } from "@/components/shared/KpiCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuditEntries, useAuditSummary } from "@/features/supervision/hooks";
import { formatDateTime } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import type { AuditEntry } from "@/types/supervision";

const MODULES = ["Identité", "Emploi", "Visas", "Administration"];

/**
 * Reads the stored action as a sentence.
 *
 * The API builds some of these at runtime ("carte." + statut), so the
 * list in the messages cannot be exhaustive. An action with no entry
 * falls back to its own last segment, spelled out — "visa.complement"
 * reads "Complement" rather than staying a dotted key on screen.
 */
function actionLabel(
  action: string,
  t: ReturnType<typeof useTranslations>,
): string {
  const key = `admin.actions.${action}`;
  const label = t.has(key) ? t(key) : null;
  if (label) return label;

  const tail = action.split(".").pop() ?? action;
  const words = tail.replaceAll("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** S24 — audit log, with a before/after panel for sensitive changes. */
export function AuditLog() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useAuditEntries(params);
  const { data: summary } = useAuditSummary();

  const rows = data?.data ?? [];
  const selectedId = params.filter?.selected as string | undefined;
  const selected = rows.find((row) => row.id === selectedId);

  const columns: Column<AuditEntry>[] = [
    {
      key: "date",
      header: t("admin.dateTime"),
      sortable: true,
      cell: (entry) => (
        <span className="text-sm whitespace-nowrap">
          {formatDateTime(entry.date)}
        </span>
      ),
    },
    {
      key: "utilisateur",
      header: t("admin.user"),
      sortable: true,
      cell: (entry) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {entry.utilisateur}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {t(`roles.${entry.role}`)}
          </p>
        </div>
      ),
    },
    {
      key: "action",
      header: t("admin.action"),
      cell: (entry) => (
        <span className="text-sm">{actionLabel(entry.action, t)}</span>
      ),
    },
    {
      key: "entite",
      header: t("admin.entity"),
      // whitespace-nowrap: a reference is one token to read, and
      // "VT-2026-00003" was wrapping across two lines in this column.
      cell: (entry) => (
        <span className="font-mono text-xs whitespace-nowrap">
          {entry.entite}
        </span>
      ),
    },
    {
      key: "ip",
      header: t("admin.ipAddress"),
      cell: (entry) => (
        <span className="font-mono text-xs text-muted-foreground">
          {entry.adresse_ip}
        </span>
      ),
    },
    {
      key: "resultat",
      header: t("admin.result"),
      cell: (entry) => (
        <Badge tone={entry.resultat === "succes" ? "success" : "danger"}>
          {entry.resultat === "succes" ? (
            <CheckCircle2 aria-hidden="true" />
          ) : (
            <XCircle aria-hidden="true" />
          )}
          {entry.resultat === "succes"
            ? t("admin.success")
            : t("admin.failure")}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label={t("admin.totalEvents")}
          value={summary?.data.total ?? 0}
          icon={ScrollText}
          tone="info"
        />
        <KpiCard
          label={t("admin.activeUsers")}
          value={summary?.data.utilisateurs_actifs ?? 0}
          icon={Users}
          tone="success"
        />
        <KpiCard
          label={t("admin.sensitiveActions")}
          value={summary?.data.actions_sensibles ?? 0}
          icon={AlertTriangle}
          tone="pending"
        />
        <KpiCard
          label={t("admin.failedAttempts")}
          value={summary?.data.tentatives_echouees ?? 0}
          icon={XCircle}
          tone="danger"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* min-w-0, or the column grows to its table's full width and
            takes the page sideways with it: a grid item's default
            minimum is its content. */}
        <div className="min-w-0 space-y-4">
          <FilterBar
            params={params}
            onChange={setParams}
            onReset={resetFilters}
            fields={[
              {
                key: "module",
                label: t("admin.module"),
                options: MODULES.map((module) => ({
                  value: module,
                  label: module,
                })),
              },
              {
                key: "resultat",
                label: t("admin.result"),
                options: [
                  { value: "succes", label: t("admin.success") },
                  { value: "echec", label: t("admin.failure") },
                ],
              },
              {
                key: "criticite",
                label: t("admin.criticality"),
                options: [
                  { value: "faible", label: t("admin.low") },
                  { value: "moyenne", label: t("admin.medium") },
                  { value: "elevee", label: t("admin.high") },
                ],
              },
            ]}
          >
            <Button variant="outline" size="sm">
              <FileSpreadsheet aria-hidden="true" />
              {t("common.exportExcel")}
            </Button>
            <Button variant="outline" size="sm">
              <FileText aria-hidden="true" />
              {t("common.exportPdf")}
            </Button>
          </FilterBar>

          <DataTable
            columns={columns}
            rows={rows}
            rowKey={(entry) => entry.id}
            meta={data?.meta}
            params={params}
            onParamsChange={setParams}
            isLoading={isPending}
            isError={isError}
            onRetry={() => refetch()}
            selectedKey={selected?.id}
            onRowClick={(entry) =>
              setParams({ filter: { ...params.filter, selected: entry.id } })
            }
          />
        </div>

        <Card className="h-fit">
          {selected ? (
            <>
              <CardHeader>
                <CardTitle>{t("admin.eventDetails")}</CardTitle>
                <Badge
                  tone={
                    selected.criticite === "elevee"
                      ? "danger"
                      : selected.criticite === "moyenne"
                        ? "pending"
                        : "muted"
                  }
                >
                  {t(
                    selected.criticite === "elevee"
                      ? "admin.high"
                      : selected.criticite === "moyenne"
                        ? "admin.medium"
                        : "admin.low",
                  )}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <dl className="divide-y divide-border-subtle text-sm">
                  <FactRow layout="inline"
                    label={t("admin.action")}
                    value={actionLabel(selected.action, t)}
                  />
                  <FactRow layout="inline" label={t("admin.user")} value={selected.utilisateur} />
                  <FactRow layout="inline"
                    label={t("common.role")}
                    value={t(`roles.${selected.role}`)}
                  />
                  <FactRow layout="inline"
                    label={t("admin.dateTime")}
                    value={formatDateTime(selected.date)}
                  />
                  <FactRow layout="inline" label={t("admin.module")} value={selected.module} />
                  <FactRow layout="inline" label={t("admin.entity")} value={selected.entite} />
                  <FactRow layout="inline"
                    label={t("admin.ipAddress")}
                    value={selected.adresse_ip}
                  />
                </dl>

                {selected.changements ? (
                  <div>
                    <p className="mb-2 text-sm font-bold text-primary-dark">
                      {t("admin.changes")}
                    </p>
                    {selected.changements.map((change) => (
                      <div
                        key={change.champ}
                        className="rounded-lg border border-border-subtle p-3"
                      >
                        <p className="text-xs font-semibold text-primary-dark">
                          {change.champ}
                        </p>
                        <div className="mt-2 flex items-center gap-2 text-xs">
                          <span className="rounded bg-status-danger-subtle px-2 py-1 text-status-danger line-through">
                            {change.avant}
                          </span>
                          <span aria-hidden="true">→</span>
                          <span className="rounded bg-status-success-subtle px-2 py-1 text-status-success">
                            {change.apres}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </CardContent>
            </>
          ) : (
            <CardContent>
              <EmptyState
                icon={ScrollText}
                title={t("admin.selectEvent")}
                description={t("admin.selectEventHint")}
              />
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}

