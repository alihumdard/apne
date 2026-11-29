import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import {
  agentFixtures,
  auditFixtures,
  dailyReportFixture,
  hourlyActivityFixture,
} from "@/mocks/fixtures/supervision";
import { applySort, matchesSearch, paginate } from "@/mocks/paginate";
import type { Agent, AgentDailyReport, AuditEntry } from "@/types/supervision";

function filterAgents(params: ListParams): Agent[] {
  const filter = params.filter ?? {};

  return agentFixtures.filter((agent) => {
    if (
      !matchesSearch(
        [`${agent.prenom} ${agent.nom}`, agent.email, agent.matricule],
        params.search,
      )
    ) {
      return false;
    }
    if (filter.statut && agent.statut !== filter.statut) return false;
    if (filter.role && agent.role !== filter.role) return false;
    if (filter.region_code && agent.region_code !== filter.region_code) {
      return false;
    }
    return true;
  });
}

const SORT_ACCESSORS = {
  nom: (agent: Agent) => agent.nom,
  actions_jour: (agent: Agent) => agent.actions_jour,
  derniere_activite: (agent: Agent) => agent.derniere_activite,
} satisfies Record<string, (agent: Agent) => string | number | null>;

export function listAgents(params: ListParams): Paginated<Agent> {
  const sorted = applySort(
    filterAgents(params),
    params.sort ?? "-actions_jour",
    SORT_ACCESSORS,
  );
  return paginate(sorted, params, "/supervision/agents");
}

/** Headline counts for S18, derived from the agent list, never hand-typed. */
export function getSupervisionSummary(params: ListParams) {
  const agents = filterAgents(params);
  return {
    data: {
      total: agents.length,
      en_ligne: agents.filter((agent) => agent.statut === "en_ligne").length,
      inactifs: agents.filter((agent) => agent.statut === "inactif").length,
      hors_ligne: agents.filter((agent) => agent.statut === "hors_ligne")
        .length,
      actions_jour: agents.reduce(
        (total, agent) => total + agent.actions_jour,
        0,
      ),
      activite_horaire: hourlyActivityFixture,
    },
  };
}

export function getAgentReport(
  agentId: string,
): Resource<AgentDailyReport> | null {
  const agent = agentFixtures.find((candidate) => candidate.id === agentId);
  if (!agent) return null;

  // Only the documented sample has a full activity log; others reuse its
  // shape with their own figures so the screen is never empty.
  if (agent.id === dailyReportFixture.agent.id) {
    return { data: dailyReportFixture };
  }

  return {
    data: {
      ...dailyReportFixture,
      agent,
      comptes_valides: agent.validations_jour,
      offres_validees: Math.max(0, Math.round(agent.validations_jour / 3)),
      dossiers_traites: agent.dossiers_jour,
      autres_actions: agent.actions_jour,
    },
  };
}

function filterAudit(params: ListParams): AuditEntry[] {
  const filter = params.filter ?? {};

  return auditFixtures.filter((entry) => {
    if (
      !matchesSearch(
        [entry.utilisateur, entry.action, entry.entite],
        params.search,
      )
    ) {
      return false;
    }
    if (filter.module && entry.module !== filter.module) return false;
    if (filter.resultat && entry.resultat !== filter.resultat) return false;
    if (filter.criticite && entry.criticite !== filter.criticite) return false;
    return true;
  });
}

export function listAuditEntries(params: ListParams): Paginated<AuditEntry> {
  const sorted = applySort(filterAudit(params), params.sort ?? "-date", {
    date: (entry: AuditEntry) => entry.date,
    utilisateur: (entry: AuditEntry) => entry.utilisateur,
  });
  return paginate(sorted, params, "/admin/audit");
}

/** Headline counts for the audit screen (S24). */
export function getAuditSummary() {
  return {
    data: {
      total: auditFixtures.length,
      utilisateurs_actifs: new Set(
        auditFixtures.map((entry) => entry.utilisateur),
      ).size,
      actions_sensibles: auditFixtures.filter(
        (entry) => entry.criticite === "elevee",
      ).length,
      tentatives_echouees: auditFixtures.filter(
        (entry) => entry.resultat === "echec",
      ).length,
    },
  };
}
