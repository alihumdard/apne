"use client";

import { Loader2, SearchX } from "lucide-react";
import { useTranslations } from "next-intl";

import { EmptyState } from "@/components/shared/EmptyState";
import { FilterBar } from "@/components/shared/FilterBar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { REGIONS } from "@/config/roles";
import { OfferCard } from "@/features/offers/components/OfferCard";
import { usePublicOffers } from "@/features/offers/hooks";
import { useListParams } from "@/lib/use-list-params";
import { CONTRACT_TYPES, SECTORS } from "@/types/offers";

/**
 * Public job search (S01): keyword, region, sector and contract filters with
 * sorting and pagination, all driven by the URL so a search can be shared.
 */
export function PublicOfferList() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams({ per_page: 8 });
  const { data, isPending, isError, refetch, isPlaceholderData } =
    usePublicOffers(params);

  const offers = data?.data ?? [];
  const meta = data?.meta;

  const filterFields = [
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
    {
      key: "type_contrat",
      label: t("offers.contractType"),
      options: CONTRACT_TYPES.map((type) => ({
        value: type,
        label: t(`contractTypes.${type}`),
      })),
    },
  ];

  return (
    <div className="space-y-4">
      <FilterBar
        params={params}
        onChange={setParams}
        onReset={resetFilters}
        fields={filterFields}
        searchPlaceholder={t("offers.searchPlaceholder")}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary-dark">
          {isPending ? (
            <Skeleton className="h-4 w-32" />
          ) : (
            t("offers.found", { count: meta?.total ?? 0 })
          )}
          {isPlaceholderData ? (
            <Loader2
              className="size-4 animate-spin text-muted-foreground"
              aria-label={t("common.loading")}
            />
          ) : null}
        </div>

        <Select
          value={params.sort ?? "-date_publication"}
          onValueChange={(sort) => setParams({ sort })}
        >
          <SelectTrigger
            aria-label={t("offers.sortBy")}
            className="h-10 w-auto min-w-56"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="-date_publication">
              {t("offers.sortRecent")}
            </SelectItem>
            <SelectItem value="date_publication">
              {t("offers.sortOldest")}
            </SelectItem>
            <SelectItem value="intitule">{t("offers.sortTitle")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isPending ? (
        <div className="grid gap-3 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <EmptyState
          tone="danger"
          title={t("table.error")}
          action={
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              {t("table.retry")}
            </Button>
          }
        />
      ) : offers.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title={t("offers.noneTitle")}
          description={t("offers.noneHint")}
          action={
            <Button variant="outline" size="sm" onClick={resetFilters}>
              {t("common.resetFilters")}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}

      {meta && meta.last_page > 1 ? (
        <nav
          className="flex items-center justify-center gap-2"
          aria-label={t("table.page", {
            page: meta.current_page,
            last: meta.last_page,
          })}
        >
          <Button
            variant="outline"
            size="sm"
            disabled={meta.current_page <= 1}
            onClick={() => setParams({ page: meta.current_page - 1 })}
          >
            {t("common.previous")}
          </Button>
          <span className="px-2 text-sm font-semibold">
            {t("table.page", {
              page: meta.current_page,
              last: meta.last_page,
            })}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={meta.current_page >= meta.last_page}
            onClick={() => setParams({ page: meta.current_page + 1 })}
          >
            {t("common.next")}
          </Button>
        </nav>
      ) : null}
    </div>
  );
}
