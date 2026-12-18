import type { RegionCode } from "@/config/roles";
import type { AccountStatus, DocumentStatus } from "@/config/statuses";
import type {
  EducationLevel,
  ExperienceLevel,
  Sector,
} from "@/types/offers";

/** Job seeker profile and CV — architecture doc §7.1 (Employment module). */

export const SKILL_LEVELS = [
  "debutant",
  "intermediaire",
  "avance",
  "expert",
] as const;
export type SkillLevel = (typeof SKILL_LEVELS)[number];

export const LANGUAGE_LEVELS = [
  "notions",
  "intermediaire",
  "courant",
  "bilingue",
] as const;
export type LanguageLevel = (typeof LANGUAGE_LEVELS)[number];

export type CvExperience = {
  id: string;
  poste: string;
  entreprise: string;
  date_debut: string;
  date_fin: string | null;
  description: string;
};

export type CvEducation = {
  id: string;
  diplome: string;
  etablissement: string;
  annee_debut: number;
  annee_fin: number;
};

export type CvSkill = { id: string; nom: string; niveau: SkillLevel };
export type CvLanguage = { id: string; nom: string; niveau: LanguageLevel };

export type SeekerDocument = {
  id: string;
  type: string;
  fichier: string;
  date_ajout: string;
  statut: DocumentStatus;
  /** Why a counsellor refused it, so the seeker knows what to put right. */
  motif: string | null;
  taille_ko: number;
};

export type JobSeeker = {
  /** Public identifier, e.g. ANPE-NE-2026-000123. */
  id: string;
  nom: string;
  prenom: string;
  nin: string;
  date_naissance: string;
  sexe: "masculin" | "feminin";
  email: string;
  telephone: string;
  region_code: RegionCode;
  metier: string;
  secteur: Sector;
  niveau_etudes: EducationLevel;
  experience: ExperienceLevel;
  statut: AccountStatus;
  /** 0–100; drives the completeness bar on S07 and S08. */
  completude: number;
  profil_resume: string;
  disponibilite: string;
  date_inscription: string;
  experiences: CvExperience[];
  formations: CvEducation[];
  competences: CvSkill[];
  langues: CvLanguage[];
  documents: SeekerDocument[];
};

/** The documents ANPE requires before a profile can be validated (S09). */
/**
 * What a file needs before a counsellor can validate it.
 *
 * The identity photo is not among them: it is useful — it appears on
 * the CV when it is filed — but a seeker without one is not an
 * incomplete file, and the specification does not ask for it.
 */
export const REQUIRED_DOCUMENTS = [
  "piece_identite",
  "diplome",
] as const;

/** Everything a seeker may file, required or not. */
export const SEEKER_DOCUMENTS = [
  ...REQUIRED_DOCUMENTS,
  "photo_identite",
  "cv",
  "autre",
] as const;
export type RequiredDocument = (typeof REQUIRED_DOCUMENTS)[number];
