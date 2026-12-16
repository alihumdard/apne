import type { ListParams, Paginated } from "@/lib/api/types";
import { jobSeekerFixtures } from "@/mocks/fixtures/jobSeekers";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { employers } from "@/mocks/fixtures/reference";
import { daysBefore } from "@/mocks/seed";
import { matchesSearch, paginate } from "@/mocks/paginate";
import type { ValidationItem } from "@/types/supervision";

/**
 * Validation queue (S17).
 *
 * Built from the pending records in the other fixtures rather than a separate
 * list, so the queue always matches what the job-seeker and offer screens show
 * as "en attente".
 */
function daysWaiting(iso: string): number {
  const reference = new Date("2026-11-29T00:00:00.000Z").getTime();
  return Math.max(
    0,
    Math.round((reference - new Date(iso).getTime()) / 86_400_000),
  );
}

function buildQueue(): ValidationItem[] {
  const seekers: ValidationItem[] = jobSeekerFixtures
    .filter((seeker) => seeker.statut === "en_attente")
    .map((seeker) => ({
      id: `val-ds-${seeker.id}`,
      type: "demandeur" as const,
      libelle: `${seeker.prenom} ${seeker.nom}`,
      reference: seeker.nin,
      region_code: seeker.region_code,
      date_demande: seeker.date_inscription,
      attente_jours: daysWaiting(seeker.date_inscription),
      documents: seeker.documents.map((document) => ({
        id: document.id,
        type: document.type,
        fichier: document.fichier,
        statut: document.statut,
        motif: document.motif,
      })),
    }));

  const pendingOffers: ValidationItem[] = offerFixtures
    .filter((offer) => offer.statut === "en_attente")
    .map((offer) => ({
      id: `val-of-${offer.id}`,
      type: "offre" as const,
      libelle: offer.intitule,
      reference: offer.id,
      region_code: offer.region_code,
      date_demande: offer.created_at,
      attente_jours: daysWaiting(offer.created_at),
      documents: [],
    }));

  // A handful of employer accounts awaiting validation.
  const pendingEmployers: ValidationItem[] = employers
    .slice(0, 8)
    .map((employer, index) => ({
      id: `val-emp-${employer.id}`,
      type: "employeur" as const,
      libelle: employer.raison_sociale,
      reference: employer.id,
      region_code: employer.region_code,
      date_demande: daysBefore(index + 2),
      attente_jours: index + 2,
      documents: [
        {
          id: `doc-emp-${employer.id}`,
          type: "justificatif_entreprise",
          fichier: "RCCM.pdf",
          statut: "verifie" as const,
          motif: null,
        },
      ],
    }));

  return [...seekers, ...pendingOffers, ...pendingEmployers];
}

const queue = buildQueue();

export function listValidationItems(
  params: ListParams,
): Paginated<ValidationItem> {
  const filter = params.filter ?? {};

  const filtered = queue
    .filter((item) => {
      if (filter.type && item.type !== filter.type) return false;
      if (filter.region_code && item.region_code !== filter.region_code) {
        return false;
      }
      return matchesSearch([item.libelle, item.reference], params.search);
    })
    .sort((a, b) => b.attente_jours - a.attente_jours);

  return paginate(filtered, params, "/validation");
}

/** Per-tab counts shown beside each tab label on S17. */
export function getValidationCounts() {
  return {
    data: {
      demandeur: queue.filter((item) => item.type === "demandeur").length,
      employeur: queue.filter((item) => item.type === "employeur").length,
      offre: queue.filter((item) => item.type === "offre").length,
    },
  };
}
