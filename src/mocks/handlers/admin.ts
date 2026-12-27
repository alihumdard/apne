import { ROLES, type Role } from "@/config/roles";
import type { ListParams, Paginated } from "@/lib/api/types";
import { MATCHING_WEIGHTS, VISA_STEPS } from "@/config/workflows";
import type { VisaWorkflowStep } from "@/services/admin";
import { agentFixtures } from "@/mocks/fixtures/supervision";
import { matchesSearch, paginate } from "@/mocks/paginate";
import {
  PERMISSION_FEATURES,
  type PermissionFeature,
  type StaffAccount,
} from "@/services/admin";
import { createRng, daysAfter, int } from "@/mocks/seed";
import { formatActivationCode } from "@/lib/ids";

/** Administration screens S20–S23. */

const rng = createRng(40_2026);

/** 40 staff accounts, as shown in S20 (28 active, 9 pending, 3 disabled). */
function buildAccounts(): StaffAccount[] {
  // The agent pool holds 18; cycle through it to reach the 40 the mockup
  // shows, rather than slicing and coming up short.
  return Array.from({ length: 40 }, (_, index) => agentFixtures[index % agentFixtures.length]).map(
    (agent, index): StaffAccount => {
      const statut =
        index < 28 ? "valide" : index < 37 ? "en_attente" : "desactive";

      const matricule = `AG-${String(index + 1).padStart(4, "0")}`;

      return {
        id: matricule,
        matricule,
        nom: agent.nom,
        prenom: agent.prenom,
        role: agent.role,
        region_code: agent.region_code,
        bureau: agent.bureau,
        email: `${agent.prenom.toLowerCase()}.${agent.nom.toLowerCase()}${index}@exemple.ne`,
        telephone: null,
        statut,
        code_expire_le:
          statut === "en_attente" ? daysAfter(int(rng, 1, 7)) : null,
      };
    },
  );
}

const accounts = buildAccounts();

export function listStaffAccounts(params: ListParams): Paginated<StaffAccount> {
  const filter = params.filter ?? {};

  const filtered = accounts.filter((account) => {
    if (
      !matchesSearch(
        [`${account.prenom} ${account.nom}`, account.email],
        params.search,
      )
    ) {
      return false;
    }
    if (filter.role && account.role !== filter.role) return false;
    if (filter.statut && account.statut !== filter.statut) return false;
    if (filter.region_code && account.region_code !== filter.region_code) {
      return false;
    }
    return true;
  });

  return paginate(filtered, params, "/admin/users");
}

export function getStaffSummary() {
  return {
    data: {
      total: accounts.length,
      actifs: accounts.filter((account) => account.statut === "valide").length,
      en_attente: accounts.filter(
        (account) => account.statut === "en_attente",
      ).length,
      desactives: accounts.filter((account) => account.statut === "desactive")
        .length,
      /** Sample code from the mockups; single use, valid 7 days. */
      dernier_code: "K7P2-QX9M",
    },
  };
}

/** Generate a fresh activation code for the "new agent" panel. */
export function generateActivationCode() {
  return {
    data: {
      code: formatActivationCode((max) => int(rng, 0, max - 1)),
      expire_le: daysAfter(7),
    },
  };
}

/** Mirrors the architecture doc's §5.3 matrix. */
const MATRIX: Record<PermissionFeature, readonly Role[]> = {
  gerer_comptes_agents: ["administrateur"],
  valider_comptes: ["administrateur", "directeur", "conseiller"],
  valider_offres: ["administrateur", "directeur", "conseiller"],
  rechercher_candidats: [
    "administrateur",
    "directeur",
    "conseiller",
    "employeur",
  ],
  emettre_carte: ["administrateur", "directeur", "conseiller", "demandeur"],
  traiter_visas: [
    "administrateur",
    "directeur",
    "agent_visas",
    "representant_ministeriel",
  ],
  superviser_agents: ["administrateur", "directeur"],
  voir_statistiques: [
    "administrateur",
    "directeur",
    "conseiller",
    "agent_visas",
  ],
  parametres_circuits: ["administrateur"],
};

