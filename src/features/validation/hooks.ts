"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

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

/**
 * Validate or refuse an item in the queue.
 *
 * Both the queue and its counts are invalidated: deciding removes the item
 * from one and decrements the other, and leaving either stale would show a
 * counsellor work that is already done.
 */
export function useDecideValidation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      decision,
      motif,
    }: {
      id: string;
      decision: "valide" | "rejete";
      motif?: string;
    }) => validationService.decide(id, decision, motif),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["validation"] });
      // A decision on an offer changes its status, so its listings follow.
      void queryClient.invalidateQueries({ queryKey: ["offers"] });
    },
  });
}
