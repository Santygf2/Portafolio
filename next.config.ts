import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  /*
   * Cache Components + Partial Prefetching are the Next.js 16 defaults:
   * static content is prerendered and the shell is served immediately.
   */
  cacheComponents: true,
  partialPrefetching: true,
  /*
   * The root layout lives in the dynamic `[locale]` segment, so Next.js cannot
   * compose a global 404 from it. `global-not-found.tsx` handles every URL that
   * matches no route at all (e.g. `/fr`, `/foo.bar`).
   */
  experimental: {
    globalNotFound: true,
  },
  /*
   * Tailwind CSS v4 runs through Turbopack directly. There is no
   * tailwind.config.ts: design tokens live in src/app/globals.css.
   */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
