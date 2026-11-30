/** A news item published by the agency. */
export type NewsCategory =
  | "agency"
  | "employment"
  | "training"
  | "partnership";

export type NewsItem = {
  id: string;
  slug: string;
  titre: string;
  chapo: string;
  categorie: NewsCategory;
  /** ISO date, parsed at the edge like every other date in the app. */
  publie_le: string;
  /** Shown first, in a wider card. */
  a_la_une: boolean;
};
