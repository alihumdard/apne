"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { ApplicationStatus } from "@/config/statuses";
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

/**
 * Move an application along.
 *
 * The server appends the change to the application's history with its
 * author, so the detail view is invalidated too: its timeline is now a step
 * longer than what is cached.
 */
export function useChangeApplicationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      statut,
      commentaire,
      entretien,
    }: {
      id: string;
      statut: ApplicationStatus;
      commentaire?: string;
      entretien?: { date: string; lieu: string; type: string };
    }) =>
      applicationsService.changeStatus(id, statut, { commentaire, entretien }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["applications"] });
      // An offer's candidate count follows from its applications.
      void queryClient.invalidateQueries({ queryKey: ["offers"] });
    },
  });
}

/** Apply to an offer. */
export function useApplyToOffer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (offerId: string) => applicationsService.apply(offerId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["applications"] });
      // The offer's candidate count follows from its applications, and the
      // seeker's dashboard counts them too.
      void queryClient.invalidateQueries({ queryKey: ["offers"] });
      void queryClient.invalidateQueries({ queryKey: ["jobSeekers"] });
    },
  });
}
