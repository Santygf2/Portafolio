import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale negotiation and `/` -> `/es` redirect.
 * In Next.js 16 this file replaces the former `middleware.ts` convention.
 */
export default createMiddleware(routing);

export const config = {
  /*
   * Skip API routes, Next.js internals and static files. File extensions are
   * listed explicitly instead of excluding every dotted path: a URL such as
   * `/foo.bar` must still reach the locale middleware, otherwise it is matched
   * by `[locale]` and falls into an empty error shell instead of the 404 page.
   */
  matcher:
    "/((?!api|trpc|_next|_vercel|.*\\.(?:svg|png|jpe?g|gif|webp|avif|ico|css|js|txt|xml|json|webmanifest|woff2?|ttf|map)$).*)",
};
