"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  Search,
  SearchX,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  useContractTypes,
  useRegions,
  useSectors,
} from "@/features/reference/hooks";
import { useState, useSyncExternalStore } from "react";

import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useOfferFacets,
  usePublicOffers,
} from "@/features/offers/hooks";
import { formatDate } from "@/lib/format";
import { useListParams } from "@/lib/use-list-params";

/** The clock never changes under us, so there is nothing to subscribe to. */
const subscribeToNothing = () => () => {};

/**
 * One timestamp for the life of the module.
 *
 * `useSyncExternalStore` compares snapshots by identity, so returning a
 * fresh `Date.now()` on every call makes React re-render without end.
 */
const MOUNTED_AT = Date.now();
const readClock = () => MOUNTED_AT;
const serverClock = (): number | null => null;

/** An offer published within this many days carries the "new" flag. */
const NEW_WITHIN_DAYS = 7;

/**
 * Public job search (S01): keyword, region, sector and contract filters with
 * sorting and pagination, all driven by the URL so a search can be shared.
 *
 * The sidebar's checkboxes write the same URL parameters the top bar does,
 * so the two never disagree about what is being filtered.
 */
type FilterGroupData = {
  key: string;
  label: string;
  options: { value: string; label: string }[];
  /** Published offers behind each value, keyed by code; may be absent. */
  counts?: Record<string, number>;
};

/** How many options a group shows before it offers the rest. */
const VISIBLE_OPTIONS = 6;

/**
 * One filter group.
 *
 * Every option is reachable: the list was cut at five with nothing to
 * open it, so three of Niger's eight regions, and half the sectors,
 * could not be filtered on at all.
 */
function FilterGroup({
  group,
  selected,
  onToggle,
}: {
  group: FilterGroupData;
  selected: string | number | boolean | undefined;
  onToggle: (value: string) => void;
}) {
  const t = useTranslations();
  const [expanded, setExpanded] = useState(false);

  const overflow = group.options.length - VISIBLE_OPTIONS;
  const visible = expanded
    ? group.options
    : group.options.slice(0, VISIBLE_OPTIONS);

  return (
    <section>
      <h3 className="font-bold text-primary-dark">{group.label}</h3>
      <ul className="mt-2 space-y-1.5">
        {visible.map((option) => (
          <li key={option.value}>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground/80">
              <input
                type="checkbox"
                checked={selected === option.value}
                onChange={() => onToggle(option.value)}
                className="size-4 shrink-0 rounded border-border accent-primary"
              />
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              {/* How many offers the filter would leave. A value with
                  none is still listed — hiding it would make the list
                  change shape as other filters are applied. */}
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {group.counts?.[option.value] ?? 0}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {overflow > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((isOpen: boolean) => !isOpen)}
          className="mt-2 text-xs font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          {expanded
            ? t("offers.filterShowLess")
            : t("offers.filterShowAll", { count: overflow })}
        </button>
      ) : null}
    </section>
  );
}

