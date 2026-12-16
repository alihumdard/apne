import {
  apiDelete,
  apiDownload,
  apiGet,
  apiPatch,
  apiPost,
  apiUpload,
} from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { Application } from "@/types/applications";
import type {
  CvEducation,
  CvExperience,
  CvLanguage,
  CvSkill,
  JobSeeker,
  SeekerDocument,
} from "@/types/jobSeekers";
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

/** The four CV sections, named as the API path segments them. */
export const CV_SECTIONS = [
  "experiences",
  "formations",
  "competences",
  "langues",
] as const;
export type CvSection = (typeof CV_SECTIONS)[number];

/** What each section holds, so a call site cannot mix one up with another. */
export type CvEntry = {
  experiences: CvExperience;
  formations: CvEducation;
  competences: CvSkill;
  langues: CvLanguage;
};

/** A new entry: the agency assigns the id, so the draft carries none. */
export type CvDraft<S extends CvSection> = Omit<CvEntry[S], "id">;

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

  /**
   * A counsellor accepts or refuses a filed document.
   *
   * A refusal carries its reason: the seeker is told it, and has to
   * know what to put right.
   */
  decideDocument: (
    id: string,
    documentId: string,
    statut: "verifie" | "rejete",
    motif?: string,
  ) =>
    apiPatch<Resource<SeekerDocument>>(
      `/job-seekers/${id}/documents/${documentId}`,
      { statut, motif: motif ?? null },
    ),

  downloadDocument: (id: string, documentId: string, filename: string) =>
    apiDownload(`/job-seekers/${id}/documents/${documentId}/fichier`, filename),

  cv: <S extends CvSection>(id: string, section: S) =>
    apiGet<Resource<CvEntry[S][]>>(`/job-seekers/${id}/cv/${section}`),

  addCvEntry: <S extends CvSection>(id: string, section: S, body: CvDraft<S>) =>
    apiPost<Resource<CvEntry[S]>>(`/job-seekers/${id}/cv/${section}`, body),

  updateCvEntry: <S extends CvSection>(
    id: string,
    section: S,
    entryId: string,
    body: Partial<CvDraft<S>>,
  ) =>
    apiPatch<Resource<CvEntry[S]>>(
      `/job-seekers/${id}/cv/${section}/${entryId}`,
      body,
    ),

  /** §8.2 — the CV as a PDF, rendered by the API on each request. */
  downloadCv: (id: string) =>
    apiDownload(`/job-seekers/${id}/cv/pdf`, `CV-${id}.pdf`),

  deleteCvEntry: (id: string, section: CvSection, entryId: string) =>
    apiDelete<void>(`/job-seekers/${id}/cv/${section}/${entryId}`),
};
