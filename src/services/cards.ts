import { apiGet, apiPatch, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { CardStatus } from "@/config/statuses";
import type { AnpeCard, CardVerification } from "@/types/cards";

/** `/cards` and the public `/verify` endpoint. */
export const cardsService = {
  list: (params: ListParams = {}) => apiGet<Paginated<AnpeCard>>("/cards", params),

  /** Issues a card to a validated job seeker. */
  issue: (demandeurId: string) =>
    apiPost<Resource<AnpeCard>>("/cards", { demandeur_id: demandeurId }),

  /** Suspends, revokes or restores a card. A withdrawal states why. */
  changeStatus: (numero: string, statut: CardStatus, motif?: string) =>
    apiPatch<Resource<AnpeCard>>(`/cards/${numero}`, { statut, motif }),

  /** Public: no authentication, no personal data in the response. */
  verify: (identifier: string) =>
    apiGet<Resource<CardVerification>>(
      `/verify/${encodeURIComponent(identifier)}`,
    ),
};
