import { ROLES, type Role } from "@/config/roles";
import type { ListParams, Paginated } from "@/lib/api/types";
import { MATCHING_WEIGHTS, VISA_STEPS } from "@/config/workflows";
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

export function getVisaWorkflow() {
  return {
    data: {
      etapes: VISA_STEPS.map((step) => ({
        order: step.order,
        key: step.key,
        actor: step.actor,
        slaDays: step.slaDays,
        automatic: step.automatic,
      })),
    },
  };
}
