"use client";

import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { REFERENCE_COLUMN } from "@/components/shared/NameCell";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { REGIONS } from "@/config/roles";
import { CARD_STATUSES } from "@/config/statuses";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";
import { useCards } from "@/features/cards/hooks";
import type { AnpeCard } from "@/types/cards";

/**
 * Mockup 07 — ANPE card management.
 *
 * Filtering and pagination are the server's: a listing that grows with the
 * agency cannot be narrowed in the browser.
 */
export function CardTable() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();

  const { data, isPending } = useCards(params);
  const rows = data?.data ?? [];

  const columns: Column<AnpeCard>[] = [
    {
      key: "id",
      header: t("staff.cardNumber"),
      className: REFERENCE_COLUMN,
      headerClassName: REFERENCE_COLUMN,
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
        isLoading={isPending}
        meta={data?.meta}
        params={params}
        onParamsChange={setParams}
      />
    </div>
  );
}
