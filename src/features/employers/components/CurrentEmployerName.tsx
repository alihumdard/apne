"use client";

import { useCurrentEmployer } from "@/features/employers/hooks";

/**
 * The signed-in company's name, for a page heading.
 *
 * Renders nothing until the session resolves, so the heading never shows
 * another company's name while loading.
 */
export function CurrentEmployerName() {
  const { data } = useCurrentEmployer();

  return <>{data?.data.raison_sociale ?? ""}</>;
}
