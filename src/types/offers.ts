import type { RegionCode } from "@/config/roles";
import type { OfferStatus } from "@/config/statuses";

/**
 * Domain types for the Employment module.
 *
 * Field names are snake_case and dates are ISO strings, matching what the
 * Laravel API will return, so no translation layer is needed on swap.
 */

export const CONTRACT_TYPES = [
  "cdi",
  "cdd",
  "stage",
  "interim",
  "consultance",
] as const;
export type ContractType = (typeof CONTRACT_TYPES)[number];

export const EDUCATION_LEVELS = [
  "sans_diplome",
  "cap_bep",
  "bac",
  "bts_dut",
  "licence",
  "master",
  "doctorat",
] as const;
export type EducationLevel = (typeof EDUCATION_LEVELS)[number];

export const EXPERIENCE_LEVELS = [
  "debutant",
  "1_3_ans",
  "3_5_ans",
  "plus_5_ans",
] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const SECTORS = [
  "mines_energie",
  "btp",
  "telecoms",
  "agriculture",
  "transport_logistique",
  "sante",
  "education",
  "administration",
  "numerique",
  "industrie",
  "commerce",
  "securite",
] as const;
export type Sector = (typeof SECTORS)[number];

/** Minimal employer shape embedded in an offer. */
export type EmployerRef = {
  id: string;
  raison_sociale: string;
  secteur: Sector;
  region_code: RegionCode;
  site_web: string | null;
  telephone: string | null;
};

export type JobOffer = {
  /** Public reference, e.g. OE-2026-00315. */
  id: string;
  intitule: string;
  employeur: EmployerRef;
  secteur: Sector;
  region_code: RegionCode;
  lieu: string;
  type_contrat: ContractType;
  nombre_postes: number;
  /** null when the employer publishes "À négocier". */
  salaire_min: number | null;
  salaire_max: number | null;
  niveau_etudes: EducationLevel;
  experience: ExperienceLevel;
  competences_requises: string[];
  description: string;
  missions: string[];
  profil_recherche: string[];
  statut: OfferStatus;
  date_publication: string | null;
  date_limite: string | null;
  nb_candidatures: number;
  created_at: string;
  updated_at: string;
};

/** An offer carrying this job seeker's compatibility score (U1, S07). */
export type MatchedOffer = JobOffer & {
  score: number;
  score_detail: {
    competences: number;
    experience: number;
    localisation: number;
    diplome: number;
    disponibilite: number;
  };
  /** True when this seeker has already applied, so the list can say so. */
  deja_postule?: boolean;
};

/** Facet counts shown beside each filter option on S01. */
/**
 * How many published offers sit behind each filter value, keyed by the
 * reference code.
 *
 * The names are the API's own. An earlier version of this type named
 * four different keys — secteur, region_code, experience — none of
 * which the endpoint sends, so anything reading it would have found
 * undefined at every one.
 */
export type OfferFacets = {
  secteurs: Record<string, number>;
  regions: Record<string, number>;
  types_contrat: Record<string, number>;
  niveaux_etudes: Record<string, number>;
  total: number;
};
