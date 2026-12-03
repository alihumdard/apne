import { apiGet, apiPatch, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { VisaApplication } from "@/types/visas";

/** `/visas` endpoints — work visas only in Version 1. */
/** What the lodging form sends; the server supplies the rest. */
export type CreateVisaBody = {
  travailleur: {
    nom: string;
    prenom: string;
    nationalite: string;
    date_naissance: string;
    passeport: string;
  };
  poste: string;
  type_contrat: string;
  duree_mois: number;
};

export const visasService = {
  list: (params: ListParams = {}) =>
    apiGet<Paginated<VisaApplication>>("/visas", params),

  get: (id: string) => apiGet<Resource<VisaApplication>>(`/visas/${id}`),

  create: (body: CreateVisaBody) =>
    apiPost<Resource<VisaApplication>>("/visas", body),

  /** Workflow action on the current step; every decision carries a reason. */
  act: (
    id: string,
    action: "valider" | "rejeter" | "demander_complement",
    commentaire?: string,
  ) =>
    apiPatch<Resource<VisaApplication>>(`/visas/${id}/actions`, {
      action,
      commentaire,
    }),
};
