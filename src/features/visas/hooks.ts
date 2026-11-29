"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import { visasService } from "@/services/visas";

export function useVisas(params: ListParams) {
  return useQuery({
    queryKey: qk.visas.list(params),
    queryFn: () => visasService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useVisa(id: string) {
  return useQuery({
    queryKey: qk.visas.detail(id),
    queryFn: () => visasService.get(id),
    enabled: Boolean(id),
  });
}
