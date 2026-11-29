"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import { offersService } from "@/services/offers";

/**
 * `keepPreviousData` keeps the current rows on screen while the next page
 * loads, so paginating does not flash an empty table.
 */
export function useOffers(params: ListParams) {
  return useQuery({
    queryKey: qk.offers.list(params),
    queryFn: () => offersService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function usePublicOffers(params: ListParams) {
  return useQuery({
    queryKey: qk.offers.publicList(params),
    queryFn: () => offersService.listPublic(params),
    placeholderData: keepPreviousData,
  });
}

export function useOffer(id: string) {
  return useQuery({
    queryKey: qk.offers.detail(id),
    queryFn: () => offersService.get(id),
    enabled: Boolean(id),
  });
}

export function useOfferFacets() {
  return useQuery({
    queryKey: qk.offers.facets(),
    queryFn: () => offersService.facets(),
    // Facets shift slowly; no need to refetch them per filter change.
    staleTime: 5 * 60_000,
  });
}
