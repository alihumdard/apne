import { apiGet, apiPost } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { Role } from "@/config/roles";
import type { MatchingCriterion } from "@/config/workflows";
import type { PermissionFeature, StaffAccount } from "@/mocks/handlers/admin";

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

/** `/admin` endpoints (S20–S23). */
export const adminService = {
  users: (params: ListParams = {}) =>
    apiGet<Paginated<StaffAccount>>("/admin/users", params),

  usersSummary: () => apiGet<Resource<StaffSummary>>("/admin/users/summary"),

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
        etapes: {
          order: number;
          key: string;
          actor: string;
          slaDays: number | null;
          automatic: boolean;
        }[];
      }>
    >("/admin/visa-workflow"),
};
