import type { DocumentStatus, VisaStatus } from "@/config/statuses";
import type { VisaStepKey } from "@/config/workflows";
import type { EmployerRef } from "@/types/offers";

/** Work-visa files — architecture doc §9.5. Version 1 has no study visas. */

export type VisaStepState = "termine" | "en_cours" | "a_venir" | "rejete";

export type VisaStep = {
  key: VisaStepKey;
  etat: VisaStepState;
  date: string | null;
  commentaire: string | null;
  /** Target days for this step, from the configurable circuit. */
  sla_jours: number | null;
};

export type VisaDocument = {
  id: string;
  type: string;
  fichier: string | null;
  statut: DocumentStatus;
  date_ajout: string | null;
};

export type VisaComment = {
  id: string;
  auteur: string;
  role: string;
  date: string;
  message: string;
};

export type VisaApplication = {
  /** Public reference, e.g. VT-2026-00042. */
  id: string;
  travailleur: {
    nom: string;
    prenom: string;
    nationalite: string;
    date_naissance: string;
    passeport: string;
  };
  employeur: EmployerRef;
  poste: string;
  type_contrat: string;
  duree_mois: number;
  statut: VisaStatus;
  /** Step currently in progress. */
  etape_courante: VisaStepKey;
  date_depot: string;
  /** Target date for the current step; past means overdue. */
  date_reponse_attendue: string | null;
  etapes: VisaStep[];
  documents: VisaDocument[];
  commentaires: VisaComment[];
};
