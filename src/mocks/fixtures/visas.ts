import type { VisaStatus } from "@/config/statuses";
import { VISA_REQUIRED_DOCUMENTS, VISA_STEPS } from "@/config/workflows";
import { formatVisaId } from "@/lib/ids";
import { employers, firstNames, lastNames } from "@/mocks/fixtures/reference";
import { chance, createRng, daysAfter, daysBefore, int, pick } from "@/mocks/seed";
import type { VisaApplication, VisaStep } from "@/types/visas";

/**
 * 35 deterministic work-visa files spread across all 7 steps.
 *
 * VT-2026-00042 is Rajesh Kumar's file from the mockups (S15, S16, U2, T2),
 * stopped at the Ministry of Labour opinion with 4 of 5 documents supplied.
 */

/** Build the step list so state is consistent with the current step. */
function buildSteps(currentIndex: number, baseDaysAgo: number): VisaStep[] {
  return VISA_STEPS.map((step, index) => {
    const state =
      index < currentIndex
        ? ("termine" as const)
        : index === currentIndex
          ? ("en_cours" as const)
          : ("a_venir" as const);

    return {
      key: step.key,
      etat: state,
      date:
        state === "a_venir" ? null : daysBefore(baseDaysAgo - index * 2),
      commentaire:
        index === 2 && state === "termine" ? "Dossier complet." : null,
      sla_jours: step.slaDays,
    };
  });
}

const RAJESH: VisaApplication = {
  id: formatVisaId(2026, 42),
  travailleur: {
    nom: "Kumar",
    prenom: "Rajesh",
    nationalite: "Indienne",
    date_naissance: "1990-03-14",
    passeport: "N6547823",
  },
  employeur: employers[0],
  poste: "Ingénieur minier",
  type_contrat: "CDD",
  duree_mois: 24,
  statut: "en_cours",
  etape_courante: "avis_travail",
  date_depot: daysBefore(17),
  date_reponse_attendue: daysAfter(3),
  etapes: buildSteps(3, 17),
  documents: [
    {
      id: "vd-1",
      type: "passeport",
      fichier: "Passeport.pdf",
      statut: "verifie",
      date_ajout: daysBefore(17),
    },
    {
      id: "vd-2",
      type: "diplome",
      fichier: "Diplome.pdf",
      statut: "verifie",
      date_ajout: daysBefore(17),
    },
    {
      id: "vd-3",
      type: "contrat_travail",
      fichier: "Contrat_de_travail.pdf",
      statut: "verifie",
      date_ajout: daysBefore(16),
    },
    {
      id: "vd-4",
      type: "casier_judiciaire",
      fichier: "Casier_judiciaire.pdf",
      statut: "verifie",
      date_ajout: daysBefore(16),
    },
    // The fifth document is still outstanding: the mockups show 4 of 5 at 80%.
    {
      id: "vd-5",
      type: "justificatif_entreprise",
      fichier: null,
      statut: "a_fournir",
      date_ajout: null,
    },
  ],
  commentaires: [
    {
      id: "vc-1",
      auteur: "ANPE",
      role: "agent_visas",
      date: daysBefore(14),
      message: "Dossier complet. Transmis au Ministère du Travail pour avis.",
    },
  ],
};

function buildVisas(): VisaApplication[] {
  const rng = createRng(42_2026);
  const visas: VisaApplication[] = [RAJESH];

  const nationalities = [
    "Indienne",
    "Chinoise",
    "Française",
    "Malienne",
    "Burkinabè",
    "Nigériane",
    "Marocaine",
  ];
  const postes = [
    "Ingénieur minier",
    "Chef de projet",
    "Technicien",
    "Expert IT",
    "Opérateur machine",
    "Ingénieur civil",
    "Soudeur",
    "Médecin",
  ];

  for (let index = 1; index < 35; index += 1) {
    // Spread files across every step so the staff queue shows the full circuit.
    const currentIndex = index % VISA_STEPS.length;
    const depositDaysAgo = int(rng, 3, 60);

    const statut: VisaStatus =
      currentIndex === VISA_STEPS.length - 1
        ? "approuve"
        : chance(rng, 0.12)
          ? "rejete"
          : chance(rng, 0.1)
            ? "complements_requis"
            : "en_cours";

    const steps = buildSteps(currentIndex, depositDaysAgo);
    if (statut === "rejete") steps[currentIndex].etat = "rejete";

    visas.push({
      id: formatVisaId(2026, 43 + index),
      travailleur: {
        nom: pick(rng, lastNames),
        prenom: pick(rng, firstNames),
        nationalite: pick(rng, nationalities),
        date_naissance: `19${int(rng, 70, 99)}-0${int(rng, 1, 9)}-1${int(rng, 0, 9)}`,
        passeport: `N${int(rng, 1000000, 9999999)}`,
      },
      employeur: pick(rng, employers),
      poste: pick(rng, postes),
      type_contrat: chance(rng, 0.6) ? "CDD" : "CDI",
      duree_mois: pick(rng, [12, 24, 36]),
      statut,
      etape_courante: VISA_STEPS[currentIndex].key,
      date_depot: daysBefore(depositDaysAgo),
      date_reponse_attendue:
        statut === "en_cours" ? daysAfter(int(rng, -4, 10)) : null,
      etapes: steps,
      documents: VISA_REQUIRED_DOCUMENTS.map((type, position) => ({
        id: `vd-${index}-${position}`,
        type,
        fichier: chance(rng, 0.85) ? `${type}.pdf` : null,
        statut: chance(rng, 0.85) ? ("verifie" as const) : ("a_fournir" as const),
        date_ajout: chance(rng, 0.85) ? daysBefore(depositDaysAgo) : null,
      })),
      commentaires: [],
    });
  }

  return visas;
}

export const visaFixtures: readonly VisaApplication[] = buildVisas();
