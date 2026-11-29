import { apiGet, apiPatch } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { ApplicationStatus } from "@/config/statuses";
import type { Application } from "@/types/applications";

/** `/applications` endpoints. */
export const applicationsService = {
  list: (params: ListParams = {}) =>
    apiGet<Paginated<Application>>("/applications", params),

  get: (id: string) => apiGet<Resource<Application>>(`/applications/${id}`),

  /** Status transitions; `motif` is required on refusal. */
  changeStatus: (id: string, statut: ApplicationStatus, motif?: string) =>
    apiPatch<Resource<Application>>(`/applications/${id}/status`, {
      statut,
      motif,
    }),
};
