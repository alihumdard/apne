import { REGIONS, type Role } from "@/config/roles";
import type { AgentStatus } from "@/config/statuses";
import { firstNames, lastNames } from "@/mocks/fixtures/reference";
import { chance, createRng, daysBefore, int, pick } from "@/mocks/seed";
import type {
  Agent,
  AgentActivity,
  AgentDailyReport,
  AuditEntry,
} from "@/types/supervision";

/**
 * 18 agents, matching the regional figure in mockup S18 (12 online, 3 idle,
 * 3 offline). Ibrahim Soumana is first: he is the sample used in S19 and the
 * daily report template T3.
 */
const STAFF_ROLES_POOL: readonly Role[] = [
  "conseiller",
  "conseiller",
  "conseiller",
  "agent_visas",
  "directeur",
];

const OFFICES = [
  "Accueil & Orientation",
  "Placement",
  "Visas de travail",
  "Relations employeurs",
  "Orientation",
  "Direction régionale",
];

function buildAgents(): Agent[] {
  const rng = createRng(18_2026);
  const agents: Agent[] = [
    {
      id: "agt-001",
      matricule: "ANPE-ZR-0456",
      nom: "Soumana",
      prenom: "Ibrahim",
      role: "conseiller",
      region_code: "zinder",
      bureau: "Accueil & Orientation",
      email: "ibrahim.soumana@exemple.ne",
      statut: "en_ligne",
      derniere_activite: daysBefore(0),
      heure_connexion: "08:05",
      heure_deconnexion: "17:12",
      actions_jour: 25,
      validations_jour: 20,
      dossiers_jour: 3,
    },
  ];

  // S18 shows 12 online, 3 idle, 3 offline out of 18.
  const statuses: AgentStatus[] = [
    ...Array<AgentStatus>(11).fill("en_ligne"),
    ...Array<AgentStatus>(3).fill("inactif"),
    ...Array<AgentStatus>(3).fill("hors_ligne"),
  ];

  for (let index = 0; index < 17; index += 1) {
    const statut = statuses[index];
    const online = statut !== "hors_ligne";

    agents.push({
      id: `agt-${String(index + 2).padStart(3, "0")}`,
      matricule: `ANPE-NY-${1000 + index}`,
      nom: pick(rng, lastNames),
      prenom: pick(rng, firstNames),
      role: pick(rng, STAFF_ROLES_POOL),
      region_code: pick(rng, REGIONS).code,
      bureau: pick(rng, OFFICES),
      email: `agent${index + 2}@exemple.ne`,
      statut,
      derniere_activite: daysBefore(statut === "hors_ligne" ? 1 : 0),
      heure_connexion: online ? `0${int(rng, 7, 9)}:${int(rng, 10, 59)}` : null,
      heure_deconnexion: null,
      actions_jour: online ? int(rng, 2, 30) : 0,
      validations_jour: online ? int(rng, 0, 18) : 0,
      dossiers_jour: online ? int(rng, 0, 11) : 0,
    });
  }

  return agents;
}

export const agentFixtures: readonly Agent[] = buildAgents();

