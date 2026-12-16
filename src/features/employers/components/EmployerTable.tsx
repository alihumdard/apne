"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import {
  NameCell,
  REFERENCE_COLUMN,
  ReferenceCell,
} from "@/components/shared/NameCell";
import { ACCOUNT_STATUSES } from "@/config/statuses";
import { useEmployers } from "@/features/employers/hooks";
import { useRegions, useSectors } from "@/features/reference/hooks";
import { useListParams } from "@/lib/use-list-params";
import type { EmployerRow } from "@/services/employers";

/**
 * Mockup 04 — staff management of employer accounts.
 *
 * Reads the register through the API, which scopes it to the agent's own
 * region, so a regional counsellor never sees another region's companies.
 */
export function EmployerTable() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending } = useEmployers(params);
  const { data: sectors } = useSectors();
  const { data: regions } = useRegions();

  const rows = data?.data ?? [];

  const columns: Column<EmployerRow>[] = [
    {
      key: "raison_sociale",
      header: t("employer.companyName"),
      cell: (row) => <NameCell name={row.raison_sociale} />,
    },
    {
      key: "identifiant",
      header: t("common.reference"),
      className: REFERENCE_COLUMN,
      headerClassName: REFERENCE_COLUMN,
      cell: (row) => <ReferenceCell reference={row.id} />,
    },
    {
      key: "secteur",
      header: t("common.sector"),
      cell: (row) => (
        <span className="text-sm">{t(`sectors.${row.secteur}`)}</span>
      ),
    },
    {
      key: "region",
      header: t("common.region"),
      cell: (row) => (
        <span className="text-sm">
          {regions?.data.find((region) => region.code === row.region_code)?.nom}
        </span>
      ),
    },
    {
      key: "offres",
      header: t("staff.kpiOffers"),
      className: "text-right",
      headerClassName: "text-right",
      cell: (row) => <Badge tone="primary">{row.offres}</Badge>,
    },
    {
      key: "telephone",
      header: t("common.phone"),
      cell: (row) => (
        <span className="text-sm text-muted-foreground">
          {row.telephone ?? "—"}
        </span>
      ),
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (row) => <StatusBadge kind="account" status={row.statut} />,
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
            key: "secteur",
            label: t("common.sector"),
            options: (sectors?.data ?? []).map((sector) => ({
              value: sector.code,
              label: sector.nom,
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
        ]}
      />
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(row) => row.id}
        isLoading={isPending}
        meta={data?.meta}
        params={params}
        onParamsChange={setParams}
      />
    </div>
  );
}
