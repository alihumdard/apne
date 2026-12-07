"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { employersService } from "@/services/employers";

export function useEmployers(params: ListParams) {
  return useQuery({
    queryKey: ["employers", "list", params],
    queryFn: () => employersService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useCurrentEmployer() {
  return useQuery({
    queryKey: ["me", "employer"],
    queryFn: () => employersService.me(),
    staleTime: 5 * 60_000,
  });
}

export function useEmployerDashboard(id: string) {
  return useQuery({
    queryKey: ["employers", "dashboard", id],
    queryFn: () => employersService.dashboard(id),
    enabled: Boolean(id),
  });
}

export function useEmployerUsers(id: string) {
  return useQuery({
    queryKey: ["employers", "users", id],
    queryFn: () => employersService.users(id),
    enabled: Boolean(id),
  });
}
