import { apiGet, apiPatch } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { ValidationItem } from "@/types/supervision";

export type ValidationCounts = {
  demandeur: number;
  employeur: number;
  offre: number;
};

/** Validation queue (S17). */
export const validationService = {
  list: (params: ListParams = {}) =>
    apiGet<Paginated<ValidationItem>>("/validation", params),

  counts: () => apiGet<Resource<ValidationCounts>>("/validation/counts"),

  /** Refusal always carries a reason, per the architecture's audit rules. */
  decide: (id: string, decision: "valider" | "rejeter", motif?: string) =>
    apiPatch<Resource<ValidationItem>>(`/validation/${id}`, {
      decision,
      motif,
    }),
};
