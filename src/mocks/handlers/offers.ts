import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { applySort, countBy, matchesSearch, paginate } from "@/mocks/paginate";
import type { JobOffer, OfferFacets } from "@/types/offers";

/**
 * Mock implementations of the `/offers` endpoints.
 *
 * Each handler takes the same ListParams the real API will receive and returns
 * the same envelope, so the services above are already integration code.
 */

function filterOffers(params: ListParams): JobOffer[] {
  const filter = params.filter ?? {};

  return offerFixtures.filter((offer) => {
    if (
      !matchesSearch(
        [offer.intitule, offer.employeur.raison_sociale, offer.lieu],
        params.search,
      )
    ) {
      return false;
    }

    if (filter.statut && offer.statut !== filter.statut) return false;
    if (filter.secteur && offer.secteur !== filter.secteur) return false;
    if (filter.region_code && offer.region_code !== filter.region_code) {
      return false;
    }
    if (filter.type_contrat && offer.type_contrat !== filter.type_contrat) {
      return false;
    }
    if (filter.experience && offer.experience !== filter.experience) {
      return false;
    }
    if (filter.niveau_etudes && offer.niveau_etudes !== filter.niveau_etudes) {
      return false;
    }
    if (filter.employeur_id && offer.employeur.id !== filter.employeur_id) {
      return false;
    }

    return true;
  });
}

const SORT_ACCESSORS = {
  date_publication: (offer: JobOffer) => offer.date_publication,
  created_at: (offer: JobOffer) => offer.created_at,
  intitule: (offer: JobOffer) => offer.intitule,
  nb_candidatures: (offer: JobOffer) => offer.nb_candidatures,
  date_limite: (offer: JobOffer) => offer.date_limite,
} satisfies Record<string, (offer: JobOffer) => string | number | null>;

/** `/offers` — staff view; every status is visible. */
export function listOffers(params: ListParams): Paginated<JobOffer> {
  const filtered = applySort(
    filterOffers(params),
    params.sort ?? "-created_at",
    SORT_ACCESSORS,
  );
  return paginate(filtered, params, "/offers");
}

/** `/offers/public` — only published offers reach visitors. */
export function listPublicOffers(params: ListParams): Paginated<JobOffer> {
  const published = filterOffers(params).filter(
    (offer) => offer.statut === "publiee",
  );
  const sorted = applySort(
    published,
    params.sort ?? "-date_publication",
    SORT_ACCESSORS,
  );
  return paginate(sorted, params, "/offers/public");
}

export function getOffer(id: string): Resource<JobOffer> | null {
  const offer = offerFixtures.find((candidate) => candidate.id === id);
  return offer ? { data: offer } : null;
}

/** Offers similar to `id`: same sector, published, excluding itself. */
export function listSimilarOffers(id: string, limit = 3): JobOffer[] {
  const offer = offerFixtures.find((candidate) => candidate.id === id);
  if (!offer) return [];

  return offerFixtures
    .filter(
      (candidate) =>
        candidate.id !== id &&
        candidate.statut === "publiee" &&
        candidate.secteur === offer.secteur,
    )
    .slice(0, limit);
}

/** Facet counts for S01's filter sidebar, computed over published offers. */
export function getOfferFacets(): OfferFacets {
  const published = offerFixtures.filter((offer) => offer.statut === "publiee");
  // The keys are the API's: the mock named four of its own, so a
  // screen written against the mock would have found nothing in the
  // real response.
  return {
    secteurs: countBy(published, (offer) => offer.secteur),
    regions: countBy(published, (offer) => offer.region_code),
    types_contrat: countBy(published, (offer) => offer.type_contrat),
    niveaux_etudes: countBy(published, (offer) => offer.niveau_etudes),
    total: published.length,
  };
}
