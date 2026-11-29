import { getTranslations } from "next-intl/server";

/**
 * Lets keyboard users jump past the navigation straight to the page content.
 *
 * Hidden until focused, then pinned to the top-left. Every layout renders a
 * <main id="contenu">, which is the target.
 */
export async function SkipLink() {
  const t = await getTranslations("common");

  return (
    <a
      href="#contenu"
      className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100]"
    >
      {t("skipToContent")}
    </a>
  );
}
