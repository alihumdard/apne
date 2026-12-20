"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { DataTable, type Column } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/shared/FilterBar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { OFFER_STATUSES } from "@/config/statuses";
import {
  hasOfferMoves,
  OfferActions,
} from "@/features/offers/components/OfferActions";
import { useOffers } from "@/features/offers/hooks";
import { formatDate, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useRegions, useSectors } from "@/features/reference/hooks";
import { useListParams } from "@/lib/use-list-params";
import type { JobOffer } from "@/types/offers";

/**
 * Offer management table (original mockup 05).
 *
 * Shared by the staff workspace and the employer space; passing `employerId`
 * scopes it to one company's offers.
 */
export function StaffOfferTable({ employerId }: { employerId?: string } = {}) {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams();
  const { data, isPending, isError, refetch } = useOffers({
    ...params,
    filter: { ...params.filter, employeur_id: employerId },
  });
  const { data: sectors } = useSectors();
  const { data: regions } = useRegions();

  const columns: Column<JobOffer>[] = [
    {
      key: "intitule",
      header: t("offers.staffTitle"),
      sortable: true,
      cell: (offer) => (
        <div className="min-w-0">
          <Link
            href={`/offres/${offer.id}`}
            className="rounded-sm font-bold text-primary-dark hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            {offer.intitule}
          </Link>
          <p className="text-xs text-muted-foreground">{offer.id}</p>
        </div>
      ),
    },
    ...(employerId
      ? []
      : [
          {
            key: "employeur",
            header: t("offers.employer"),
            cell: (offer: JobOffer) => (
              <span className="text-sm">{offer.employeur.raison_sociale}</span>
            ),
          },
        ]),
    {
      key: "secteur",
      header: t("common.sector"),
      cell: (offer) => (
        <span className="text-sm">{t(`sectors.${offer.secteur}`)}</span>
      ),
    },
    {
      key: "lieu",
      header: t("offers.location"),
      cell: (offer) => <span className="text-sm">{offer.lieu}</span>,
    },
    {
      key: "date_publication",
      header: t("offers.publishedOn", { date: "" }).trim(),
      sortable: true,
      cell: (offer) => (
        <span className="text-sm whitespace-nowrap">
          {formatDate(offer.date_publication)}
        </span>
      ),
    },
    {
      key: "statut",
      header: t("common.status"),
      className: "w-40 text-right",
      headerClassName: "w-40 text-right",
      cell: (offer) => <StatusBadge kind="offer" status={offer.statut} />,
    },
    {
      key: "nb_candidatures",
      header: t("offers.applications"),
      sortable: true,
      className: "w-20 text-right",
      headerClassName: "w-20 text-right leading-tight whitespace-normal",
      cell: (offer) => (
        <span className="font-semibold">
          {formatNumber(offer.nb_candidatures)}
        </span>
      ),
    },
    {
      key: "actions",
      header: t("common.actions"),
      // Wider for the employer, whose rows carry two lifecycle buttons
      // and the way into the offer. At w-64 the three wrapped onto a
      // second line and those rows stood twice as tall as the rest.
      className: employerId ? "w-[22rem] text-right" : "w-20 text-right",
      headerClassName: cn(
        "text-right leading-tight whitespace-normal",
        employerId ? "w-[22rem]" : "w-20",
      ),
      cell: (offer) => (
        // No wrap: a row that cannot fit its actions should scroll with
        // the table, not grow downwards and break the rhythm of the list.
        <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
          {/* The employer's own offers carry their moves here: staff
              decide on offers from the validation queue instead, which
              is where their decisions are recorded. */}
          {employerId && hasOfferMoves(offer.statut) ? (
            <OfferActions offer={offer} />
          ) : null}
          <Button asChild variant="ghost" size="sm">
            <Link href={`/offres/${offer.id}`}>{t("common.view")}</Link>
          </Button>
        </div>
      ),
    },
  ];

  const filterFields = [
    {
      key: "statut",
      label: t("common.status"),
      options: OFFER_STATUSES.map((status) => ({
        value: status,
        label: t(`status.offer.${status}`),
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
  ];

  return (
    <div className="space-y-4">
      {/* Beside the filters, where every other list screen puts the
          action that adds a row. It used to sit in the page banner,
          over the photograph that runs along it. */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <FilterBar
            params={params}
            onChange={setParams}
            onReset={resetFilters}
            fields={filterFields}
            searchPlaceholder={t("offers.searchPlaceholder")}
          />
        </div>

        {/* Only the employer files an offer; staff see the same table
            across every company and have nothing to add to it. */}
        {employerId ? (
          <Button asChild variant="accent">
            <Link href="/employeur/offres/nouvelle">
              <Plus aria-hidden="true" />
              {t("employer.publishOffer")}
            </Link>
          </Button>
        ) : null}
      </div>
      <DataTable
        columns={columns}
        rows={data?.data ?? []}
        rowKey={(offer) => offer.id}
        meta={data?.meta}
        params={params}
        onParamsChange={setParams}
        isLoading={isPending}
        isError={isError}
        onRetry={() => refetch()}
        emptyTitle={t("offers.noneTitle")}
        emptyDescription={t("offers.noneHint")}
      />
    </div>
  );
}
