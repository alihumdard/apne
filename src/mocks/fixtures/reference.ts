import type { RegionCode } from "@/config/roles";
import type { EmployerRef, Sector } from "@/types/offers";

/**
 * Reference data drawn from the mockups so the demo reads as the real Niger
 * context: the eight regions, employers such as Société Minière du Niger, and
 * names like Amina Issa and Ibrahim Soumana.
 */

export const employers: readonly EmployerRef[] = [
  {
    id: "EMP-NE-2026-000045",
    raison_sociale: "Société Minière du Niger",
    secteur: "mines_energie",
    region_code: "niamey",
    site_web: "www.exemple.ne",
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000046",
    raison_sociale: "Niger Télécom SA",
    secteur: "telecoms",
    region_code: "niamey",
    site_web: "www.exemple.ne",
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000047",
    raison_sociale: "BTP Niger SARL",
    secteur: "btp",
    region_code: "maradi",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000048",
    raison_sociale: "AgroNiger Coopérative",
    secteur: "agriculture",
    region_code: "dosso",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000049",
    raison_sociale: "Transport Niger SA",
    secteur: "transport_logistique",
    region_code: "tahoua",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000050",
    raison_sociale: "Santé Plus Niger",
    secteur: "sante",
    region_code: "tahoua",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000051",
    raison_sociale: "Éducation pour Tous",
    secteur: "education",
    region_code: "agadez",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000052",
    raison_sociale: "TechSolutions Niger",
    secteur: "numerique",
    region_code: "diffa",
    site_web: "www.exemple.ne",
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000053",
    raison_sociale: "Industrie du Sahel",
    secteur: "industrie",
    region_code: "tillaberi",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000054",
    raison_sociale: "Niger Services SA",
    secteur: "administration",
    region_code: "tillaberi",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000055",
    raison_sociale: "Sécurité Niger SA",
    secteur: "securite",
    region_code: "diffa",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000056",
    raison_sociale: "Sahel Logistique SARL",
    secteur: "transport_logistique",
    region_code: "zinder",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
  {
    id: "EMP-NE-2026-000057",
    raison_sociale: "Commerce Général du Niger",
    secteur: "commerce",
    region_code: "niamey",
    site_web: null,
    telephone: "+227 00 00 00 00",
  },
];

/** Job titles per sector, so generated offers stay plausible. */
export const jobTitlesBySector: Record<Sector, readonly string[]> = {
  mines_energie: [
    "Ingénieur des mines",
    "Technicien de maintenance industrielle",
    "Géologue",
    "Opérateur de machine",
  ],
  btp: [
    "Conducteur de travaux",
    "Ingénieur civil",
    "Chef de chantier",
    "Maçon qualifié",
  ],
  telecoms: [
    "Agent réseau télécom",
    "Technicien fibre optique",
    "Ingénieur télécoms",
  ],
  agriculture: [
    "Technicien agricole",
    "Ingénieur agronome",
    "Responsable d'exploitation",
  ],
  transport_logistique: [
    "Gestionnaire de flotte",
    "Chauffeur professionnel",
    "Responsable logistique",
  ],
  sante: ["Infirmier(ère)", "Médecin généraliste", "Technicien de laboratoire"],
  education: [
    "Enseignant du secondaire",
    "Chargé de formation",
    "Conseiller pédagogique",
  ],
  administration: [
    "Assistant administratif",
    "Chargé des ressources humaines",
    "Agent de saisie",
    "Comptable",
  ],
  numerique: [
    "Technicien informatique",
    "Développeur web",
    "Administrateur systèmes",
  ],
  industrie: [
    "Opérateur de production",
    "Responsable qualité",
    "Soudeur",
  ],
  commerce: ["Chargé de clientèle", "Commercial terrain", "Magasinier"],
  securite: ["Agent de sécurité", "Superviseur sécurité"],
};

export const skillsBySector: Record<Sector, readonly string[]> = {
  mines_energie: ["Sécurité minière", "Maintenance", "Géotechnique", "Topographie"],
  btp: ["Lecture de plans", "AutoCAD", "Gestion de chantier", "Génie civil"],
  telecoms: ["Réseaux", "Fibre optique", "Support technique", "Télécommunications"],
  agriculture: ["Agronomie", "Irrigation", "Gestion de cultures"],
  transport_logistique: ["Gestion de flotte", "Planification", "Permis poids lourd"],
  sante: ["Soins infirmiers", "Urgences", "Hygiène hospitalière"],
  education: ["Pédagogie", "Animation de formation", "Évaluation"],
  administration: ["Bureautique", "Excel", "Rédaction administrative", "Comptabilité"],
  numerique: ["Réseaux", "Maintenance informatique", "Windows", "Support technique"],
  industrie: ["Production", "Contrôle qualité", "Soudure"],
  commerce: ["Relation client", "Négociation", "Gestion de stock"],
  securite: ["Surveillance", "Gestion des accès", "Premiers secours"],
};

/** Main town per region, used as the offer location. */
export const regionCities: Record<RegionCode, string> = {
  agadez: "Agadez",
  diffa: "Diffa",
  dosso: "Dosso",
  maradi: "Maradi",
  niamey: "Niamey",
  tahoua: "Tahoua",
  tillaberi: "Tillabéri",
  zinder: "Zinder",
};

/** Niger given and family names used across the mockups. */
export const firstNames = [
  "Amina", "Ibrahim", "Moussa", "Fatouma", "Aïssatou", "Hassan", "Mariama",
  "Adama", "Halima", "Rabiou", "Sani", "Zara", "Alpha", "Issouf", "Salamatou",
  "Hamidou", "Oumar", "Fatima", "Abdoul", "Ramatou",
] as const;

export const lastNames = [
  "Issa", "Soumana", "Abdou", "Diallo", "Moussa", "Mamane", "Sani", "Garba",
  "Oumarou", "Zeinab", "Abdoul", "Namata", "Souley", "Haroun", "Bako",
  "Danjuma", "Bakary", "Kouré", "Ali", "Tanko",
] as const;
