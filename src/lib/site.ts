/**
 * Absolute site URL used by canonical URLs, hreflang, sitemap, robots and
 * structured data. Set NEXT_PUBLIC_SITE_URL in production; on Vercel we can
 * fall back to the generated production domain.
 */
export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configured) {
    const normalized = /^https?:\/\//i.test(configured)
      ? configured
      : `https://${configured}`;

    try {
      return new URL(normalized).origin;
    } catch {
      // An invalid value must not break the build; use the next fallback.
    }
  }

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ??
    process.env.VERCEL_URL?.trim();

  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}
