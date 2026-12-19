"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { OfferStatus } from "@/config/statuses";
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

/**
 * Publish an offer.
 *
 * The listings are invalidated rather than updated by hand: the offer comes
 * back from the server with its reference and its status, and guessing at
 * those here would be a second source of truth.
 */
export function useCreateOffer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: Parameters<typeof offersService.create>[0]) =>
      offersService.create(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: qk.offers.all });
    },
  });
}

/** Validate, refuse or archive an offer. A refusal must carry its reason. */
export function useChangeOfferStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      statut,
      motif,
    }: {
      id: string;
      statut: OfferStatus;
      motif?: string;
    }) => offersService.changeStatus(id, statut, motif),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: qk.offers.all });
    },
  });
}

/**
 * Edit an offer in place.
 *
 * The listings are invalidated rather than patched by hand: the server
 * decides what the saved offer looks like, and a second guess at it here
 * would be a second source of truth.
 */
export function useUpdateOffer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      ...body
    }: { id: string } & Parameters<typeof offersService.update>[1]) =>
      offersService.update(id, body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: qk.offers.all });
    },
  });
}
