import type { NewsItem } from "@/types/news";

/**
 * Agency communications.
 *
 * Hand-written rather than generated: a news item is prose, and randomised
 * text would read as filler on a public page. Dates sit behind the fixture
 * reference date of 2026-11-29 so the ordering is stable.
 */
export const newsFixtures: NewsItem[] = [
  {
    id: "news-01",
    slug: "ouverture-plateforme-numerique",
    titre: "Ouverture de la plateforme numérique de l'ANPE",
    chapo:
      "L'Agence met en service son portail national : inscription en ligne des demandeurs d'emploi, dépôt des offres par les entreprises et suivi des demandes de visa de travail.",
    categorie: "agency",
    publie_le: "2026-11-24",
    a_la_une: true,
  },
  {
    id: "news-02",
    slug: "carte-anpe-demandeur-emploi",
    titre: "La carte de demandeur d'emploi désormais délivrée en ligne",
    chapo:
      "Tout demandeur dont le compte est validé peut obtenir sa carte ANPE au format numérique, vérifiable par code QR auprès de tout service de l'agence.",
    categorie: "agency",
    publie_le: "2026-11-18",
    a_la_une: false,
  },
  {
    id: "news-03",
    slug: "visa-travail-delai-quinze-jours",
    titre: "Visa de travail : un circuit ramené à quinze jours",
    chapo:
      "Le circuit d'instruction du visa de travail est dématérialisé de bout en bout, du dépôt par l'employeur à la délivrance, avec un délai cible de quinze jours ouvrés.",
    categorie: "employment",
    publie_le: "2026-11-10",
    a_la_une: false,
  },
  {
    id: "news-04",
    slug: "secteur-minier-recrutements",
    titre: "Le secteur minier annonce de nouveaux recrutements",
    chapo:
      "Plusieurs entreprises des régions d'Agadez et de Tahoua publient des offres dans la maintenance, la géotechnique et la sécurité minière.",
    categorie: "employment",
    publie_le: "2026-11-03",
    a_la_une: false,
  },
  {
    id: "news-05",
    slug: "ateliers-techniques-recherche-emploi",
    titre: "Ateliers de techniques de recherche d'emploi",
    chapo:
      "Les directions régionales organisent des ateliers gratuits : rédaction du curriculum vitae, préparation à l'entretien et usage du portail.",
    categorie: "training",
    publie_le: "2026-10-27",
    a_la_une: false,
  },
  {
    id: "news-06",
    slug: "convention-chambre-de-commerce",
    titre: "Convention avec la Chambre de commerce",
    chapo:
      "L'ANPE et la Chambre de commerce signent une convention destinée à faciliter le dépôt des offres des petites et moyennes entreprises.",
    categorie: "partnership",
    publie_le: "2026-10-20",
    a_la_une: false,
  },
  {
    id: "news-07",
    slug: "accompagnement-jeunes-diplomes",
    titre: "Un accompagnement renforcé pour les jeunes diplômés",
    chapo:
      "Un parcours dédié est ouvert aux titulaires d'une licence ou d'un master : orientation, mise en relation et suivi par un conseiller référent.",
    categorie: "training",
    publie_le: "2026-10-13",
    a_la_une: false,
  },
  {
    id: "news-08",
    slug: "directions-regionales-horaires",
    titre: "Horaires des directions régionales",
    chapo:
      "Les neuf directions de l'agence reçoivent le public du lundi au vendredi. Les démarches en ligne restent accessibles à toute heure.",
    categorie: "agency",
    publie_le: "2026-10-06",
    a_la_une: false,
  },
];