/** Ibrahim Soumana's day, as laid out in S19. */
export const dailyReportFixture: AgentDailyReport = {
  agent: agentFixtures[0],
  date: daysBefore(0),
  comptes_valides: 14,
  offres_validees: 6,
  dossiers_traites: 3,
  autres_actions: 22,
  delai_moyen: "1h20",
  observations:
    "Journée productive. Les validations des comptes et des offres se sont déroulées normalement. Un dossier de visa est en attente de compléments de la part de l'employeur.",
  activites: [
    {
      id: "act-1",
      heure: "08:05",
      type: "connexion",
      libelle: "Connexion à la plateforme",
      detail: "Début de la journée de travail.",
    },
    {
      id: "act-2",
      heure: "08:30",
      type: "validation_compte",
      libelle: "Validation de compte demandeur",
      detail: "Compte de Aïssatou Moussa validé.",
    },
    {
      id: "act-3",
      heure: "09:15",
      type: "validation_compte",
      libelle: "Validation de compte demandeur",
      detail: "Compte de Salamatou Bako validé.",
    },
    {
      id: "act-4",
      heure: "10:05",
      type: "validation_offre",
      libelle: "Validation d'offre d'emploi",
      detail: "Offre : Technicien de maintenance — Société Minière du Niger.",
    },
    {
      id: "act-5",
      heure: "11:40",
      type: "traitement_visa",
      libelle: "Traitement de dossier de visa",
      detail: "Dossier VT-2026-00038 — pièces vérifiées et transmises.",
    },
    {
      id: "act-6",
      heure: "14:20",
      type: "validation_offre",
      libelle: "Validation d'offre d'emploi",
      detail: "Offre : Agent d'entrepôt — Sahel Logistique.",
    },
    {
      id: "act-7",
      heure: "15:30",
      type: "traitement_visa",
      libelle: "Traitement de dossier de visa",
      detail: "Dossier VT-2026-00042 — compléments demandés.",
    },
    {
      id: "act-8",
      heure: "17:12",
      type: "deconnexion",
      libelle: "Déconnexion de la plateforme",
      detail: "Fin de la journée de travail.",
    },
  ],
};

/** Hourly action counts for the S18 activity chart. */
export const hourlyActivityFixture = [
  { heure: "08h", actions: 18 },
  { heure: "09h", actions: 26 },
  { heure: "10h", actions: 31 },
  { heure: "11h", actions: 24 },
  { heure: "12h", actions: 9 },
  { heure: "13h", actions: 12 },
  { heure: "14h", actions: 28 },
  { heure: "15h", actions: 42 },
  { heure: "16h", actions: 33 },
  { heure: "17h", actions: 23 },
];

const AUDIT_ACTIONS = [
  { action: "Validation de compte", module: "Identité", criticite: "moyenne" },
  { action: "Mise à jour du dossier", module: "Visas", criticite: "moyenne" },
  { action: "Modification de rôle", module: "Administration", criticite: "elevee" },
  { action: "Paramètres du matching", module: "Administration", criticite: "elevee" },
  { action: "Création d'offre", module: "Emploi", criticite: "faible" },
  { action: "Modification de profil", module: "Emploi", criticite: "faible" },
  { action: "Téléversement de document", module: "Visas", criticite: "faible" },
  { action: "Avis ministériel", module: "Visas", criticite: "moyenne" },
  { action: "Désactivation de compte", module: "Administration", criticite: "elevee" },
  { action: "Consultation de dossier", module: "Emploi", criticite: "faible" },
] as const;

function buildAuditLog(): AuditEntry[] {
  const rng = createRng(12_480);
  const entries: AuditEntry[] = [];

  for (let index = 0; index < 160; index += 1) {
    const template = pick(rng, AUDIT_ACTIONS);
    const agent = pick(rng, agentFixtures);
    const failed = chance(rng, 0.08);

    entries.push({
      id: `aud-${index}`,
      date: daysBefore(int(rng, 0, 25)),
      utilisateur: `${agent.prenom} ${agent.nom}`,
      role: agent.role,
      action: template.action,
      module: template.module,
      entite:
        template.module === "Visas"
          ? `VT-2026-000${int(rng, 30, 45)}`
          : `ANPE-NE-2026-000${int(rng, 100, 999)}`,
      adresse_ip: `102.${int(rng, 1, 254)}.${int(rng, 1, 254)}.${int(rng, 1, 254)}`,
      resultat: failed ? "echec" : "succes",
      criticite: template.criticite,
      changements:
        template.criticite === "elevee"
          ? [
              {
                champ: "Pondération compétences",
                avant: "35 %",
                apres: "40 %",
              },
            ]
          : null,
    });
  }

  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export const auditFixtures: readonly AuditEntry[] = buildAuditLog();

/** Activity timeline shape reused by the agent report screen. */
export type { AgentActivity };
