import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { profile } from "@/data/profile";
import { routing } from "@/i18n/routing";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * The `alt` export is static, which made `/es` advertise an English alt text.
 * Generating the metadata from the route params keeps the alt in the visitor's
 * language.
 */
export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Metadata",
  });

  return [
    {
      id: "default",
      alt: t("ogImageAlt"),
      size,
      contentType,
    },
  ];
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const t = await getTranslations({
    locale: currentLocale,
    namespace: "Metadata",
  });
  const tHero = await getTranslations({
    locale: currentLocale,
    namespace: "Hero",
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0F1218",
          color: "#E7E9EE",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "#7C9CFF",
            opacity: 0.18,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -120,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: "#5EEAD4",
            opacity: 0.1,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 28,
            right: 28,
            bottom: 28,
            left: 28,
            border: "1px solid #262C38",
            borderRadius: 24,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                border: "1px solid #262C38",
                background: "#161A22",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              {profile.initials}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 20,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#98A1B2",
              }}
            >
              {tHero("eyebrow")}
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 20, color: "#98A1B2" }}>
            {profile.location.city}, {profile.location.country}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            position: "relative",
            maxWidth: 1000,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 74,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              fontWeight: 700,
            }}
          >
            {profile.name}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 30,
              fontWeight: 600,
              color: "#7C9CFF",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 44,
                height: 3,
                background: "#7C9CFF",
              }}
            />
            {t("jobTitle")}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.45,
              color: "#98A1B2",
              maxWidth: 860,
            }}
          >
            {t("description")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {profile.terminal.stack.map((technology) => (
              <div
                key={technology}
                style={{
                  display: "flex",
                  border: "1px solid #262C38",
                  background: "#161A22",
                  borderRadius: 999,
                  padding: "10px 18px",
                  fontSize: 18,
                }}
              >
                {technology}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", fontSize: 18, color: "#5EEAD4" }}>
            openToWork: true
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
