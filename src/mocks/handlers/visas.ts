import type { ListParams, Paginated, Resource } from "@/lib/api/types";
import { visaFixtures } from "@/mocks/fixtures/visas";
import { applySort, matchesSearch, paginate } from "@/mocks/paginate";
import type { VisaApplication } from "@/types/visas";

function filterVisas(params: ListParams): VisaApplication[] {
  const filter = params.filter ?? {};

  return visaFixtures.filter((visa) => {
    if (
      !matchesSearch(
        [
          visa.id,
          `${visa.travailleur.prenom} ${visa.travailleur.nom}`,
          visa.employeur.raison_sociale,
          visa.poste,
        ],
        params.search,
      )
    ) {
      return false;
    }

    if (filter.statut && visa.statut !== filter.statut) return false;
    if (filter.etape && visa.etape_courante !== filter.etape) return false;
    if (filter.employeur_id && visa.employeur.id !== filter.employeur_id) {
      return false;
    }

    return true;
  });
}

const SORT_ACCESSORS = {
  date_depot: (visa: VisaApplication) => visa.date_depot,
  id: (visa: VisaApplication) => visa.id,
  poste: (visa: VisaApplication) => visa.poste,
} satisfies Record<string, (visa: VisaApplication) => string | number | null>;

export function listVisas(params: ListParams): Paginated<VisaApplication> {
  const sorted = applySort(
    filterVisas(params),
    params.sort ?? "-date_depot",
    SORT_ACCESSORS,
  );
  return paginate(sorted, params, "/visas");
}

export function getVisa(id: string): Resource<VisaApplication> | null {
  const visa = visaFixtures.find((candidate) => candidate.id === id);
  return visa ? { data: visa } : null;
}
