"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { supervisionService } from "@/services/supervision";

export function useSupervisionSummary(params: ListParams = {}) {
  return useQuery({
    queryKey: ["supervision", "summary", params],
    queryFn: () => supervisionService.summary(params),
  });
}

export function useAgents(params: ListParams) {
  return useQuery({
    queryKey: ["supervision", "agents", params],
    queryFn: () => supervisionService.agents(params),
    placeholderData: keepPreviousData,
  });
}

export function useAgentReport(id: string) {
  return useQuery({
    queryKey: ["supervision", "report", id],
    queryFn: () => supervisionService.agentReport(id),
    enabled: Boolean(id),
  });
}

export function useAuditEntries(params: ListParams) {
  return useQuery({
    queryKey: ["audit", "list", params],
    queryFn: () => supervisionService.audit(params),
    placeholderData: keepPreviousData,
  });
}

export function useAuditSummary() {
  return useQuery({
    queryKey: ["audit", "summary"],
    queryFn: () => supervisionService.auditSummary(),
  });
}
