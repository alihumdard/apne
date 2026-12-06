import type { RegionCode } from "@/config/roles";
import type { CardStatus } from "@/config/statuses";

/** ANPE card — architecture doc §9.4. QR only in Version 1; no NFC. */
export type AnpeCard = {
  /** Public identifier, e.g. ANPE-NE-2026-000123. */
  id: string;
  demandeur_id: string;
  nom: string;
  prenom: string;
  nin: string;
  region_code: RegionCode;
  statut: CardStatus;
  date_emission: string;
  date_expiration: string;
  /** Signed token carried by the QR code. */
  qr_token: string;
  /** Reason shown when a card is suspended or revoked. */
  motif: string | null;
};

/**
 * Public verification payload.
 *
 * Deliberately minimal: the verification page must confirm validity without
 * exposing personal data, so no NIN, no date of birth, no contact details.
 */
export type CardVerification =
  | {
      found: true;
      kind?: "card";
      numero: string;
      /** First name plus the initial of the surname, e.g. "Amina I." */
      titulaire: string;
      statut: CardStatus;
      date_expiration: string;
      region: string;
      motif: string | null;
    }
  // The other three templates verify as documents: what the paper is,
  // never who it concerns.
  | {
      found: true;
      kind: "document";
      type: string;
      reference: string;
      date: string;
    }
  | { found: false; numero: string };
