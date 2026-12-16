"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  NameCell,
  REFERENCE_COLUMN,
  ReferenceCell,
} from "@/components/shared/NameCell";
import { ACCOUNT_STATUSES } from "@/config/statuses";
import { useJobSeekers } from "@/features/jobSeekers/hooks";
import { formatDate } from "@/lib/format";
import { useRegions, useSectors } from "@/features/reference/hooks";
import { useListParams } from "@/lib/use-list-params";
import type { JobSeeker } from "@/types/jobSeekers";

/** Mockup 03 — staff management of job seekers. */
export function JobSeekerTable() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useJobSeekers(params);
  const { data: sectors } = useSectors();
  const { data: regions } = useRegions();

  const columns: Column<JobSeeker>[] = [
    {
      key: "nom",
      header: t("common.name"),
      sortable: true,
      cell: (seeker) => <NameCell name={`${seeker.prenom} ${seeker.nom}`} />,
    },
    {
      key: "identifiant",
      header: t("common.reference"),
      className: REFERENCE_COLUMN,
      headerClassName: REFERENCE_COLUMN,
      cell: (seeker) => <ReferenceCell reference={seeker.id} />,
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
          {regions?.data.find((region) => region.code === seeker.region_code)?.nom}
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
            options: (regions?.data ?? []).map((region) => ({
              value: region.code,
              label: region.nom,
            })),
          },
          {
            key: "secteur",
            label: t("common.sector"),
            options: (sectors?.data ?? []).map((sector) => ({
              value: sector.code,
              label: sector.nom,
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
