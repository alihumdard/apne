"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import { applicationsService } from "@/services/applications";

export function useApplications(params: ListParams) {
  return useQuery({
    queryKey: qk.applications.list(params),
    queryFn: () => applicationsService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useApplication(id: string) {
  return useQuery({
    queryKey: qk.applications.detail(id),
    queryFn: () => applicationsService.get(id),
    enabled: Boolean(id),
  });
}
