import type { DocumentStatus } from "@/config/statuses";
import type { RegionCode, Role } from "@/config/roles";
import type { AgentStatus } from "@/config/statuses";

/** Supervision and audit — architecture doc §10. */

export type Agent = {
  id: string;
  matricule: string;
  nom: string;
  prenom: string;
  role: Role;
  region_code: RegionCode;
  bureau: string;
  email: string;
  statut: AgentStatus;
  /** ISO timestamp of the last recorded action. */
  derniere_activite: string;
  heure_connexion: string | null;
  heure_deconnexion: string | null;
  actions_jour: number;
  validations_jour: number;
  dossiers_jour: number;
};

export type AgentActivity = {
  id: string;
  heure: string;
  type:
    | "connexion"
    | "deconnexion"
    | "validation_compte"
    | "validation_offre"
    | "traitement_visa"
    | "consultation";
  libelle: string;
  detail: string | null;
};

export type AgentDailyReport = {
  agent: Agent;
  date: string;
  comptes_valides: number;
  offres_validees: number;
  dossiers_traites: number;
  autres_actions: number;
  /** Average processing time, e.g. "1h20". */
  delai_moyen: string;
  activites: AgentActivity[];
  observations: string;
};

/** Audit log entry — architecture doc §12 (traceability). */
export type AuditEntry = {
  id: string;
  date: string;
  utilisateur: string;
  role: Role;
  action: string;
  module: string;
  entite: string;
  adresse_ip: string;
  resultat: "succes" | "echec";
  criticite: "faible" | "moyenne" | "elevee";
  /** Before/after values for a sensitive change. */
  changements: { champ: string; avant: string; apres: string }[] | null;
};

/** Pending item in the validation queue (S17). */
export type ValidationItem = {
  id: string;
  type: "demandeur" | "employeur" | "offre";
  libelle: string;
  reference: string;
  region_code: RegionCode;
  date_demande: string;
  /** Whole days waiting, used for the queue's "Attente" column. */
  attente_jours: number;
  /**
   * Whether the holder has confirmed their address — §6.1's first step,
   * which has to happen before a counsellor accepts the file. Job
   * seekers only; the API omits it for employers and offers.
   */
  email_confirme?: boolean;
  /** The papers filed with this request, for the counsellor to rule on. */
  documents: {
    id: string;
    type: string;
    fichier: string;
    statut: DocumentStatus;
    motif: string | null;
  }[];
};