export function PublicOfferList() {
  const t = useTranslations();
  const { params, setParams, resetFilters } = useListParams({ per_page: 5 });
  const { data, isPending, isError, refetch, isPlaceholderData } =
    usePublicOffers(params);

  const offers = data?.data ?? [];
  const meta = data?.meta;

  const filter = (params.filter ?? {}) as Record<string, string | undefined>;

  /** Writes one filter value, clearing it when the same option is chosen. */
  const toggleFilter = (key: string, value: string) =>
    setParams({
      page: 1,
      filter: { ...filter, [key]: filter[key] === value ? undefined : value },
    });

  const { data: sectors } = useSectors();
  const { data: regions } = useRegions();
  const { data: contractTypes } = useContractTypes();
  // Counts per filter value, so the sidebar says what each one holds
  // before it is tried. The endpoint existed and nothing read it.
  const { data: facets } = useOfferFacets();

  const groups: FilterGroupData[] = [
    {
      key: "secteur",
      label: t("offers.filterSector"),
      // From the API, not a list compiled into the build: these are the
      // administrator's to extend, and a sector added in administration
      // has to reach the filter.
      options: (sectors?.data ?? []).map((sector) => ({
        value: sector.code,
        label: sector.nom,
      })),
      counts: facets?.secteurs,
    },
    {
      key: "type_contrat",
      label: t("offers.filterContract"),
      options: (contractTypes?.data ?? []).map((type) => ({
        value: type.code,
        label: type.nom,
      })),
      counts: facets?.types_contrat,
    },
    {
      key: "region_code",
      label: t("offers.filterLocation"),
      options: (regions?.data ?? []).map((region) => ({
        value: region.code,
        label: region.nom,
      })),
      counts: facets?.regions,
    },
  ];

  // The clock differs between the server and the browser, so reading it
  // while rendering gives the two a different answer and the markup no
  // longer matches. The server snapshot is null, so the flag appears only
  // once the browser has taken over.
  const now = useSyncExternalStore(subscribeToNothing, readClock, serverClock);

  const isNew = (published: string | null) => {
    if (!published || now === null) return false;
    const age = now - new Date(published).getTime();
    return age >= 0 && age < NEW_WITHIN_DAYS * 86_400_000;
  };

  return (
    <div className="space-y-5">
      {/* The search bar, above both columns. */}
      <form
        className="grid gap-3 rounded-2xl bg-canvas p-4 sm:p-5 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))_auto]"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="min-w-0">
          <label
            htmlFor="offer-search"
            className="text-sm font-extrabold text-primary"
          >
            {t("offers.searchTitle")}
          </label>
          <div className="relative mt-2">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="offer-search"
              type="search"
              value={params.search ?? ""}
              onChange={(event) =>
                setParams({ page: 1, search: event.target.value || undefined })
              }
              placeholder={t("offers.searchPlaceholder")}
              className="pl-9"
            />
          </div>
        </div>

        {groups.map((group) => (
          <div key={group.key} className="min-w-0">
            <span className="text-sm font-extrabold text-primary">
              {group.label}
            </span>
            <Select
              value={filter[group.key] ?? "all"}
              onValueChange={(value) =>
                setParams({
                  page: 1,
                  filter: {
                    ...filter,
                    [group.key]: value === "all" ? undefined : value,
                  },
                })
              }
            >
              <SelectTrigger aria-label={group.label} className="mt-2 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("common.all")}</SelectItem>
                {group.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}

        <Button type="submit" variant="accent" className="self-end rounded-lg px-6">
          <Search aria-hidden="true" />
          {t("offers.searchCta")}
        </Button>
      </form>

      <div className="grid gap-5 lg:grid-cols-[16rem_minmax(0,1fr)]">
        {/* The filter sidebar. */}
        <aside className="h-fit rounded-2xl bg-canvas p-5">
          <h2 className="text-lg font-extrabold text-primary">
            {t("offers.filtersTitle")}
          </h2>
          <div className="mt-2 h-1 w-14 rounded-full bg-accent" aria-hidden="true" />

          <div className="mt-4 space-y-5">
            {groups.map((group) => (
              <FilterGroup
                key={group.key}
                group={group}
                selected={filter[group.key]}
                onToggle={(value) => toggleFilter(group.key, value)}
              />
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="mt-4 w-full"
            onClick={resetFilters}
          >
            {t("common.resetFilters")}
          </Button>
        </aside>

        {/* The results. */}
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-base font-extrabold text-primary">
              {isPending ? (
                <Skeleton className="h-5 w-40" />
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

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {t("offers.sortBy")} :
              </span>
              <Select
                value={params.sort ?? "-date_publication"}
                onValueChange={(sort) => setParams({ sort })}
              >
                <SelectTrigger
                  aria-label={t("offers.sortBy")}
                  className="h-10 w-auto min-w-48"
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
          </div>

          {isPending ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-28 rounded-xl" />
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
            <ul className="space-y-3">
              {offers.map((offer) => (
                <li
                  key={offer.id}
                  className="relative flex flex-col gap-3 rounded-xl bg-canvas p-4 transition-shadow sm:flex-row sm:items-start sm:gap-4 hover:shadow-[0_2px_6px_rgba(0,0,0,0.06),0_14px_30px_-16px_rgba(0,0,0,0.2)] sm:p-5"
                >
                  {isNew(offer.date_publication) ? (
                    <span className="absolute -top-2 left-4 rounded-md bg-status-success px-2 py-0.5 text-xs font-bold text-primary-foreground">
                      {t("offers.isNew")}
                    </span>
                  ) : null}

                  <div className="flex min-w-0 flex-1 gap-3 sm:gap-4">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-status-success-subtle text-status-success sm:size-14"
                    aria-hidden="true"
                  >
                    <Briefcase className="size-6 sm:size-7" strokeWidth={1.6} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-balance text-primary">
                      {offer.intitule}
                    </h3>

                    <p className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Building2 className="size-4 shrink-0" aria-hidden="true" />
                        {offer.employeur.raison_sociale}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-4 shrink-0" aria-hidden="true" />
                        {offer.lieu}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                        {t(`contractTypes.${offer.type_contrat}`)}
                      </span>
                    </p>

                    {offer.description ? (
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground/75">
                        {offer.description}
                      </p>
                    ) : null}
                  </div>
                  </div>

                  <div className="flex shrink-0 flex-row-reverse items-center justify-between gap-2 sm:flex-col sm:items-end">
                    {offer.date_publication ? (
                      <span className="rounded-md bg-status-success-subtle px-2.5 py-1 text-xs font-semibold text-primary">
                        {t("offers.publishedOn", {
                          date: formatDate(offer.date_publication),
                        })}
                      </span>
                    ) : null}
                    <Button asChild variant="outline" size="sm" className="rounded-lg">
                      <Link href={`/offres/${offer.id}`}>
                        {t("offers.viewOffer")}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {meta && meta.last_page > 1 ? (
            <nav
              className="flex items-center justify-center gap-2 pt-1"
              aria-label={t("table.page", {
                page: meta.current_page,
                last: meta.last_page,
              })}
            >
              <button
                type="button"
                disabled={meta.current_page <= 1}
                onClick={() => setParams({ page: meta.current_page - 1 })}
                aria-label={t("common.previous")}
                className="flex size-9 items-center justify-center rounded-lg bg-canvas text-primary transition-colors disabled:opacity-40 hover:not-disabled:bg-status-success-subtle"
              >
                <ChevronLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />
              </button>

              {Array.from({ length: meta.last_page }, (_, index) => index + 1)
                .filter(
                  (page) =>
                    page === 1 ||
                    page === meta.last_page ||
                    Math.abs(page - meta.current_page) <= 2,
                )
                .map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setParams({ page })}
                    aria-current={page === meta.current_page ? "page" : undefined}
                    className={`size-9 rounded-lg text-sm font-bold transition-colors ${
                      page === meta.current_page
                        ? "bg-primary text-primary-foreground"
                        : "bg-canvas text-primary hover:bg-status-success-subtle"
                    }`}
                  >
                    {page}
                  </button>
                ))}

              <button
                type="button"
                disabled={meta.current_page >= meta.last_page}
                onClick={() => setParams({ page: meta.current_page + 1 })}
                aria-label={t("common.next")}
                className="flex size-9 items-center justify-center rounded-lg bg-canvas text-primary transition-colors disabled:opacity-40 hover:not-disabled:bg-status-success-subtle"
              >
                <ChevronRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
