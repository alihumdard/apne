import { REGIONS } from "@/config/roles";
import { cardFixtures } from "@/mocks/fixtures/cards";
import type { CardVerification } from "@/types/cards";

/**
 * Public card verification (S03).
 *
 * Returns only what proves validity — number, first name plus surname initial,
 * status, expiry and region. No NIN, date of birth or contact details, per the
 * architecture's requirement that verification expose no personal data.
 */
export function verifyCard(identifier: string): CardVerification {
  const needle = identifier.trim().toUpperCase();

  const card = cardFixtures.find(
    (candidate) =>
      candidate.id.toUpperCase() === needle ||
      candidate.qr_token.toUpperCase() === needle,
  );

  if (!card) return { found: false, numero: identifier.trim() };

  const region = REGIONS.find((item) => item.code === card.region_code);

  return {
    found: true,
    numero: card.id,
    titulaire: `${card.prenom} ${card.nom.charAt(0)}.`,
    statut: card.statut,
    date_expiration: card.date_expiration,
    region: region?.name ?? "",
    motif: card.motif,
  };
}
