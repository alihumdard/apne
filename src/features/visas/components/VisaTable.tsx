"use client";

import { Plus, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { VISA_STATUSES } from "@/config/statuses";
import { VISA_STEPS } from "@/config/workflows";
import { useVisas } from "@/features/visas/hooks";
import { daysUntil, formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import type { VisaApplication } from "@/types/visas";

/**
 * Work-visa queue, shared by the employer space and the staff workspace.
 *
 * Takes a base path rather than a href builder: server pages render this, and
 * a function prop cannot cross the server/client boundary.
 */
export function VisaTable({
  employerId,
  basePath = "/employeur/visas",
}: {
  employerId?: string;
  basePath?: string;
}) {
  const detailHref = (id: string) => `${basePath}/${id}`;
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();

  const { data, isPending, isError, refetch } = useVisas({
    ...params,
    filter: { ...params.filter, employeur_id: employerId },
  });

  const columns: Column<VisaApplication>[] = [
    {
      key: "id",
      header: t("visaFile.fileNumber"),
      sortable: true,
      cell: (visa) => (
        <Link
          href={detailHref(visa.id)}
          className="rounded-sm font-mono text-sm font-bold text-primary hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          {visa.id}
        </Link>
      ),
    },
    {
      key: "travailleur",
      header: t("visaFile.worker"),
      cell: (visa) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {visa.travailleur.prenom} {visa.travailleur.nom}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {visa.travailleur.nationalite}
          </p>
        </div>
      ),
    },
    {
      key: "poste",
      header: t("visaFile.position"),
      sortable: true,
      cell: (visa) => <span className="text-sm">{visa.poste}</span>,
    },
    {
      key: "date_depot",
      header: t("visaFile.depositDate"),
      sortable: true,
      cell: (visa) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(visa.date_depot)}
        </span>
      ),
    },
    {
      key: "etape",
      header: t("visaFile.currentStatus"),
      // A finished file has no step left to be at, and asking for the name
      // of one printed the lookup key itself: "visa.steps.null".
      cell: (visa) => {
        // §11.1 alerts on late files. Without a mark here a director has to
        // open every file to find the one that has stalled.
        const late =
          visa.statut === "en_cours" &&
          (daysUntil(visa.date_reponse_attendue) ?? 0) < 0;

        return (
          <div className="min-w-0">
            <span className="text-sm">
              {visa.etape_courante
                ? t(`visa.steps.${visa.etape_courante}`)
                : t("visaFile.noCurrentStep")}
            </span>
            {late ? (
              <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-status-danger">
                <TriangleAlert className="size-3 shrink-0" aria-hidden="true" />
                {t("visaFile.overdue", {
                  days: Math.abs(daysUntil(visa.date_reponse_attendue) ?? 0),
                })}
              </p>
            ) : null}
          </div>
        );
      },
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (visa) => <StatusBadge kind="visa" status={visa.statut} />,
    },
    {
      key: "actions",
      header: t("common.actions"),
      className: "text-right",
      headerClassName: "text-right",
      cell: (visa) => (
        <Button asChild variant="ghost" size="sm">
          <Link href={detailHref(visa.id)}>{t("common.details")}</Link>
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Beside the filters, as on every other list screen. */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
      <FilterBar
        params={params}
        onChange={setParams}
        onReset={resetFilters}
        fields={[
          {
            key: "statut",
            label: t("common.status"),
            options: VISA_STATUSES.map((status) => ({
              value: status,
              label: t(`status.visa.${status}`),
            })),
          },
          {
            key: "etape",
            label: t("visaFile.currentStatus"),
            options: VISA_STEPS.map((step) => ({
              value: step.key,
              label: t(`visa.steps.${step.key}`),
            })),
          },
        ]}
      />
        </div>

        {/* Only the employer files a visa request; staff read the same
            table across every company. */}
        {employerId ? (
          <Button asChild variant="accent">
            <Link href={`${basePath}/nouvelle`}>
              <Plus aria-hidden="true" />
              {t("employer.newVisa")}
            </Link>
          </Button>
        ) : null}
      </div>

      <DataTable
        columns={columns}
        rows={data?.data ?? []}
        rowKey={(visa) => visa.id}
        meta={data?.meta}
        params={params}
        onParamsChange={setParams}
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        emptyTitle={t("visaFile.noFiles")}
        emptyDescription={t("visaFile.noFilesHint")}
      />
    </div>
  );
}
