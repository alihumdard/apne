"use client";

import { useMutation, useQuery } from "@tanstack/react-query";

import { documentsService } from "@/services/documents";

export function useGeneratedDocuments() {
  return useQuery({
    queryKey: ["documents", "list"],
    queryFn: () => documentsService.list(),
  });
}

export function useDownloadDocument() {
  return useMutation({
    mutationFn: (reference: string) => documentsService.download(reference),
  });
}
