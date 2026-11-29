import { apiGet, apiPatch, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { OfferStatus } from "@/config/statuses";
import type { JobOffer, OfferFacets } from "@/types/offers";

/**
 * `/offers` endpoints.
 *
 * The paths here are the ones the Laravel API is expected to implement, so
 * this file doubles as the contract for the backend team. Nothing in it knows
 * about fixtures.
 */
export const offersService = {
  /** Staff listing — every status. */
  list: (params: ListParams = {}) =>
    apiGet<Paginated<JobOffer>>("/offers", params),

  /** Public listing — published offers only. */
  listPublic: (params: ListParams = {}) =>
    apiGet<Paginated<JobOffer>>("/offers/public", params),

  get: (id: string) => apiGet<Resource<JobOffer>>(`/offers/${id}`),

  similar: (id: string) =>
    apiGet<Resource<JobOffer[]>>(`/offers/${id}/similar`),

  /** Facet counts for the public filter sidebar. */
  facets: () => apiGet<OfferFacets>("/offers/facets"),

  create: (body: Partial<JobOffer>) =>
    apiPost<Resource<JobOffer>>("/offers", body),

  update: (id: string, body: Partial<JobOffer>) =>
    apiPatch<Resource<JobOffer>>(`/offers/${id}`, body),

  /** Validation and lifecycle transitions; `motif` is required on refusal. */
  changeStatus: (id: string, statut: OfferStatus, motif?: string) =>
    apiPatch<Resource<JobOffer>>(`/offers/${id}/status`, { statut, motif }),
};
