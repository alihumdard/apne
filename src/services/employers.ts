import { apiGet } from "@/lib/api/client";
import type { Resource } from "@/lib/api/types";
import type { Application } from "@/types/applications";
import type { EmployerRef, JobOffer } from "@/types/offers";
import type { VisaApplication } from "@/types/visas";

export type EmployerDashboard = {
  offres_actives: number;
  candidatures_recues: number;
  recrutements: number;
  dossiers_visa: number;
  offres: JobOffer[];
  meilleurs_candidats: Application[];
  visas: VisaApplication[];
};

export type EmployerUser = {
  id: string;
  nom: string;
  prenom: string;
  role: string;
  email: string;
  statut: string;
};

/** `/employers` endpoints. */
export const employersService = {
  me: () => apiGet<Resource<EmployerRef>>("/me/employer"),

  dashboard: (id: string) =>
    apiGet<Resource<EmployerDashboard>>(`/employers/${id}/dashboard`),

  users: (id: string) => apiGet<Resource<EmployerUser[]>>(`/employers/${id}/users`),
};
