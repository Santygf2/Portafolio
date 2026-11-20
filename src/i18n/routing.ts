import { defineRouting } from "next-intl/routing";

/**
 * Single source of truth for locale routing.
 *
 * `localePrefix: "always"` keeps `/es` and `/en` explicit so that canonical
 * URLs, `hreflang` and the language switcher stay predictable.
 * `localeDetection` is disabled on purpose: the site always starts in Spanish,
 * as requested, instead of following the browser's Accept-Language header.
 */
export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "always",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
