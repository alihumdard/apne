"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { validationService } from "@/services/validation";

export function useValidationQueue(params: ListParams) {
  return useQuery({
    queryKey: ["validation", "list", params],
    queryFn: () => validationService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useValidationCounts() {
  return useQuery({
    queryKey: ["validation", "counts"],
    queryFn: () => validationService.counts(),
  });
}
