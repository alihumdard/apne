/**
 * Public identifier formats — architecture doc §7.3.
 * These are deliberately separate from internal database keys.
 */

const pad = (value: number, length: number) =>
  String(value).padStart(length, "0");

/** ANPE-NE-2026-000123 */
export const formatAnpeId = (year: number, sequence: number) =>
  `ANPE-NE-${year}-${pad(sequence, 6)}`;

/** VT-2026-00042 */
export const formatVisaId = (year: number, sequence: number) =>
  `VT-${year}-${pad(sequence, 5)}`;

/** OE-2026-00315 */
export const formatOfferId = (year: number, sequence: number) =>
  `OE-${year}-${pad(sequence, 5)}`;

/** AT-2026-000042 — work authorisation (template T2). */
export const formatAuthorisationId = (year: number, sequence: number) =>
  `AT-${year}-${pad(sequence, 6)}`;

/** EMP-NE-2026-000045 — employer account. */
export const formatEmployerId = (year: number, sequence: number) =>
  `EMP-NE-${year}-${pad(sequence, 6)}`;

/**
 * Staff activation code, e.g. K7P2-QX9M. Single use, 7 days.
 * Ambiguous characters (I, O, 0, 1) are excluded for codes read aloud or
 * printed and retyped.
 */
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function formatActivationCode(randomInt: (max: number) => number) {
  const block = () =>
    Array.from({ length: 4 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join("");
  return `${block()}-${block()}`;
}

export const ANPE_ID_PATTERN = /^ANPE-NE-\d{4}-\d{6}$/;
export const VISA_ID_PATTERN = /^VT-\d{4}-\d{5}$/;
export const OFFER_ID_PATTERN = /^OE-\d{4}-\d{5}$/;
