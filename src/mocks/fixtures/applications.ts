import type { ApplicationStatus } from "@/config/statuses";
import { MATCHING_WEIGHTS, type MatchingCriterion } from "@/config/workflows";
import { jobSeekerFixtures } from "@/mocks/fixtures/jobSeekers";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { chance, createRng, daysAfter, daysBefore, int, pick } from "@/mocks/seed";
import type {
  Application,
  ApplicationEvent,
  ScoreBreakdown,
} from "@/types/applications";

/**
 * 200 deterministic applications.
 *
 * Scores are derived from a per-criterion breakdown rather than invented, so
 * the total on screen always equals the sum of its parts — the detail panel
 * in U1 would otherwise contradict the headline figure.
 */
function buildBreakdown(rng: () => number): {
  detail: ScoreBreakdown;
  score: number;
} {
  const detail = {} as ScoreBreakdown;
  let earned = 0;

  for (const [criterion, weight] of Object.entries(MATCHING_WEIGHTS) as [
    MatchingCriterion,
    number,
  ][]) {
    // Weighted toward decent matches so the demo looks plausible.
    const ratio = 0.45 + rng() * 0.55;
    const obtenu = Math.round(weight * ratio);
    detail[criterion] = { obtenu, total: weight };
    earned += obtenu;
  }

  return { detail, score: Math.min(100, earned) };
}

const STATUS_FLOW: readonly ApplicationStatus[] = [
  "recue",
  "preselectionnee",
  "entretien",
  "retenue",
];

function buildApplications(): Application[] {
  const rng = createRng(2026_0042);
  const applications: Application[] = [];

  // Only a published offer, or one since withdrawn, carries
  // applications: nothing could have been filed against a draft.
  const eligibleOffers = offerFixtures.filter(
    (offer) => offer.statut === "publiee" || offer.statut === "archivee",
  );
  const validSeekers = jobSeekerFixtures.filter(
    (seeker) => seeker.statut === "valide",
  );

  for (let index = 0; index < 200; index += 1) {
    const offre = pick(rng, eligibleOffers);
    const demandeur = pick(rng, validSeekers);
    const { detail, score } = buildBreakdown(rng);

    const statut: ApplicationStatus = chance(rng, 0.12)
      ? "rejetee"
      : pick(rng, STATUS_FLOW);

    const appliedDaysAgo = int(rng, 1, 40);
    const stageIndex = Math.max(0, STATUS_FLOW.indexOf(statut));

    // History follows the lifecycle up to the current status, so the timeline
    // on S10 and U1 is always coherent with the badge.
    const historique: ApplicationEvent[] = STATUS_FLOW.slice(
      0,
      stageIndex + 1,
    ).map((stage, position) => ({
      id: `evt-${index}-${position}`,
      statut: stage,
      date: daysBefore(appliedDaysAgo - position * 2),
      auteur: position === 0 ? "Demandeur" : "Conseiller ANPE",
      commentaire: null,
    }));

    if (statut === "rejetee") {
      historique.push({
        id: `evt-${index}-x`,
        statut: "rejetee",
        date: daysBefore(Math.max(0, appliedDaysAgo - 6)),
        auteur: "Conseiller ANPE",
        commentaire: "Profil ne correspondant pas aux critères de l'offre.",
      });
    }

    applications.push({
      id: `CAND-${29_000 + index}`,
      offre: {
        id: offre.id,
        intitule: offre.intitule,
        employeur: offre.employeur,
        lieu: offre.lieu,
        type_contrat: offre.type_contrat,
        salaire_min: offre.salaire_min,
        salaire_max: offre.salaire_max,
      },
      demandeur: {
        id: demandeur.id,
        nom: demandeur.nom,
        prenom: demandeur.prenom,
        metier: demandeur.metier,
        region_code: demandeur.region_code,
      },
      statut,
      score,
      score_detail: detail,
      date_candidature: daysBefore(appliedDaysAgo),
      date_mise_a_jour: daysBefore(Math.max(0, appliedDaysAgo - 4)),
      entretien:
        statut === "entretien"
          ? {
              date: daysAfter(int(rng, 1, 14)),
              lieu: offre.lieu,
              type: chance(rng, 0.75) ? "presentiel" : "visioconference",
            }
          : null,
      historique,
    });
  }

  return applications;
}

export const applicationFixtures: readonly Application[] = buildApplications();