export function getPermissionMatrix() {
  return {
    data: {
      roles: ROLES.map((role) => ({
        role,
        utilisateurs: accounts.filter((account) => account.role === role).length,
      })),
      features: PERMISSION_FEATURES.map((feature) => ({
        feature,
        roles: Object.fromEntries(
          ROLES.map((role) => [role, MATRIX[feature].includes(role)]),
        ) as Record<Role, boolean>,
      })),
    },
  };
}

export function getMatchingSettings() {
  return {
    data: {
      ponderations: MATCHING_WEIGHTS,
      total: Object.values(MATCHING_WEIGHTS).reduce((a, b) => a + b, 0),
    },
  };
}

/**
 * The circuit of §9.5, in the API's own snake_case shape.
 *
 * Seeded from config/workflows.ts and then held here, so the mock can be
 * edited the way the real endpoint can. It used to answer in camelCase —
 * order/key/actor — which the endpoint has never returned, so the demo
 * and the live API disagreed about the circuit's own field names.
 */
let visaSteps: VisaWorkflowStep[] = VISA_STEPS.map((step, index) => ({
  id: String(index + 1),
  ordre: step.order,
  code: step.key,
  libelle: step.key,
  acteur: step.automatic ? "plateforme" : step.actor,
  delai_jours: step.slaDays,
  automatique: step.automatic,
  obligatoire: true,
}));

let nextStepId = visaSteps.length + 1;

/** Keeps the order a dense 1..n run, as the API guarantees. */
function resequence() {
  visaSteps = visaSteps
    .slice()
    .sort((a, b) => a.ordre - b.ordre)
    .map((step, index) => ({ ...step, ordre: index + 1 }));
}

export function getVisaWorkflow() {
  return {
    data: {
      etapes: visaSteps.slice().sort((a, b) => a.ordre - b.ordre),
      delai_total_jours: visaSteps.reduce(
        (total, step) => total + (step.delai_jours ?? 0),
        0,
      ),
    },
  };
}

export function addVisaStep(body: Record<string, unknown>) {
  const target = Number(body.ordre ?? visaSteps.length + 1);

  // Naming a position shifts the steps at or after it down to make room.
  visaSteps = visaSteps.map((step) =>
    step.ordre >= target ? { ...step, ordre: step.ordre + 1 } : step,
  );

  const step = {
    id: String(nextStepId++),
    ordre: target,
    code: String(body.code ?? ""),
    libelle: String(body.libelle ?? ""),
    acteur: String(body.acteur ?? "agent_visas"),
    delai_jours: (body.delai_jours as number | null) ?? null,
    automatique: Boolean(body.automatique),
    obligatoire: body.obligatoire === undefined ? true : Boolean(body.obligatoire),
  };

  visaSteps.push(step);
  resequence();

  return { data: visaSteps.find((s) => s.id === step.id)! };
}

export function updateVisaStep(id: string, body: Record<string, unknown>) {
  const current = visaSteps.find((step) => step.id === id);
  if (!current) throw new Error("Etape introuvable.");

  if (body.ordre !== undefined && Number(body.ordre) !== current.ordre) {
    const from = current.ordre;
    const to = Math.min(Math.max(Number(body.ordre), 1), visaSteps.length);

    visaSteps = visaSteps.map((step) => {
      if (step.id === id) return { ...step, ordre: to };
      if (to < from && step.ordre >= to && step.ordre < from) {
        return { ...step, ordre: step.ordre + 1 };
      }
      if (to > from && step.ordre > from && step.ordre <= to) {
        return { ...step, ordre: step.ordre - 1 };
      }
      return step;
    });
  }

  visaSteps = visaSteps.map((step) =>
    step.id === id
      ? {
          ...step,
          libelle: body.libelle === undefined ? step.libelle : String(body.libelle),
          acteur: body.acteur === undefined ? step.acteur : String(body.acteur),
          delai_jours:
            body.delai_jours === undefined
              ? step.delai_jours
              : (body.delai_jours as number | null),
        }
      : step,
  );

  resequence();

  return { data: visaSteps.find((step) => step.id === id)! };
}

export function deleteVisaStep(id: string) {
  if (visaSteps.length <= 1) {
    throw new Error("Le circuit doit conserver au moins une etape.");
  }

  visaSteps = visaSteps.filter((step) => step.id !== id);
  resequence();

  return undefined;
}
