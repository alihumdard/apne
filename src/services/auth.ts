import { apiGet, apiPost } from "@/lib/api/client";
import type { Resource } from "@/lib/api/types";
import type { Role } from "@/config/roles";
import type { RegionCode } from "@/config/roles";

/** The account as the API describes it on sign-in. */
export type AuthUser = {
  userId: string;
  prenom: string;
  nom: string;
  email: string;
  role: Role;
  statut: string;
  /** null = national scope. */
  regionCode: RegionCode | null;
  bureau: string | null;
  publicId: string | null;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

export type LoginBody = {
  email: string;
  password: string;
};

export type RegisterBody = {
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  password: string;
  region_code: string;
  role: "demandeur" | "employeur";
  /**
   * The company, for an employer. Registering as one registers a
   * business: without these the account has no company, and the
   * employer workspace has nothing to scope itself to. A job seeker
   * sends none of them.
   */
  raison_sociale?: string;
  rccm?: string;
  nif?: string;
  secteur?: string;
};

export type ActivateBody = {
  email: string;
  code: string;
  password: string;
};

/** `/auth` endpoints. */
export const authService = {
  login: (body: LoginBody) =>
    apiPost<Resource<AuthSession>>("/auth/login", body),

  logout: () => apiPost<Resource<{ message: string }>>("/auth/logout", {}),

  me: () => apiGet<Resource<AuthUser>>("/auth/me"),

  /** Creates an account awaiting validation; a counsellor decides. */
  register: (body: RegisterBody) =>
    apiPost<Resource<AuthUser>>("/auth/register", body),

  /** §6.1 — confirms a self-registered address from the emailed link. */
  verifyEmail: (body: { email: string; token: string }) =>
    apiPost<Resource<{ confirme: boolean }>>("/auth/verify-email", body),

  /** Sends the confirmation link again, for a message lost or expired. */
  resendVerification: (body: { email: string }) =>
    apiPost<Resource<{ envoye: boolean }>>("/auth/resend-verification", body),

  /** Spends a single-use code and sets the account's password. */
  activate: (body: ActivateBody) =>
    apiPost<Resource<AuthSession>>("/auth/activate", body),
};
