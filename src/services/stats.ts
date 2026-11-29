import { apiGet } from "@/lib/api/client";
import type { ListParams, Resource } from "@/lib/api/types";

export type DashboardStats = {
  demandeurs: number;
  demandeurs_valides: number;
  employeurs: number;
  offres: number;
  offres_publiees: number;
  offres_en_attente: number;
  candidatures: number;
  placements: number;
  cartes: number;
  cartes_actives: number;
  visas: number;
  visas_en_cours: number;
  offres_par_secteur: { secteur: string; total: number }[];
  activite_par_region: { region: string; demandeurs: number; offres: number }[];
  candidatures_par_statut: { statut: string; total: number }[];
  visas_par_etape: { etape: string; total: number }[];
  inscriptions_par_mois: { mois: string; total: number }[];
};

/** `/stats` endpoints. */
export const statsService = {
  dashboard: (params: ListParams = {}) =>
    apiGet<Resource<DashboardStats>>("/stats/dashboard", params),
};
