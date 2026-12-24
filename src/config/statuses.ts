/**
 * Every status in the platform, mapped to a badge tone and an i18n key.
 *
 * Design system tones (mockups, Part 1 §2):
 *   success = Validé / Actif / Approuvé
 *   pending = En attente / En cours
 *   danger  = Rejeté / Expiré
 *   info    = En étude
 *   muted   = Hors ligne / Désactivé
 *
 * `Brouillon` and `Archivée` are not covered by the five specified tones; they
 * are mapped to `muted` pending ANPE confirmation.
 */

export const STATUS_TONES = [
  "success",
  "pending",
  "danger",
  "info",
  "muted",
] as const;
export type StatusTone = (typeof STATUS_TONES)[number];

/** Tailwind token classes per tone. No hex anywhere — see globals.css. */
export const TONE_CLASSES: Record<StatusTone, string> = {
  success: "bg-status-success-subtle text-status-success",
  pending: "bg-status-pending-subtle text-status-pending",
  danger: "bg-status-danger-subtle text-status-danger",
  info: "bg-status-info-subtle text-status-info",
  muted: "bg-status-muted-subtle text-muted-foreground",
};

type StatusMeta = { tone: StatusTone; labelKey: string };

/** Job offer lifecycle — architecture doc §9.1. */
/**
 * Offer lifecycle — architecture doc §9.1, plus the refusal.
 *
 * Six statuses are specified: brouillon, en attente, publiee,
 * suspendue, cloturee, archivee. "rejetee" is the seventh state an
 * offer can be left in, by a conseiller who refuses it.
 *
 * The API had been validating only five of these, so suspending or
 * closing an offer was refused; both are now accepted.
 */
export const OFFER_STATUSES = [
  "brouillon",
  "en_attente",
  "publiee",
  "suspendue",
  "cloturee",
  "rejetee",
  "archivee",
] as const;
export type OfferStatus = (typeof OFFER_STATUSES)[number];

export const OFFER_STATUS_META: Record<OfferStatus, StatusMeta> = {
  brouillon: { tone: "muted", labelKey: "status.offer.brouillon" },
  en_attente: { tone: "pending", labelKey: "status.offer.en_attente" },
  publiee: { tone: "success", labelKey: "status.offer.publiee" },
  suspendue: { tone: "pending", labelKey: "status.offer.suspendue" },
  cloturee: { tone: "muted", labelKey: "status.offer.cloturee" },
  rejetee: { tone: "danger", labelKey: "status.offer.rejetee" },
  archivee: { tone: "muted", labelKey: "status.offer.archivee" },
};

/** Application lifecycle — architecture doc §9.2. */
export const APPLICATION_STATUSES = [
  "recue",
  "preselectionnee",
  "entretien",
  "retenue",
  "rejetee",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const APPLICATION_STATUS_META: Record<ApplicationStatus, StatusMeta> = {
  recue: { tone: "info", labelKey: "status.application.recue" },
  preselectionnee: {
    tone: "info",
    labelKey: "status.application.preselectionnee",
  },
  entretien: { tone: "pending", labelKey: "status.application.entretien" },
  retenue: { tone: "success", labelKey: "status.application.retenue" },
  rejetee: { tone: "danger", labelKey: "status.application.rejetee" },
};

/** Account validation — architecture doc §6.1. */
export const ACCOUNT_STATUSES = [
  "en_attente",
  "valide",
  "rejete",
  "desactive",
] as const;
export type AccountStatus = (typeof ACCOUNT_STATUSES)[number];

export const ACCOUNT_STATUS_META: Record<AccountStatus, StatusMeta> = {
  en_attente: { tone: "pending", labelKey: "status.account.en_attente" },
  valide: { tone: "success", labelKey: "status.account.valide" },
  rejete: { tone: "danger", labelKey: "status.account.rejete" },
  desactive: { tone: "muted", labelKey: "status.account.desactive" },
};

/** ANPE card — QR only in Version 1, no NFC. */
export const CARD_STATUSES = ["active", "suspendue", "revoquee"] as const;
export type CardStatus = (typeof CARD_STATUSES)[number];

export const CARD_STATUS_META: Record<CardStatus, StatusMeta> = {
  active: { tone: "success", labelKey: "status.card.active" },
  suspendue: { tone: "pending", labelKey: "status.card.suspendue" },
  revoquee: { tone: "danger", labelKey: "status.card.revoquee" },
};

/** Work-visa file state. */
export const VISA_STATUSES = [
  "en_cours",
  // The API's own word. It read "approuve" here, which matched nothing
  // the server sends, so a granted file showed an empty badge.
  "accorde",
  "rejete",
  "complements_requis",
] as const;
export type VisaStatus = (typeof VISA_STATUSES)[number];

export const VISA_STATUS_META: Record<VisaStatus, StatusMeta> = {
  en_cours: { tone: "pending", labelKey: "status.visa.en_cours" },
  accorde: { tone: "success", labelKey: "status.visa.accorde" },
  rejete: { tone: "danger", labelKey: "status.visa.rejete" },
  complements_requis: {
    tone: "info",
    labelKey: "status.visa.complements_requis",
  },
};

/** Agent presence — supervision screens S18/S19. */
export const AGENT_STATUSES = ["en_ligne", "inactif", "hors_ligne"] as const;
export type AgentStatus = (typeof AGENT_STATUSES)[number];

export const AGENT_STATUS_META: Record<AgentStatus, StatusMeta> = {
  en_ligne: { tone: "success", labelKey: "status.agent.en_ligne" },
  inactif: { tone: "pending", labelKey: "status.agent.inactif" },
  hors_ligne: { tone: "muted", labelKey: "status.agent.hors_ligne" },
};

/** Document verification — S09, S15. */
export const DOCUMENT_STATUSES = [
  "verifie",
  "en_attente",
  "rejete",
  "a_fournir",
  // A visa piece is "deposee" when filed and "valide" once an agent has
  // ruled on it (§9.5, step 2). A seeker's own document uses the pair
  // above; both kinds are drawn by the same badge.
  "depose",
  "valide",
] as const;
export type DocumentStatus = (typeof DOCUMENT_STATUSES)[number];

export const DOCUMENT_STATUS_META: Record<DocumentStatus, StatusMeta> = {
  verifie: { tone: "success", labelKey: "status.document.verifie" },
  en_attente: { tone: "pending", labelKey: "status.document.en_attente" },
  rejete: { tone: "danger", labelKey: "status.document.rejete" },
  a_fournir: { tone: "muted", labelKey: "status.document.a_fournir" },
  depose: { tone: "pending", labelKey: "status.document.depose" },
  valide: { tone: "success", labelKey: "status.document.valide" },
};
