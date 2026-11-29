"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { adminService } from "@/services/admin";

export function useStaffAccounts(params: ListParams) {
  return useQuery({
    queryKey: ["admin", "users", params],
    queryFn: () => adminService.users(params),
    placeholderData: keepPreviousData,
  });
}

export function useStaffSummary() {
  return useQuery({
    queryKey: ["admin", "users", "summary"],
    queryFn: () => adminService.usersSummary(),
  });
}

export function usePermissionMatrix() {
  return useQuery({
    queryKey: ["admin", "roles"],
    queryFn: () => adminService.roles(),
  });
}

export function useMatchingSettings() {
  return useQuery({
    queryKey: ["admin", "matching"],
    queryFn: () => adminService.matching(),
  });
}

export function useVisaWorkflow() {
  return useQuery({
    queryKey: ["admin", "visa-workflow"],
    queryFn: () => adminService.visaWorkflow(),
  });
}
