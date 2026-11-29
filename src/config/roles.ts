/**
 * The 7 Version 1 roles and the 8 Niger regions that scope their data.
 *
 * Architecture doc §5.2: a regional director, counsellor or visa officer sees
 * only their own region; the national director and the administrator see all.
 */

export const ROLES = [
  "administrateur",
  "directeur",
  "conseiller",
  "agent_visas",
  "representant_ministeriel",
  "demandeur",
  "employeur",
] as const;

export type Role = (typeof ROLES)[number];

/** Roles that use the `(staff)` workspace at /espace. */
export const STAFF_ROLES = [
  "administrateur",
  "directeur",
  "conseiller",
  "agent_visas",
  "representant_ministeriel",
] as const satisfies readonly Role[];

export const ROLE_LABEL_KEYS: Record<Role, string> = {
  administrateur: "roles.administrateur",
  directeur: "roles.directeur",
  conseiller: "roles.conseiller",
  agent_visas: "roles.agent_visas",
  representant_ministeriel: "roles.representant_ministeriel",
  demandeur: "roles.demandeur",
  employeur: "roles.employeur",
};

/** Where each role lands after login. */
export const ROLE_HOME: Record<Role, string> = {
  administrateur: "/espace",
  directeur: "/espace",
  conseiller: "/espace",
  agent_visas: "/espace",
  representant_ministeriel: "/espace",
  demandeur: "/demandeur",
  employeur: "/employeur",
};

export const REGIONS = [
  { code: "agadez", name: "Agadez" },
  { code: "diffa", name: "Diffa" },
  { code: "dosso", name: "Dosso" },
  { code: "maradi", name: "Maradi" },
  { code: "niamey", name: "Niamey" },
  { code: "tahoua", name: "Tahoua" },
  { code: "tillaberi", name: "Tillabéri" },
  { code: "zinder", name: "Zinder" },
] as const;

export type RegionCode = (typeof REGIONS)[number]["code"];

/** Roles whose view is national regardless of the region they are attached to. */
export const NATIONAL_SCOPE_ROLES = [
  "administrateur",
  "representant_ministeriel",
] as const satisfies readonly Role[];

export function hasNationalScope(role: Role, regionCode: RegionCode | null) {
  return (
    (NATIONAL_SCOPE_ROLES as readonly Role[]).includes(role) ||
    regionCode === null
  );
}
