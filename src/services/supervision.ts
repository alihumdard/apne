import { apiGet } from "@/lib/api/client";
import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import type { Agent, AgentDailyReport, AuditEntry } from "@/types/supervision";

export type SupervisionSummary = {
  total: number;
  en_ligne: number;
  inactifs: number;
  hors_ligne: number;
  actions_jour: number;
  activite_horaire: { heure: string; actions: number }[];
};

export type AuditSummary = {
  total: number;
  utilisateurs_actifs: number;
  actions_sensibles: number;
  tentatives_echouees: number;
};

/** `/supervision` and audit endpoints. */
export const supervisionService = {
  summary: (params: ListParams = {}) =>
    apiGet<Resource<SupervisionSummary>>("/supervision/summary", params),

  agents: (params: ListParams = {}) =>
    apiGet<Paginated<Agent>>("/supervision/agents", params),

  agentReport: (id: string) =>
    apiGet<Resource<AgentDailyReport>>(`/supervision/agents/${id}/report`),

  auditSummary: () => apiGet<Resource<AuditSummary>>("/admin/audit/summary"),

  audit: (params: ListParams = {}) =>
    apiGet<Paginated<AuditEntry>>("/admin/audit", params),
};
