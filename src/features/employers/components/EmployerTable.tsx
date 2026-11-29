"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { REGIONS } from "@/config/roles";
import { ACCOUNT_STATUSES } from "@/config/statuses";
import { useListParams } from "@/lib/use-list-params";
import { employers } from "@/mocks/fixtures/reference";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { SECTORS, type EmployerRef } from "@/types/offers";

/**
 * Mockup 04 — staff management of employer accounts.
 *
 * Offer counts are derived from the offer fixtures rather than stored, so this
 * screen cannot disagree with the offers list.
 */
type EmployerRow = EmployerRef & {
  offres: number;
  statut: "valide" | "en_attente" | "rejete" | "desactive";
};

const rows: EmployerRow[] = employers.map((employer, index) => ({
  ...employer,
  offres: offerFixtures.filter((offer) => offer.employeur.id === employer.id)
    .length,
  // A couple of pending and one rejected account so every state is visible.
  statut:
    index === 4 ? "en_attente" : index === 9 ? "rejete" : index === 11 ? "desactive" : "valide",
}));

export function EmployerTable() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();

  const filter = params.filter ?? {};
  const search = (params.search ?? "").toLowerCase();

  const filtered = rows.filter((row) => {
    if (filter.statut && row.statut !== filter.statut) return false;
    if (filter.secteur && row.secteur !== filter.secteur) return false;
    if (filter.region_code && row.region_code !== filter.region_code) {
      return false;
    }
    if (search && !`${row.raison_sociale} ${row.id}`.toLowerCase().includes(search)) {
      return false;
    }
    return true;
  });

  const perPage = params.per_page ?? 10;
  const page = params.page ?? 1;
  const pageRows = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<EmployerRow>[] = [
    {
      key: "raison_sociale",
      header: t("employer.companyName"),
      cell: (row) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-primary-dark">
            {row.raison_sociale}
          </p>
          <p className="truncate font-mono text-xs text-muted-foreground">
            {row.id}
          </p>
        </div>
      ),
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
          {REGIONS.find((region) => region.code === row.region_code)?.name}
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
            options: SECTORS.map((sector) => ({
              value: sector,
              label: t(`sectors.${sector}`),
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
        ]}
      />
      <DataTable
        columns={columns}
        rows={pageRows}
        rowKey={(row) => row.id}
        meta={{
          current_page: page,
          from: filtered.length ? (page - 1) * perPage + 1 : null,
          last_page: Math.max(1, Math.ceil(filtered.length / perPage)),
          path: "/employers",
          per_page: perPage,
          to: Math.min(page * perPage, filtered.length),
          total: filtered.length,
        }}
        params={params}
        onParamsChange={setParams}
      />
    </div>
  );
}
