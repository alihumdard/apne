import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import { applicationFixtures } from "@/mocks/fixtures/applications";
import { applySort, matchesSearch, paginate } from "@/mocks/paginate";
import type { Application } from "@/types/applications";

function filterApplications(params: ListParams): Application[] {
  const filter = params.filter ?? {};

  return applicationFixtures.filter((application) => {
    if (
      !matchesSearch(
        [
          application.offre.intitule,
          application.offre.employeur.raison_sociale,
          `${application.demandeur.prenom} ${application.demandeur.nom}`,
        ],
        params.search,
      )
    ) {
      return false;
    }

    if (filter.statut && application.statut !== filter.statut) return false;
    if (filter.offre_id && application.offre.id !== filter.offre_id) {
      return false;
    }
    if (
      filter.demandeur_id &&
      application.demandeur.id !== filter.demandeur_id
    ) {
      return false;
    }
    if (
      filter.employeur_id &&
      application.offre.employeur.id !== filter.employeur_id
    ) {
      return false;
    }
    // U1: minimum compatibility score.
    if (filter.min_score && application.score < Number(filter.min_score)) {
      return false;
    }

    return true;
  });
}

const SORT_ACCESSORS = {
  date_candidature: (a: Application) => a.date_candidature,
  score: (a: Application) => a.score,
  intitule: (a: Application) => a.offre.intitule,
} satisfies Record<string, (a: Application) => string | number | null>;

export function listApplications(
  params: ListParams,
): Paginated<Application> {
  const sorted = applySort(
    filterApplications(params),
    params.sort ?? "-date_candidature",
    SORT_ACCESSORS,
  );
  return paginate(sorted, params, "/applications");
}

export function getApplication(id: string): Resource<Application> | null {
  const application = applicationFixtures.find(
    (candidate) => candidate.id === id,
  );
  return application ? { data: application } : null;
}
