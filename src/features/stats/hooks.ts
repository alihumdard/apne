"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import { statsService } from "@/services/stats";

export function useDashboardStats(params: ListParams = {}) {
  return useQuery({
    queryKey: qk.stats.dashboard(params),
    queryFn: () => statsService.dashboard(params),
    placeholderData: keepPreviousData,
  });
}
