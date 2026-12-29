import { apiDownload } from "@/lib/api/client";

/**
 * The statistical exports of §12 — "Tous les indicateurs peuvent être
 * exportés en Excel et en PDF."
 *
 * The server builds these, not the browser: it holds the whole dataset,
 * applies §5.2's regional scope, and leaves out the job seekers' personal
 * details that §13 forbids exporting. A file assembled in the page could
 * only ever carry the figures already on screen.
 */
export const EXPORT_SETS = [
  "statistiques",
  "offres",
  "demandeurs",
  "visas",
  "supervision",
] as const;

export type ExportSet = (typeof EXPORT_SETS)[number];
export type ExportFormat = "csv" | "pdf";

const ACCEPT: Record<ExportFormat, string> = {
  csv: "text/csv",
  pdf: "application/pdf",
};

export const exportService = {
  /**
   * Downloads one set in one format.
   *
   * `regionCode` is a request, not a guarantee: a regional user always gets
   * their own region, whatever they ask for.
   */
  download: (set: ExportSet, format: ExportFormat, regionCode?: string) => {
    const query = new URLSearchParams({ format });

    if (regionCode) {
      query.set("filter[region_code]", regionCode);
    }

    const stamp = new Date().toISOString().slice(0, 10);

    return apiDownload(
      `/exports/${set}?${query.toString()}`,
      `anpe-${set}-${stamp}.${format}`,
      ACCEPT[format],
    );
  },
};
