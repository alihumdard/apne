"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import {
  jobSeekersService,
  type SeekerProfileUpdate,
} from "@/services/jobSeekers";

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

/** S09 — the documents the seeker has filed. */
export function useSeekerDocuments(id: string) {
  return useQuery({
    queryKey: ["job-seekers", "documents", id],
    queryFn: () => jobSeekersService.documents(id),
    enabled: Boolean(id),
  });
}

export function useUploadSeekerDocument(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ type, file }: { type: string; file: File }) =>
      jobSeekersService.uploadDocument(id, type, file),
    // The profile carries its own copy of the list, so both are refreshed.
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["job-seekers", "documents", id],
      });
      void queryClient.invalidateQueries({ queryKey: ["me", "job-seeker"] });
    },
  });
}

export function useDeleteSeekerDocument(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (documentId: string) =>
      jobSeekersService.deleteDocument(id, documentId),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ["job-seekers", "documents", id],
      });
      void queryClient.invalidateQueries({ queryKey: ["me", "job-seeker"] });
    },
  });
}

/** S08 — the seeker corrects their own profile. */
export function useUpdateJobSeeker(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: SeekerProfileUpdate) =>
      jobSeekersService.update(id, body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["me", "job-seeker"] });
    },
  });
}
