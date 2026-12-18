import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /**
   * Cache Components stays on for the public zone, where prerendering serves
   * the "pages under 3s on 3G/4G" requirement. The authenticated zone renders
   * client-side, so it carries no prerender obligation.
   */
  cacheComponents: true,
  experimental: {
    /**
     * The private zone is client-rendered and carries no prerender
     * obligation, so validating every one of its segments only raises
     * an Instant Insight badge over the corner of each screen. Scoped
     * to the segments that ask for it by exporting `instant`, which is
     * where the public zone's prerendering is actually worth checking.
     */
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
