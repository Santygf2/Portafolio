import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { socialLinks } from "@/data/social";
import { routing } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";

import "../globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1218" },
  ],
};

/**
 * Pre-render both locales at build time.
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const siteUrl = getSiteUrl();
  const ogLocale = locale === "es" ? "es_CO" : "en_US";
  const alternateLocale = locale === "es" ? ["en_US"] : ["es_CO"];
  const ogImage = {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: t("ogImageAlt"),
  };

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    applicationName: profile.name,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": "/es",
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale,
      alternateLocale,
      url: `/${locale}`,
      siteName: profile.name,
      title: t("title"),
      description: t("description"),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "Nav" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });
  const siteUrl = getSiteUrl();

  const knowsAbout = skillGroups
    .filter((group) => group.id !== "learning")
    .flatMap((group) => group.skills.map((skill) => skill.name))
    .filter((name, index, all) => all.indexOf(name) === index);

  const personJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    jobTitle: tMeta("jobTitle"),
    description: tMeta("description"),
    email: profile.email,
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/${locale}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location.city,
      addressCountry: "CO",
    },
    sameAs: socialLinks
      .filter((link) => link.external)
      .map((link) => link.href),
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "SENA",
    },
    knowsAbout,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/${locale}`,
    },
  }).replace(/</g, "\\u003c");

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-canvas font-sans text-fg antialiased">
        <a href="#main-content" className="skip-link">
          {t("skipToContent")}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
        <ThemeProvider>
          <MotionProvider>
            <NextIntlClientProvider messages={messages}>
              {children}
            </NextIntlClientProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
