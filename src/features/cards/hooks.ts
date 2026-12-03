"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { CardStatus } from "@/config/statuses";
import type { ListParams } from "@/lib/api/types";
import { cardsService } from "@/services/cards";

export function useCards(params: ListParams) {
  return useQuery({
    queryKey: ["cards", "list", params],
    queryFn: () => cardsService.list(params),
    placeholderData: keepPreviousData,
  });
}

/**
 * Issue a card.
 *
 * The listings are invalidated rather than updated by hand: the card comes
 * back with its number, its dates and its token, and guessing at those here
 * would be a second source of truth.
 */
export function useIssueCard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (demandeurId: string) => cardsService.issue(demandeurId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });
}

/** Suspend, revoke or restore a card. */
export function useChangeCardStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      numero,
      statut,
      motif,
    }: {
      numero: string;
      statut: CardStatus;
      motif?: string;
    }) => cardsService.changeStatus(numero, statut, motif),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });
}
