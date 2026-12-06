import { apiDownload, apiGet } from "@/lib/api/client";
import type { Resource } from "@/lib/api/types";

/** One of the four templates (T1–T4) the agency has issued. */
export type GeneratedDocument = {
  id: string;
  type: "accuse_reception" | "autorisation_visa" | "notification_rejet" | "carte_anpe";
  reference: string;
  genere_at: string;
  qr_token: string;
};

/** `/documents` endpoints. */
export const documentsService = {
  list: () => apiGet<Resource<GeneratedDocument[]>>("/documents"),

  /**
   * Fetches the PDF and hands it to the browser to save.
   *
   * The reference carries slashes, so it is encoded as one path segment.
   */
  download: (reference: string) =>
    apiDownload(
      `/documents/${encodeURIComponent(reference)}/fichier`,
      `${reference.replace(/\//g, "-")}.pdf`,
    ),
};
