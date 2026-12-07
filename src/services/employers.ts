import { apiGet } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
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

/** An employer account as the staff register lists it. */
export type EmployerRow = EmployerRef & {
  rccm: string | null;
  nif: string | null;
  adresse: string | null;
  statut: "valide" | "en_attente" | "rejete" | "desactive";
  date_inscription: string;
  offres: number;
};

/** `/employers` endpoints. */
export const employersService = {
  list: (params?: ListParams) =>
    apiGet<Paginated<EmployerRow>>("/employers", params),

  me: () => apiGet<Resource<EmployerRef>>("/me/employer"),

  dashboard: (id: string) =>
    apiGet<Resource<EmployerDashboard>>(`/employers/${id}/dashboard`),

  users: (id: string) =>
    apiGet<Resource<EmployerUser[]>>(`/employers/${id}/users`),
};
