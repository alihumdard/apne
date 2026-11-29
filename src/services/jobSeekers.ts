import { apiGet } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { Application } from "@/types/applications";
import type { JobSeeker } from "@/types/jobSeekers";
import type { MatchedOffer } from "@/types/offers";

export type JobSeekerDashboard = {
  candidatures_envoyees: number;
  en_cours: number;
  entretiens: number;
  offres_recommandees: number;
  dernieres_candidatures: Application[];
};

/** `/job-seekers` and `/me` endpoints. */
export const jobSeekersService = {
  me: () => apiGet<Resource<JobSeeker>>("/me/job-seeker"),

  list: (params: ListParams = {}) =>
    apiGet<Paginated<JobSeeker>>("/job-seekers", params),

  get: (id: string) => apiGet<Resource<JobSeeker>>(`/job-seekers/${id}`),

  dashboard: (id: string) =>
    apiGet<Resource<JobSeekerDashboard>>(`/job-seekers/${id}/dashboard`),

  recommendedOffers: (id: string, params: ListParams = {}) =>
    apiGet<Paginated<MatchedOffer>>(
      `/job-seekers/${id}/recommended-offers`,
      params,
    ),
};
