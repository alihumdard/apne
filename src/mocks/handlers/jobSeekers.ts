import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import { applicationFixtures } from "@/mocks/fixtures/applications";
import {
  currentJobSeeker,
  jobSeekerFixtures,
} from "@/mocks/fixtures/jobSeekers";
import { offerFixtures } from "@/mocks/fixtures/offers";
import { applySort, matchesSearch, paginate } from "@/mocks/paginate";
import type { Application } from "@/types/applications";
import type { JobSeeker } from "@/types/jobSeekers";
import type { MatchedOffer } from "@/types/offers";

function filterSeekers(params: ListParams): JobSeeker[] {
  const filter = params.filter ?? {};

  return jobSeekerFixtures.filter((seeker) => {
    if (
      !matchesSearch(
        [`${seeker.prenom} ${seeker.nom}`, seeker.id, seeker.nin, seeker.metier],
        params.search,
      )
    ) {
      return false;
    }

    if (filter.statut && seeker.statut !== filter.statut) return false;
    if (filter.region_code && seeker.region_code !== filter.region_code) {
      return false;
    }
    if (filter.secteur && seeker.secteur !== filter.secteur) return false;

    return true;
  });
}

const SORT_ACCESSORS = {
  date_inscription: (seeker: JobSeeker) => seeker.date_inscription,
  nom: (seeker: JobSeeker) => seeker.nom,
  completude: (seeker: JobSeeker) => seeker.completude,
} satisfies Record<string, (seeker: JobSeeker) => string | number | null>;

export function listJobSeekers(params: ListParams): Paginated<JobSeeker> {
  const sorted = applySort(
    filterSeekers(params),
    params.sort ?? "-date_inscription",
    SORT_ACCESSORS,
  );
  return paginate(sorted, params, "/job-seekers");
}

export function getJobSeeker(id: string): Resource<JobSeeker> | null {
  const seeker = jobSeekerFixtures.find((candidate) => candidate.id === id);
  return seeker ? { data: seeker } : null;
}

/** `/me` for the prototype's signed-in job seeker. */
export function getCurrentJobSeeker(): Resource<JobSeeker> {
  return { data: currentJobSeeker };
}

/**
 * Offers recommended to a job seeker, scored against the matching weights.
 * Same-sector offers score highest, with a same-region bonus.
 */
export function listRecommendedOffers(
  seekerId: string,
  params: ListParams,
): Paginated<MatchedOffer> {
  const seeker =
    jobSeekerFixtures.find((candidate) => candidate.id === seekerId) ??
    currentJobSeeker;

  const scored: MatchedOffer[] = offerFixtures
    .filter((offer) => offer.statut === "publiee")
    .map((offer) => {
      const sameSector = offer.secteur === seeker.secteur;
      const sameRegion = offer.region_code === seeker.region_code;
      const sharedSkills = offer.competences_requises.filter((skill) =>
        seeker.competences.some((owned) => owned.nom === skill),
      ).length;

      const competences = Math.round(
        40 *
          (offer.competences_requises.length
            ? sharedSkills / offer.competences_requises.length
            : 0.5),
      );
      const experience = offer.experience === seeker.experience ? 20 : 12;
      const localisation = sameRegion ? 15 : 7;
      const diplome = offer.niveau_etudes === seeker.niveau_etudes ? 15 : 9;
      const disponibilite = 10;

      const score = Math.min(
        100,
        competences +
          experience +
          localisation +
          diplome +
          disponibilite +
          (sameSector ? 8 : 0),
      );

      return {
        ...offer,
        score,
        score_detail: {
          competences,
          experience,
          localisation,
          diplome,
          disponibilite,
        },
      };
    })
    .sort((a, b) => b.score - a.score);

  return paginate(scored, params, `/job-seekers/${seekerId}/recommended-offers`);
}

/** Aggregates for the job seeker dashboard (S07). */
export function getJobSeekerDashboard(seekerId: string) {
  const mine = applicationFixtures.filter(
    (application) => application.demandeur.id === seekerId,
  );

  const count = (predicate: (application: Application) => boolean) =>
    mine.filter(predicate).length;

  return {
    data: {
      candidatures_envoyees: mine.length,
      en_cours: count(
        (application) =>
          application.statut === "recue" ||
          application.statut === "preselectionnee",
      ),
      entretiens: count((application) => application.statut === "entretien"),
      offres_recommandees: 12,
      dernieres_candidatures: mine.slice(0, 4),
    },
  };
}
