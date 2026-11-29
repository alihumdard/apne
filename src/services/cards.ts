import { apiGet } from "@/lib/api/client";
import type { Resource } from "@/lib/api/types";
import type { CardVerification } from "@/types/cards";

/** `/cards` and the public `/verify` endpoint. */
export const cardsService = {
  /** Public: no authentication, no personal data in the response. */
  verify: (identifier: string) =>
    apiGet<Resource<CardVerification>>(
      `/verify/${encodeURIComponent(identifier)}`,
    ),
};
