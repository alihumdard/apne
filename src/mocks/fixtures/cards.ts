import { REGIONS } from "@/config/roles";
import type { CardStatus } from "@/config/statuses";
import { formatAnpeId } from "@/lib/ids";
import { firstNames, lastNames } from "@/mocks/fixtures/reference";
import { chance, createRng, daysAfter, daysBefore, int, pick } from "@/mocks/seed";
import type { AnpeCard } from "@/types/cards";

/**
 * 90 deterministic ANPE cards.
 *
 * The first is Amina Issa's card from the mockups, so the documented sample
 * number resolves on the verification screen.
 */
function buildCards(): AnpeCard[] {
  const rng = createRng(777_2026);
  const cards: AnpeCard[] = [];

  cards.push({
    id: formatAnpeId(2026, 123),
    demandeur_id: "ds-000123",
    nom: "Issa",
    prenom: "Amina",
    nin: "NE-1998-045678",
    region_code: "niamey",
    statut: "active",
    date_emission: daysBefore(19),
    date_expiration: daysAfter(692),
    qr_token: "tok_amina_issa_2026",
    motif: null,
  });

  // One suspended and one revoked card so all three states are demonstrable.
  cards.push({
    id: formatAnpeId(2026, 124),
    demandeur_id: "ds-000124",
    nom: "Abdou",
    prenom: "Moussa",
    nin: "NE-1995-067891",
    region_code: "maradi",
    statut: "suspendue",
    date_emission: daysBefore(60),
    date_expiration: daysAfter(640),
    qr_token: "tok_moussa_abdou_2026",
    motif: "Mise à jour du dossier en cours",
  });

  cards.push({
    id: formatAnpeId(2026, 125),
    demandeur_id: "ds-000125",
    nom: "Garba",
    prenom: "Adama",
    nin: "NE-1992-056789",
    region_code: "zinder",
    statut: "revoquee",
    date_emission: daysBefore(400),
    date_expiration: daysBefore(10),
    qr_token: "tok_adama_garba_2026",
    motif: "Carte déclarée perdue",
  });

  for (let index = 3; index < 90; index += 1) {
    const prenom = pick(rng, firstNames);
    const nom = pick(rng, lastNames);
    const statut: CardStatus = chance(rng, 0.9)
      ? "active"
      : chance(rng, 0.6)
        ? "suspendue"
        : "revoquee";

    cards.push({
      id: formatAnpeId(2026, 126 + index),
      demandeur_id: `ds-${String(126 + index).padStart(6, "0")}`,
      nom,
      prenom,
      nin: `NE-${int(rng, 1985, 2002)}-${int(rng, 100000, 999999)}`,
      region_code: pick(rng, REGIONS).code,
      statut,
      date_emission: daysBefore(int(rng, 5, 300)),
      date_expiration: daysAfter(int(rng, 30, 700)),
      qr_token: `tok_${index}_2026`,
      motif:
        statut === "active"
          ? null
          : statut === "suspendue"
            ? "Mise à jour du dossier en cours"
            : "Carte remplacée",
    });
  }

  return cards;
}

export const cardFixtures: readonly AnpeCard[] = buildCards();
