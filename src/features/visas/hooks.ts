"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import type { ListParams } from "@/lib/api/types";
import { qk } from "@/lib/query-keys";
import { visasService } from "@/services/visas";

export function useVisas(params: ListParams) {
  return useQuery({
    queryKey: qk.visas.list(params),
    queryFn: () => visasService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useVisa(id: string) {
  return useQuery({
    queryKey: qk.visas.detail(id),
    queryFn: () => visasService.get(id),
    enabled: Boolean(id),
  });
}

/** Lodge a visa file. It enters the circuit at its first step. */
export function useCreateVisa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: Parameters<typeof visasService.create>[0]) =>
      visasService.create(body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["visas"] });
    },
  });
}

/**
 * Record an action on the current step.
 *
 * Append-only on the server: a correction is a new action, never a rewrite,
 * so the file's whole course stays readable.
 */
export function useVisaAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      action,
      commentaire,
    }: {
      id: string;
      action: "valider" | "rejeter" | "demander_complement";
      commentaire?: string;
    }) => visasService.act(id, action, commentaire),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["visas"] });
    },
  });
}

/**
 * The pieces required against a file, and what has been filed.
 *
 * §9.5 step 2 is a control over the pieces, so the employer has to be able
 * to file them and an agent to rule on them.
 */
export function useVisaPieces(id: string) {
  return useQuery({
    queryKey: [...qk.visas.detail(id), "pieces"],
    queryFn: () => visasService.pieces(id),
    enabled: Boolean(id),
  });
}

export function useUploadVisaPiece(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ type, file }: { type: string; file: File }) =>
      visasService.uploadPiece(id, type, file),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["visas"] });
    },
  });
}

/** An agent accepts or refuses a filed piece; a refusal carries its reason. */
export function useDecideVisaPiece(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      pieceId,
      statut,
      motif,
    }: {
      pieceId: string;
      statut: "valide" | "rejete";
      motif?: string;
    }) => visasService.decidePiece(id, pieceId, statut, motif),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["visas"] });
    },
  });
}
