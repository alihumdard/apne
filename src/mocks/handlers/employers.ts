import { applicationFixtures } from "@/mocks/fixtures/applications";
import { employers } from "@/mocks/fixtures/reference";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { visaFixtures } from "@/mocks/fixtures/visas";

/** The signed-in employer for the prototype: Société Minière du Niger. */
export const currentEmployer = employers[0];

export function getCurrentEmployer() {
  return { data: currentEmployer };
}

/**
 * Aggregates for the employer dashboard (S12).
 * Counts are derived from the other fixtures, never hand-typed, so the
 * dashboard cannot contradict the lists it links to.
 */
export function getEmployerDashboard(employerId: string) {
  const myOffers = offerFixtures.filter(
    (offer) => offer.employeur.id === employerId,
  );
  const activeOffers = myOffers.filter((offer) => offer.statut === "publiee");

  const myApplications = applicationFixtures.filter(
    (application) => application.offre.employeur.id === employerId,
  );
  const myVisas = visaFixtures.filter(
    (visa) => visa.employeur.id === employerId,
  );

  const topCandidates = [...myApplications]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return {
    data: {
      offres_actives: activeOffers.length,
      candidatures_recues: myApplications.length,
      recrutements: myApplications.filter(
        (application) => application.statut === "retenue",
      ).length,
      dossiers_visa: myVisas.length,
      offres: activeOffers.slice(0, 5),
      meilleurs_candidats: topCandidates,
      visas: myVisas.slice(0, 4),
    },
  };
}

/** Team members on the employer account (S13). */
export function getEmployerUsers(employerId: string) {
  const team = [
    {
      id: `${employerId}-u1`,
      nom: "Haroun",
      prenom: "Issouf",
      role: "responsable",
      email: "responsable@exemple.ne",
      statut: "actif",
    },
    {
      id: `${employerId}-u2`,
      nom: "Abdou",
      prenom: "Mariama",
      role: "recruteur",
      email: "recruteur1@exemple.ne",
      statut: "actif",
    },
    {
      id: `${employerId}-u3`,
      nom: "Souley",
      prenom: "Alpha",
      role: "recruteur",
      email: "recruteur2@exemple.ne",
      statut: "actif",
    },
  ];

  return { data: team };
}
