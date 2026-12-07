import { apiDelete, apiDownload, apiGet, apiPatch, apiUpload } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { Application } from "@/types/applications";
import type { JobSeeker, SeekerDocument } from "@/types/jobSeekers";
import type { MatchedOffer } from "@/types/offers";

export type JobSeekerDashboard = {
  candidatures_envoyees: number;
  en_cours: number;
  entretiens: number;
  offres_recommandees: number;
  dernieres_candidatures: Application[];
};

/** `/job-seekers` and `/me` endpoints. */
/** The profile fields a seeker may correct themselves (S08). */
export type SeekerProfileUpdate = Partial<{
  date_naissance: string | null;
  sexe: string | null;
  metier: string | null;
  experience: string | null;
  profil_resume: string | null;
  disponibilite: string | null;
  region_code: string | null;
  secteur: string | null;
  niveau_etudes: string | null;
}>;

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

  update: (id: string, body: SeekerProfileUpdate) =>
    apiPatch<Resource<JobSeeker>>(`/job-seekers/${id}`, body),

  documents: (id: string) =>
    apiGet<Resource<SeekerDocument[]>>(`/job-seekers/${id}/documents`),

  uploadDocument: (id: string, type: string, file: File) => {
    const form = new FormData();
    form.append("type", type);
    form.append("fichier", file);

    return apiUpload<Resource<SeekerDocument>>(
      `/job-seekers/${id}/documents`,
      form,
    );
  },

  deleteDocument: (id: string, documentId: string) =>
    apiDelete<void>(`/job-seekers/${id}/documents/${documentId}`),

  downloadDocument: (id: string, documentId: string, filename: string) =>
    apiDownload(`/job-seekers/${id}/documents/${documentId}/fichier`, filename),
};
