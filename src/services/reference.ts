import { apiGet } from "@/lib/api/client";
import type { Resource } from "@/lib/api/types";

/** One entry of a reference list, as `/reference/*` returns it. */
export type ReferenceOption = { code: string; nom: string };

export type QualificationOption = ReferenceOption & { rang: number };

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
};
