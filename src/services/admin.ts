import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { Role } from "@/config/roles";
import type { MatchingCriterion } from "@/config/workflows";
/**
 * One step of the configurable visa circuit (§9.5).
 *
 * `acteur` is a plain string, not a Role: a step may belong to the
 * platform itself ("plateforme"), which is no one's role.
 */
export type VisaWorkflowStep = {
  id: string;
  ordre: number;
  code: string;
  libelle: string;
  acteur: string;
  delai_jours: number | null;
  automatique: boolean;
  obligatoire: boolean;
};

/** The fields an administrator may set on a step. */
export type VisaStepDraft = {
  code: string;
  libelle: string;
  acteur: string;
  delai_jours: number | null;
  automatique?: boolean;
  obligatoire?: boolean;
  ordre?: number;
};

/** A staff account, as `/admin/users` returns it. */
export type StaffAccount = {
  id: string;
  /** The account's own reference, which the activation code is minted for. */
  matricule: string;
  nom: string;
  prenom: string;
  role: Role;
  region_code: string;
  bureau: string;
  email: string;
  telephone: string | null;
  /**
   * The same four an account can carry anywhere else. The screens used
   * to read "actif" and "en_attente_activation", which the API never
   * sends, so a pending agent fell through every branch.
   */
  statut: "valide" | "en_attente" | "rejete" | "desactive";
  code_expire_le: string | null;
};

/**
 * The features of §5.3's matrix, in the document's order.
 *
 * "Parametres et circuits" is the table's last row; it was missing here
 * and in the API, which left the settings screens with nothing to guard
 * them.
 */
export const PERMISSION_FEATURES = [
  "gerer_comptes_agents",
  "valider_comptes",
  "valider_offres",
  "rechercher_candidats",
  "emettre_carte",
  "traiter_visas",
  "superviser_agents",
  "voir_statistiques",
  "parametres_circuits",
] as const;
export type PermissionFeature = (typeof PERMISSION_FEATURES)[number];

export type StaffSummary = {
  total: number;
  actifs: number;
  en_attente: number;
  desactives: number;
  dernier_code: string;
};

export type PermissionMatrix = {
  roles: { role: Role; utilisateurs: number }[];
  features: {
    feature: PermissionFeature;
    roles: Record<Role, boolean>;
  }[];
};

/** The reference lists an administrator keeps (M2). */
export const REFERENCE_LISTS = [
  "sectors",
  "skills",
  "qualification-levels",
  "contract-types",
] as const;
export type ReferenceList = (typeof REFERENCE_LISTS)[number];

export type ReferenceEntry = {
  id: string;
  nom: string;
  /** Absent on a skill, which is identified by its name. */
  code?: string;
  /** Only on a qualification level, which is ordered. */
  rang?: number;
  /** Only on a skill. */
  sector_id?: number | null;
  /** How many records point at this entry; 0 means it can be removed. */
  utilisations: number;
};

export type ReferenceDraft = Partial<Omit<ReferenceEntry, "id" | "utilisations">>;

/** `/admin` endpoints (S20–S23). */
/** What /admin/users accepts when an administrator adds an agent. */
export type NewStaffAccount = {
  nom: string;
  prenom: string;
  email: string;
  telephone?: string | null;
  role: string;
  region_code?: string | null;
  /** The bureau of §6.2, by id — one of `/reference/offices`. */
  bureau?: number | null;
};

export const adminService = {
  users: (params: ListParams = {}) =>
    apiGet<Paginated<StaffAccount>>("/admin/users", params),

  usersSummary: () => apiGet<Resource<StaffSummary>>("/admin/users/summary"),

  /**
   * Creates a staff account.
   *
   * It is created pending: the holder has no password until they redeem
   * an activation code, so the account cannot sign in before then.
   */
  createUser: (body: NewStaffAccount) =>
    apiPost<Resource<StaffAccount>>("/admin/users", body),

  /**
   * Issues a single-use activation code for one account.
   *
   * A POST, not a read: it mints a credential. Only the hash is kept, so
   * the code is returned once, here, for the administrator to pass on.
   */
  activationCode: (matricule: string) =>
    apiPost<Resource<{ code: string; expire_le: string }>>(
      `/admin/users/${matricule}/activation-code`,
      {},
    ),

  roles: () => apiGet<Resource<PermissionMatrix>>("/admin/roles"),

  matching: () =>
    apiGet<
      Resource<{
        ponderations: Record<MatchingCriterion, number>;
        total: number;
      }>
    >("/admin/matching"),

  visaWorkflow: () =>
    apiGet<
      Resource<{
        // The API's own names, snake_case and French, as every other
        // endpoint uses. The earlier shape claimed order/key/actor, which
        // the endpoint has never returned.
        etapes: VisaWorkflowStep[];
        delai_total_jours: number;
      }>
    >("/admin/visa-workflow"),

  // §9.5: the steps, their actors and their targets are the
  // administrator's to change.
  addVisaStep: (body: VisaStepDraft) =>
    apiPost<Resource<VisaWorkflowStep>>("/admin/visa-workflow/steps", body),

  updateVisaStep: (id: string, body: Partial<VisaStepDraft>) =>
    apiPatch<Resource<VisaWorkflowStep>>(
      `/admin/visa-workflow/steps/${id}`,
      body,
    ),

  deleteVisaStep: (id: string) =>
    apiDelete<void>(`/admin/visa-workflow/steps/${id}`),

  reference: (list: ReferenceList) =>
    apiGet<Resource<ReferenceEntry[]>>(`/admin/reference/${list}`),

  addReference: (list: ReferenceList, body: ReferenceDraft) =>
    apiPost<Resource<ReferenceEntry>>(`/admin/reference/${list}`, body),

  updateReference: (list: ReferenceList, id: string, body: ReferenceDraft) =>
    apiPatch<Resource<ReferenceEntry>>(`/admin/reference/${list}/${id}`, body),

  deleteReference: (list: ReferenceList, id: string) =>
    apiDelete<void>(`/admin/reference/${list}/${id}`),
};
