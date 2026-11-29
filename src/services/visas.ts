import { apiGet, apiPatch, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { VisaApplication } from "@/types/visas";

/** `/visas` endpoints — work visas only in Version 1. */
export const visasService = {
  list: (params: ListParams = {}) =>
    apiGet<Paginated<VisaApplication>>("/visas", params),

  get: (id: string) => apiGet<Resource<VisaApplication>>(`/visas/${id}`),

  create: (body: Partial<VisaApplication>) =>
    apiPost<Resource<VisaApplication>>("/visas", body),

  /** Workflow action on the current step; every decision carries a reason. */
  act: (id: string, action: string, commentaire?: string) =>
    apiPatch<Resource<VisaApplication>>(`/visas/${id}/actions`, {
      action,
      commentaire,
    }),
};
