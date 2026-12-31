import { apiGet } from "@/lib/api/client";
import type { Resource } from "@/lib/api/types";

/** One entry of a reference list, as `/reference/*` returns it. */
export type ReferenceOption = { code: string; nom: string };

export type QualificationOption = ReferenceOption & { rang: number };

/**
 * One bureau of §6.2, as the agency's organigramme draws it: the general
 * directorate, a central directorate, one of its services, a regional
 * directorate, or an agency under one.
 */
export type OfficeOption = {
  id: number;
  nom: string;
  sigle: string | null;
  type:
    | "direction_generale"
    | "direction_centrale"
    | "service"
    | "direction_regionale"
    | "agence";
  parent_id: number | null;
  region_code: string | null;
  parent_sigle: string | null;
};

/**
 * `/reference` endpoints.
 *
 * These lists are the administrator's to extend, so the screens read them
 * from here rather than from a list compiled into the build: a sector
 * added in administration would otherwise never reach a filter.
 */
export const referenceService = {
  regions: () => apiGet<Resource<ReferenceOption[]>>("/reference/regions"),

  sectors: () => apiGet<Resource<ReferenceOption[]>>("/reference/sectors"),

  contractTypes: () =>
    apiGet<Resource<ReferenceOption[]>>("/reference/contract-types"),

  qualificationLevels: () =>
    apiGet<Resource<QualificationOption[]>>("/reference/qualification-levels"),

  /** The bureaux a staff account can be attached to (§6.2). */
  offices: () => apiGet<Resource<OfficeOption[]>>("/reference/offices"),
};
