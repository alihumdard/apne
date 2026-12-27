"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import {
  adminService,
  type ReferenceDraft,
  type NewStaffAccount,
  type ReferenceList,
  type VisaStepDraft,
} from "@/services/admin";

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

/**
 * S22 — the administrator adds an agent, then issues its code.
 *
 * Both lists move: the new account appears in the table and the summary
 * counts it among those awaiting activation.
 */
export function useCreateStaffAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: NewStaffAccount) => adminService.createUser(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
}

/** Mints a single-use code; the plain code comes back only here. */
export function useActivationCode() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (matricule: string) => adminService.activationCode(matricule),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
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

/**
 * S23 — the visa circuit, with the writes §9.5 asks for.
 *
 * A change clears the visa queries too: the circuit decides which step a
 * file sits on and what it is promised, so a file detail holding the old
 * circuit would name a step that has moved or gone.
 */
export function useVisaWorkflowAdmin() {
  const queryClient = useQueryClient();

  const settle = () => {
    void queryClient.invalidateQueries({ queryKey: ["admin", "visa-workflow"] });
    void queryClient.invalidateQueries({ queryKey: ["visas"] });
  };

  const add = useMutation({
    mutationFn: (body: VisaStepDraft) => adminService.addVisaStep(body),
    onSuccess: settle,
  });

  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<VisaStepDraft> }) =>
      adminService.updateVisaStep(id, body),
    onSuccess: settle,
  });

  const remove = useMutation({
    mutationFn: (id: string) => adminService.deleteVisaStep(id),
    onSuccess: settle,
  });

  return { add, update, remove };
}

/**
 * S20 — one reference list, with the writes that keep it.
 *
 * The lists feed filters and forms all over the platform, so a change
 * clears every cached query rather than only this list's: an offer form
 * holding the old sectors would otherwise offer a sector that is gone.
 */
export function useReferenceList(list: ReferenceList) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "reference", list],
    queryFn: () => adminService.reference(list),
  });

  const settle = () => {
    void queryClient.invalidateQueries({ queryKey: ["admin", "reference", list] });
    void queryClient.invalidateQueries({ queryKey: ["reference"] });
  };

  const add = useMutation({
    mutationFn: (body: ReferenceDraft) => adminService.addReference(list, body),
    onSuccess: settle,
  });

  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: ReferenceDraft }) =>
      adminService.updateReference(list, id, body),
    onSuccess: settle,
  });

  const remove = useMutation({
    mutationFn: (id: string) => adminService.deleteReference(list, id),
    onSuccess: settle,
  });

  return { query, add, update, remove };
}
