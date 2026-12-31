"use client";

import { useQuery } from "@tanstack/react-query";

import { referenceService } from "@/services/reference";

/**
 * The reference lists behind the filters and the forms.
 *
 * They change rarely and every screen needs them, so they are held for
 * the session rather than refetched on each mount.
 */
const SHARED = { staleTime: 30 * 60_000, gcTime: 60 * 60_000 };

export function useRegions() {
  return useQuery({
    queryKey: ["reference", "regions"],
    queryFn: () => referenceService.regions(),
    ...SHARED,
  });
}

export function useSectors() {
  return useQuery({
    queryKey: ["reference", "sectors"],
    queryFn: () => referenceService.sectors(),
    ...SHARED,
  });
}

export function useQualificationLevels() {
  return useQuery({
    queryKey: ["reference", "qualification-levels"],
    queryFn: () => referenceService.qualificationLevels(),
    ...SHARED,
  });
}

/**
 * The bureaux of §6.2.
 *
 * Unlike the lists above this one needs a token, so it is only asked for
 * where a signed-in administrator is attaching an account to a bureau.
 */
export function useOffices(enabled = true) {
  return useQuery({
    queryKey: ["reference", "offices"],
    queryFn: () => referenceService.offices(),
    enabled,
    ...SHARED,
  });
}

export function useContractTypes() {
  return useQuery({
    queryKey: ["reference", "contract-types"],
    queryFn: () => referenceService.contractTypes(),
    ...SHARED,
  });
}
