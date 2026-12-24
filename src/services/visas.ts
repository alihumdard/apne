import {
  apiDownload,
  apiGet,
  apiPatch,
  apiPost,
  apiUpload,
} from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { VisaPiece, VisaPiecesPayload } from "@/types/visas";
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

  /**
   * The pieces filed against a file — the §9.5 step 2 control.
   *
   * The list is driven by the agency's own reference table, so it answers
   * every required piece, filed or not, rather than only what is there.
   */
  pieces: (id: string) => apiGet<VisaPiecesPayload>(`/visas/${id}/documents`),

  uploadPiece: (id: string, type: string, file: File) => {
    const form = new FormData();
    form.append("type", type);
    form.append("fichier", file);

    return apiUpload<Resource<VisaPiece>>(`/visas/${id}/documents`, form);
  },

  /** A piece is accepted or refused by ANPE staff; a refusal says why. */
  decidePiece: (
    id: string,
    pieceId: string,
    statut: "valide" | "rejete",
    motif?: string,
  ) =>
    apiPatch<Resource<VisaPiece>>(`/visas/${id}/documents/${pieceId}`, {
      statut,
      motif,
    }),

  downloadPiece: (id: string, pieceId: string, filename: string) =>
    apiDownload(`/visas/${id}/documents/${pieceId}/download`, filename),
};
