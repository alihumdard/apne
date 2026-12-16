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
/**
 * What a publication form sends.
 *
 * The codes are plain strings: a form's controls produce strings, and the
 * server validates them against its reference tables. Narrowing them here
 * would only duplicate that check, and less reliably.
 */
export type CreateOfferBody = {
  intitule: string;
  secteur: string;
  region_code: string;
  type_contrat: string;
  niveau_etudes: string;
  experience?: string;
  lieu?: string;
  nombre_postes: number;
  /** Required: an offer job seekers will read needs something in it. */
  description: string;
  /** The skills asked for, comma-separated, as the employer writes them. */
  competences?: string;
  missions?: string[];
  profil_recherche?: string[];
  /** null means "to be negotiated". */
  salaire_min?: number | null;
  salaire_max?: number | null;
  date_limite?: string | null;
};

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

  create: (body: CreateOfferBody) =>
    apiPost<Resource<JobOffer>>("/offers", body),

  update: (id: string, body: Partial<JobOffer>) =>
    apiPatch<Resource<JobOffer>>(`/offers/${id}`, body),

  /** Validation and lifecycle transitions; `motif` is required on refusal. */
  changeStatus: (id: string, statut: OfferStatus, motif?: string) =>
    apiPatch<Resource<JobOffer>>(`/offers/${id}/status`, { statut, motif }),
};
