import { REGIONS } from "@/config/roles";
import type { OfferStatus } from "@/config/statuses";
import { formatOfferId } from "@/lib/ids";
import {
  chance,
  createRng,
  daysAfter,
  daysBefore,
  int,
  pick,
  pickMany,
} from "@/mocks/seed";
import {
  employers,
  jobTitlesBySector,
  regionCities,
  skillsBySector,
} from "@/mocks/fixtures/reference";
import {
  CONTRACT_TYPES,
  EDUCATION_LEVELS,
  EXPERIENCE_LEVELS,
  type JobOffer,
} from "@/types/offers";

/**
 * 60 deterministic job offers.
 *
 * Most are published so the public list looks healthy; the rest are spread
 * across the lifecycle so the staff queue and validation screens have
 * something real to act on.
 */
const STATUS_WEIGHTS: readonly { status: OfferStatus; weight: number }[] = [
  { status: "publiee", weight: 36 },
  { status: "en_attente", weight: 10 },
  { status: "brouillon", weight: 4 },
  { status: "suspendue", weight: 3 },
  { status: "cloturee", weight: 4 },
  { status: "archivee", weight: 3 },
];

function pickStatus(rng: () => number): OfferStatus {
  const total = STATUS_WEIGHTS.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = rng() * total;
  for (const entry of STATUS_WEIGHTS) {
    roll -= entry.weight;
    if (roll <= 0) return entry.status;
  }
  return "publiee";
}

/**
 * Region weighting: Niamey is the capital and the mockups show it as by far
 * the busiest. Uniform sampling left it with a single published offer, which
 * reads as broken on screen.
 */
const REGION_WEIGHTS: Record<string, number> = {
  niamey: 10,
  zinder: 5,
  maradi: 5,
  tahoua: 4,
  agadez: 3,
  dosso: 3,
  tillaberi: 3,
  diffa: 2,
};

function pickRegion(rng: () => number) {
  const total = Object.values(REGION_WEIGHTS).reduce((a, b) => a + b, 0);
  let roll = rng() * total;
  for (const region of REGIONS) {
    roll -= REGION_WEIGHTS[region.code] ?? 1;
    if (roll <= 0) return region.code;
  }
  return "niamey" as const;
}

function buildOffers(): JobOffer[] {
  const rng = createRng(20261129);
  const offers: JobOffer[] = [];

  for (let index = 0; index < 60; index += 1) {
    // Round-robin over employers so every sector is represented. Random
    // selection left whole sectors, including Mines & Énergie — the flagship
    // employer across the mockups — with no published offer at all.
    const employeur = employers[index % employers.length];
    const secteur = employeur.secteur;
    const intitule = pick(rng, jobTitlesBySector[secteur]);
    const region = pickRegion(rng);
    // Guarantee the first pass is published, so every sector and employer has
    // at least one live offer and no public filter comes back empty.
    const statut =
      index < employers.length ? ("publiee" as const) : pickStatus(rng);
    const publishedDaysAgo = int(rng, 1, 45);

    // "À négocier" in the mockups: no range published.
    const negotiable = chance(rng, 0.2);
    const salaireMin = negotiable ? null : int(rng, 3, 9) * 50_000;
    const salaireMax = salaireMin ? salaireMin + int(rng, 1, 3) * 50_000 : null;

    const isPublished = statut === "publiee" || statut === "suspendue";

    offers.push({
      id: formatOfferId(2026, 300 + index),
      intitule,
      employeur,
      secteur,
      region_code: region,
      lieu: regionCities[region],
      type_contrat: pick(rng, CONTRACT_TYPES),
      nombre_postes: int(rng, 1, 5),
      salaire_min: salaireMin,
      salaire_max: salaireMax,
      niveau_etudes: pick(rng, EDUCATION_LEVELS),
      experience: pick(rng, EXPERIENCE_LEVELS),
      competences_requises: pickMany(
        rng,
        skillsBySector[secteur],
        int(rng, 2, 4),
      ),
      description: `${employeur.raison_sociale} recherche un(e) ${intitule} pour renforcer ses équipes à ${regionCities[region]}. Le poste s'inscrit dans le développement des activités de l'entreprise et contribue à la qualité du service rendu.`,
      missions: [
        "Réaliser les activités courantes liées au poste.",
        "Assurer le suivi et la traçabilité des interventions.",
        "Veiller au respect des normes de sécurité et de qualité.",
        "Contribuer à l'amélioration continue des performances.",
      ],
      profil_recherche: [
        "Formation correspondant au niveau d'études requis.",
        "Expérience professionnelle sur un poste similaire.",
        "Rigueur, esprit d'équipe et sens des responsabilités.",
        "Bonne maîtrise des outils liés au métier.",
      ],
      statut,
      date_publication: isPublished ? daysBefore(publishedDaysAgo) : null,
      date_limite: isPublished
        ? daysAfter(int(rng, 2, 40))
        : statut === "cloturee"
          ? daysBefore(int(rng, 1, 10))
          : null,
      nb_candidatures: isPublished ? int(rng, 0, 180) : 0,
      created_at: daysBefore(publishedDaysAgo + int(rng, 1, 5)),
      updated_at: daysBefore(int(rng, 0, publishedDaysAgo)),
    });
  }

  // Deterministic order: newest first, by creation date.
  return offers.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/**
 * Built once at module load. The generator is seeded, so this is the same list
 * on every run and in every worker.
 */
export const offerFixtures: readonly JobOffer[] = buildOffers();
