import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Locale negotiation and `/` -> `/es` redirect.
 * In Next.js 16 this file replaces the former `middleware.ts` convention.
 */
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next.js internals and static files.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
