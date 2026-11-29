import type { ApplicationStatus } from "@/config/statuses";
import type { MatchingCriterion } from "@/config/workflows";
import type { JobOffer } from "@/types/offers";

/** Application lifecycle — architecture doc §9.2. */

export type ApplicationEvent = {
  id: string;
  statut: ApplicationStatus;
  date: string;
  auteur: string;
  commentaire: string | null;
};

/** Points earned per criterion, out of that criterion's weight (U1). */
export type ScoreBreakdown = Record<
  MatchingCriterion,
  { obtenu: number; total: number }
>;

export type Application = {
  id: string;
  offre: Pick<
    JobOffer,
    "id" | "intitule" | "employeur" | "lieu" | "type_contrat" | "salaire_min" | "salaire_max"
  >;
  demandeur: {
    id: string;
    nom: string;
    prenom: string;
    metier: string;
    region_code: string;
  };
  statut: ApplicationStatus;
  /** Compatibility score, 0–100. */
  score: number;
  score_detail: ScoreBreakdown;
  date_candidature: string;
  date_mise_a_jour: string;
  /** Set once an interview is scheduled. */
  entretien: {
    date: string;
    lieu: string;
    type: "presentiel" | "visioconference";
  } | null;
  historique: ApplicationEvent[];
};
