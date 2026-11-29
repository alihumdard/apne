import { getRequestConfig } from "next-intl/server";

/**
 * Single-locale setup: the UI is French only for Version 1.
 *
 * There is no locale routing (no /fr prefix) and therefore no proxy/middleware.
 * Adding a second locale later means reading it here from a cookie or header.
 */
export const locale = "fr" as const;

export default getRequestConfig(async () => ({
  locale,
  messages: (await import(`../../messages/${locale}.json`)).default,
}));
