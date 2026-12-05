import { apiGet, apiPatch, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { ApplicationStatus } from "@/config/statuses";
import type { Application } from "@/types/applications";

/** `/applications` endpoints. */
export const applicationsService = {
  list: (params: ListParams = {}) =>
    apiGet<Paginated<Application>>("/applications", params),

  get: (id: string) => apiGet<Resource<Application>>(`/applications/${id}`),

  /** A job seeker applies to a published offer. */
  apply: (offerId: string) =>
    apiPost<Resource<Application>>("/applications", { offre_id: offerId }),

  /**
   * Status transitions. A refusal carries its reason, and a shortlisting
   * may carry the interview it schedules.
   */
  changeStatus: (
    id: string,
    statut: ApplicationStatus,
    options: {
      commentaire?: string;
      entretien?: { date: string; lieu: string; type: string };
    } = {},
  ) =>
    apiPatch<Resource<Application>>(`/applications/${id}/status`, {
      statut,
      ...options,
    }),
};
