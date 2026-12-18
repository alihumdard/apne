import { REGIONS } from "@/config/roles";
import type { AccountStatus } from "@/config/statuses";
import { formatAnpeId } from "@/lib/ids";
import {
  firstNames,
  jobTitlesBySector,
  lastNames,
  skillsBySector,
} from "@/mocks/fixtures/reference";
import {
  chance,
  createRng,
  daysBefore,
  int,
  pick,
  pickMany,
} from "@/mocks/seed";
import {
  EDUCATION_LEVELS,
  EXPERIENCE_LEVELS,
  SECTORS,
  type Sector,
} from "@/types/offers";
import type { JobSeeker } from "@/types/jobSeekers";

/**
 * 120 deterministic job seekers.
 *
 * The first is Amina Issa, the sample used throughout the mockups (S07–S11,
 * template T1), so her documented ANPE number resolves everywhere.
 */
const AMINA: JobSeeker = {
  id: formatAnpeId(2026, 123),
  nom: "Issa",
  prenom: "Amina",
  nin: "NE-1998-045678",
  date_naissance: "1999-03-15",
  sexe: "feminin",
  email: "amina.issa@exemple.ne",
  telephone: "+227 00 00 00 00",
  region_code: "niamey",
  metier: "Technicienne informatique",
  secteur: "numerique",
  niveau_etudes: "licence",
  experience: "1_3_ans",
  statut: "valide",
  completude: 80,
  profil_resume:
    "Technicienne informatique avec de solides compétences en maintenance, support et gestion des systèmes informatiques. Rigoureuse, réactive et motivée, je souhaite contribuer à la performance des services informatiques d'une organisation dynamique.",
  disponibilite: "Immédiate",
  date_inscription: daysBefore(37),
  experiences: [
    {
      id: "exp-1",
      poste: "Technicienne informatique",
      entreprise: "Niger Télécom SA",
      date_debut: "2022-01-01",
      date_fin: "2025-01-01",
      description:
        "Maintenance des postes de travail et du réseau interne, assistance aux utilisateurs, installation des logiciels et support technique de premier niveau.",
    },
    {
      id: "exp-2",
      poste: "Stagiaire support",
      entreprise: "BTP Niger SARL",
      date_debut: "2021-01-01",
      date_fin: "2021-07-01",
      description:
        "Appui à l'équipe informatique, assistance technique aux utilisateurs, configuration de postes et suivi des incidents.",
    },
  ],
  formations: [
    {
      id: "for-1",
      diplome: "Licence en informatique",
      etablissement: "Université Abdou Moumouni",
      annee_debut: 2018,
      annee_fin: 2021,
    },
  ],
  competences: [
    { id: "sk-1", nom: "Réseaux", niveau: "avance" },
    { id: "sk-2", nom: "Maintenance informatique", niveau: "avance" },
    { id: "sk-3", nom: "Windows", niveau: "intermediaire" },
    { id: "sk-4", nom: "Support technique", niveau: "avance" },
  ],
  langues: [
    { id: "lg-1", nom: "Français", niveau: "courant" },
    { id: "lg-2", nom: "Haoussa", niveau: "bilingue" },
    { id: "lg-3", nom: "Zarma", niveau: "courant" },
  ],
  documents: [
    {
      id: "doc-1",
      type: "piece_identite",
      fichier: "CNI_Amina_Issa.pdf",
      date_ajout: daysBefore(42),
      statut: "verifie",
      motif: null,
      taille_ko: 420,
    },
    {
      id: "doc-2",
      type: "diplome",
      fichier: "Diplome_Licence.pdf",
      date_ajout: daysBefore(40),
      statut: "verifie",
      motif: null,
      taille_ko: 680,
    },
    {
      id: "doc-3",
      type: "attestation_travail",
      fichier: "Attestation_Niger_Telecom.pdf",
      date_ajout: daysBefore(38),
      statut: "en_attente",
      motif: null,
      taille_ko: 310,
    },
  ],
};

function buildJobSeekers(): JobSeeker[] {
  const rng = createRng(1998_0315);
  const seekers: JobSeeker[] = [AMINA];

  for (let index = 1; index < 120; index += 1) {
    const prenom = pick(rng, firstNames);
    const nom = pick(rng, lastNames);
    const secteur: Sector = pick(rng, SECTORS);
    const metier = pick(rng, jobTitlesBySector[secteur]);
    const statut: AccountStatus = chance(rng, 0.72)
      ? "valide"
      : chance(rng, 0.7)
        ? "en_attente"
        : chance(rng, 0.6)
          ? "rejete"
          : "desactive";

    seekers.push({
      id: formatAnpeId(2026, 124 + index),
      nom,
      prenom,
      nin: `NE-${int(rng, 1985, 2003)}-${int(rng, 100000, 999999)}`,
      date_naissance: `${int(rng, 1985, 2003)}-0${int(rng, 1, 9)}-1${int(rng, 0, 9)}`,
      sexe: chance(rng, 0.5) ? "masculin" : "feminin",
      email: `${prenom.toLowerCase()}.${nom.toLowerCase()}@exemple.ne`,
      telephone: "+227 00 00 00 00",
      region_code: pick(rng, REGIONS).code,
      metier,
      secteur,
      niveau_etudes: pick(rng, EDUCATION_LEVELS),
      experience: pick(rng, EXPERIENCE_LEVELS),
      statut,
      completude: int(rng, 40, 100),
          profil_resume: `${metier} motivé(e), à la recherche d'une opportunité pour mettre ses compétences au service d'une organisation dynamique.`,
      disponibilite: chance(rng, 0.6) ? "Immédiate" : "Sous 1 mois",
      date_inscription: daysBefore(int(rng, 1, 180)),
      experiences: [
        {
          id: `exp-${index}`,
          poste: metier,
          entreprise: "Entreprise partenaire",
          date_debut: "2022-01-01",
          date_fin: chance(rng, 0.4) ? null : "2025-06-01",
          description:
            "Réalisation des activités courantes du poste et appui aux équipes.",
        },
      ],
      formations: [
        {
          id: `for-${index}`,
          diplome: "Formation professionnelle",
          etablissement: "Établissement de formation",
          annee_debut: 2017,
          annee_fin: 2020,
        },
      ],
      competences: pickMany(rng, skillsBySector[secteur], int(rng, 2, 4)).map(
        (nomCompetence, position) => ({
          id: `sk-${index}-${position}`,
          nom: nomCompetence,
          niveau: pick(rng, ["debutant", "intermediaire", "avance"] as const),
        }),
      ),
      langues: [
        { id: `lg-${index}-1`, nom: "Français", niveau: "courant" },
        { id: `lg-${index}-2`, nom: "Haoussa", niveau: "bilingue" },
      ],
      documents: [
        {
          id: `doc-${index}`,
          type: "piece_identite",
          fichier: `CNI_${prenom}_${nom}.pdf`,
          date_ajout: daysBefore(int(rng, 5, 120)),
          statut: chance(rng, 0.8) ? "verifie" : "en_attente",
          motif: null,
          taille_ko: int(rng, 150, 900),
        },
      ],
    });
  }

  return seekers;
}

export const jobSeekerFixtures: readonly JobSeeker[] = buildJobSeekers();

/** The signed-in job seeker for the prototype's demandeur space. */
export const currentJobSeeker = AMINA;
