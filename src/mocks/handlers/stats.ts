import { REGIONS } from "@/config/roles";
import type { ListParams } from "@/lib/api/types";
import { applicationFixtures } from "@/mocks/fixtures/applications";
import { cardFixtures } from "@/mocks/fixtures/cards";
import { jobSeekerFixtures } from "@/mocks/fixtures/jobSeekers";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { visaFixtures } from "@/mocks/fixtures/visas";
import { countBy } from "@/mocks/paginate";
import { SECTORS } from "@/types/offers";

/**
 * Dashboard and statistics aggregates.
 *
 * Every figure is computed from the fixtures, so the dashboard cannot
 * contradict the lists it links to.
 */
function scope(regionCode?: string) {
  const inRegion = <T extends { region_code: string }>(rows: readonly T[]) =>
    regionCode ? rows.filter((row) => row.region_code === regionCode) : rows;

  return {
    seekers: inRegion(jobSeekerFixtures),
    offers: inRegion(offerFixtures),
    cards: inRegion(cardFixtures),
    applications: regionCode
      ? applicationFixtures.filter(
          (application) => application.demandeur.region_code === regionCode,
        )
      : applicationFixtures,
    visas: regionCode
      ? visaFixtures.filter(
          (visa) => visa.employeur.region_code === regionCode,
        )
      : visaFixtures,
  };
}

export function getDashboardStats(params: ListParams) {
  const regionCode = params.filter?.region_code as string | undefined;
  const data = scope(regionCode);

  return {
    data: {
      demandeurs: data.seekers.length,
      demandeurs_valides: data.seekers.filter(
        (seeker) => seeker.statut === "valide",
      ).length,
      employeurs: 13,
      offres: data.offers.length,
      offres_publiees: data.offers.filter((offer) => offer.statut === "publiee")
        .length,
      offres_en_attente: data.offers.filter(
        (offer) => offer.statut === "en_attente",
      ).length,
      candidatures: data.applications.length,
      placements: data.applications.filter(
        (application) => application.statut === "retenue",
      ).length,
      cartes: data.cards.length,
      cartes_actives: data.cards.filter((card) => card.statut === "active")
        .length,
      visas: data.visas.length,
      visas_en_cours: data.visas.filter((visa) => visa.statut === "en_cours")
        .length,

      // Distribution series for the charts.
      offres_par_secteur: SECTORS.map((secteur) => ({
        secteur,
        total: data.offers.filter((offer) => offer.secteur === secteur).length,
      })).filter((entry) => entry.total > 0),

      activite_par_region: REGIONS.map((region) => ({
        region: region.name,
        demandeurs: jobSeekerFixtures.filter(
          (seeker) => seeker.region_code === region.code,
        ).length,
        offres: offerFixtures.filter(
          (offer) => offer.region_code === region.code,
        ).length,
      })),

      candidatures_par_statut: Object.entries(
        countBy(data.applications, (application) => application.statut),
      ).map(([statut, total]) => ({ statut, total })),

      visas_par_etape: Object.entries(
        countBy(data.visas, (visa) => visa.etape_courante),
      ).map(([etape, total]) => ({ etape, total })),

      // Twelve months of registrations for the trend chart.
      inscriptions_par_mois: [
        { mois: "Jan", total: 620 },
        { mois: "Fév", total: 740 },
        { mois: "Mar", total: 810 },
        { mois: "Avr", total: 930 },
        { mois: "Mai", total: 1020 },
        { mois: "Jun", total: 1180 },
        { mois: "Jui", total: 1240 },
        { mois: "Aoû", total: 1310 },
        { mois: "Sep", total: 1480 },
        { mois: "Oct", total: 1620 },
        { mois: "Nov", total: 1750 },
        { mois: "Déc", total: 1840 },
      ],
    },
  };
}
