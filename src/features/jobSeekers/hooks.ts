"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import { jobSeekersService } from "@/services/jobSeekers";

export function useCurrentJobSeeker() {
  return useQuery({
    queryKey: ["me", "job-seeker"],
    queryFn: () => jobSeekersService.me(),
    staleTime: 5 * 60_000,
  });
}

export function useJobSeekerDashboard(id: string) {
  return useQuery({
    queryKey: ["job-seekers", "dashboard", id],
    queryFn: () => jobSeekersService.dashboard(id),
    enabled: Boolean(id),
  });
}

export function useRecommendedOffers(id: string, params: ListParams) {
  return useQuery({
    queryKey: ["job-seekers", "recommended", id, params],
    queryFn: () => jobSeekersService.recommendedOffers(id, params),
    enabled: Boolean(id),
    placeholderData: keepPreviousData,
  });
}

export function useJobSeekers(params: ListParams) {
  return useQuery({
    queryKey: qk.jobSeekers.list(params),
    queryFn: () => jobSeekersService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useJobSeeker(id: string) {
  return useQuery({
    queryKey: qk.jobSeekers.detail(id),
    queryFn: () => jobSeekersService.get(id),
    enabled: Boolean(id),
  });
}
