import type { Role } from "./roles";

/**
 * Work-visa approval circuit — architecture doc §9.5, screens S16 / S23 / U2.
 *
 * Version 1 is WORK VISAS ONLY; there is no study-visa workflow.
 * Steps, actors and target times are configurable by the administrator (S23),
 * so these are defaults rather than constants baked into components.
 */

export const VISA_STEPS = [
  {
    order: 1,
    key: "depot",
    labelKey: "visa.steps.depot",
    actor: "employeur" as const,
    slaDays: null,
    automatic: false,
  },
  {
    order: 2,
    key: "controle_pieces",
    labelKey: "visa.steps.controle_pieces",
    actor: "plateforme" as const,
    slaDays: null,
    automatic: true,
  },
  {
    order: 3,
    key: "instruction_anpe",
    labelKey: "visa.steps.instruction_anpe",
    actor: "agent_visas" as const,
    slaDays: 3,
    automatic: false,
  },
  {
    order: 4,
    key: "avis_travail",
    labelKey: "visa.steps.avis_travail",
    actor: "representant_ministeriel" as const,
    slaDays: 5,
    automatic: false,
  },
  {
    order: 5,
    key: "avis_interieur",
    labelKey: "visa.steps.avis_interieur",
    actor: "representant_ministeriel" as const,
    slaDays: 5,
    automatic: false,
  },
  {
    order: 6,
    key: "decision_finale",
    labelKey: "visa.steps.decision_finale",
    actor: "directeur" as const,
    slaDays: 2,
    automatic: false,
  },
  {
    order: 7,
    key: "delivrance",
    labelKey: "visa.steps.delivrance",
    actor: "plateforme" as const,
    slaDays: null,
    automatic: true,
  },
] as const;

export type VisaStepKey = (typeof VISA_STEPS)[number]["key"];

/** Total target processing time: 3 + 5 + 5 + 2 = 15 working days. */
export const VISA_TOTAL_SLA_DAYS = VISA_STEPS.reduce(
  (total, step) => total + (step.slaDays ?? 0),
  0,
);

/** The five mandatory supporting documents (S15). */
export const VISA_REQUIRED_DOCUMENTS = [
  "passeport",
  "diplome",
  "contrat_travail",
  "casier_judiciaire",
  "justificatif_entreprise",
] as const;
export type VisaRequiredDocument = (typeof VISA_REQUIRED_DOCUMENTS)[number];

/**
 * Which actions each role may take on a visa file (U2). The server remains the
 * final authority; this only drives what the UI offers.
 */
export const VISA_ACTIONS_BY_ROLE: Partial<Record<Role, readonly string[]>> = {
  agent_visas: ["transmettre", "demander_complements", "rejeter"],
  representant_ministeriel: ["avis_favorable", "avis_defavorable"],
  directeur: ["approuver", "rejeter"],
  administrateur: ["transmettre", "approuver", "rejeter"],
};

/**
 * Default matching weights — architecture doc §9.3, screen S22.
 * Administrator-configurable; the total must always equal 100.
 */
export const MATCHING_WEIGHTS = {
  competences: 40,
  experience: 20,
  localisation: 15,
  diplome: 15,
  disponibilite: 10,
} as const;

export type MatchingCriterion = keyof typeof MATCHING_WEIGHTS;

export const MATCHING_TOTAL = Object.values(MATCHING_WEIGHTS).reduce(
  (a, b) => a + b,
  0,
);

/** Score thresholds for the compatibility bar (U1). */
export const SCORE_THRESHOLDS = { good: 75, medium: 50 } as const;

export function scoreTone(score: number) {
  if (score >= SCORE_THRESHOLDS.good) return "success" as const;
  if (score >= SCORE_THRESHOLDS.medium) return "pending" as const;
  return "danger" as const;
}

/** Activation codes: single use, 7 days — architecture doc §6.2. */
export const ACTIVATION_CODE_VALIDITY_DAYS = 7;
