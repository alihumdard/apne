"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { REGIONS } from "@/config/roles";
import { CARD_STATUSES } from "@/config/statuses";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import { cardFixtures } from "@/mocks/fixtures/cards";
import type { AnpeCard } from "@/types/cards";

/**
 * Mockup 07 — ANPE card management.
 *
 * Reads the fixtures directly: card listing has no dedicated endpoint yet, so
 * this is the one screen whose data does not pass through the service layer.
 * It moves behind `/cards` when that endpoint exists.
 */
export function CardTable() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();

  const filter = params.filter ?? {};
  const search = (params.search ?? "").toLowerCase();

  const filtered = cardFixtures.filter((card) => {
    if (filter.statut && card.statut !== filter.statut) return false;
    if (filter.region_code && card.region_code !== filter.region_code) {
      return false;
    }
    if (
      search &&
      !`${card.prenom} ${card.nom} ${card.id}`.toLowerCase().includes(search)
    ) {
      return false;
    }
    return true;
  });

  const perPage = params.per_page ?? 10;
  const page = params.page ?? 1;
  const rows = filtered.slice((page - 1) * perPage, page * perPage);

  const columns: Column<AnpeCard>[] = [
    {
      key: "id",
      header: t("staff.cardNumber"),
      cell: (card) => (
        <span className="font-mono text-sm font-semibold text-primary-dark">
          {card.id}
        </span>
      ),
    },
    {
      key: "titulaire",
      header: t("staff.holder"),
      cell: (card) => (
        <span className="text-sm">
          {card.prenom} {card.nom}
        </span>
      ),
    },
    {
      key: "region",
      header: t("common.region"),
      cell: (card) => (
        <span className="text-sm">
          {REGIONS.find((region) => region.code === card.region_code)?.name}
        </span>
      ),
    },
    {
      key: "emission",
      header: t("staff.issuedOn"),
      cell: (card) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(card.date_emission)}
        </span>
      ),
    },
    {
      key: "validite",
      header: t("staff.expiresOn"),
      cell: (card) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(card.date_expiration)}
        </span>
      ),
    },
    {
      key: "statut",
      header: t("common.status"),
      cell: (card) => <StatusBadge kind="card" status={card.statut} />,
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
            options: CARD_STATUSES.map((status) => ({
              value: status,
              label: t(`status.card.${status}`),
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
        rows={rows}
        rowKey={(card) => card.id}
        meta={{
          current_page: page,
          from: filtered.length ? (page - 1) * perPage + 1 : null,
          last_page: Math.max(1, Math.ceil(filtered.length / perPage)),
          path: "/cards",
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
