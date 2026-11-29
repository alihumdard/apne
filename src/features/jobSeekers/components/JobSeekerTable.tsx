"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { REGIONS } from "@/config/roles";
import { ACCOUNT_STATUSES } from "@/config/statuses";
import { useJobSeekers } from "@/features/jobSeekers/hooks";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import { SECTORS } from "@/types/offers";
import type { JobSeeker } from "@/types/jobSeekers";

/** Mockup 03 — staff management of job seekers. */
export function JobSeekerTable() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useJobSeekers(params);

  const columns: Column<JobSeeker>[] = [
    {
      key: "nom",
      header: t("common.name"),
      sortable: true,
      cell: (seeker) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {seeker.prenom} {seeker.nom}
          </p>
          <p className="truncate font-mono text-xs text-muted-foreground">
            {seeker.id}
          </p>
        </div>
      ),
    },
    {
      key: "metier",
      header: t("staff.profile"),
      cell: (seeker) => <span className="text-sm">{seeker.metier}</span>,
    },
    {
      key: "region",
      header: t("common.region"),
      cell: (seeker) => (
        <span className="text-sm">
          {REGIONS.find((region) => region.code === seeker.region_code)?.name}
        </span>
      ),
    },
    {
      key: "date_inscription",
      header: t("staff.registeredOn"),
      sortable: true,
      cell: (seeker) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(seeker.date_inscription)}
        </span>
      ),
    },
    {
      key: "completude",
      header: t("staff.completeness"),
      sortable: true,
      cell: (seeker) => (
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-14 overflow-hidden rounded-full bg-border-subtle">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${seeker.completude}%` }}
            />
          </div>
          <span className="text-xs tabular-nums">{seeker.completude} %</span>
        </div>
      ),
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (seeker) => <StatusBadge kind="account" status={seeker.statut} />,
    },
  ];

  return (
    <div className="space-y-4">
      <FilterBar
        params={params}
        onChange={setParams}
        onReset={resetFilters}
        fields={[
          {
            key: "statut",
            label: t("common.status"),
            options: ACCOUNT_STATUSES.map((status) => ({
              value: status,
              label: t(`status.account.${status}`),
            })),
          },
          {
            key: "region_code",
            label: t("common.region"),
            options: REGIONS.map((region) => ({
              value: region.code,
              label: region.name,
            })),
          },
          {
            key: "secteur",
            label: t("common.sector"),
            options: SECTORS.map((sector) => ({
              value: sector,
              label: t(`sectors.${sector}`),
            })),
          },
        ]}
      />
      <DataTable
        columns={columns}
        rows={data?.data ?? []}
        rowKey={(seeker) => seeker.id}
        meta={data?.meta}
        params={params}
        onParamsChange={setParams}
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
      />
    </div>
  );
}
