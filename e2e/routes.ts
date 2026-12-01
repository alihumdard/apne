/** Every route the smoke tests visit, grouped by zone. */

export const PUBLIC_ROUTES = [
  "/",
  "/offres",
  "/employeurs",
  "/carte-anpe",
  "/visas-travail",
  "/contact",
  "/a-propos",
  "/services",
  "/actualites",
  "/connexion",
  "/inscription",
  "/activation",
  "/verification",
] as const;

export const SEEKER_ROUTES = [
  "/demandeur",
  "/demandeur/profil",
  "/demandeur/offres",
  "/demandeur/candidatures",
  "/demandeur/carte",
  "/demandeur/documents",
  "/demandeur/parametres",
] as const;

export const EMPLOYER_ROUTES = [
  "/employeur",
  "/employeur/offres",
  "/employeur/offres/nouvelle",
  "/employeur/candidats",
  "/employeur/entreprise",
  "/employeur/visas",
  "/employeur/visas/nouvelle",
  "/employeur/parametres",
] as const;

export const STAFF_ROUTES = [
  "/espace",
  "/espace/offres",
  "/espace/demandeurs",
  "/espace/employeurs",
  "/espace/candidatures",
  "/espace/validation",
  "/espace/cartes",
  "/espace/visas",
  "/espace/supervision",
  "/espace/statistiques",
  "/espace/administration/utilisateurs",
  "/espace/administration/roles",
  "/espace/administration/matching",
  "/espace/administration/circuit-visas",
  "/espace/administration/journal",
] as const;

export const ALL_ROUTES = [
  ...PUBLIC_ROUTES,
  ...SEEKER_ROUTES,
  ...EMPLOYER_ROUTES,
  ...STAFF_ROUTES,
];
