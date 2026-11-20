import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { routing } from "./routing";

import en from "../../messages/en.json";
import es from "../../messages/es.json";

/**
 * Static imports keep messages typed and let the bundler tree-shake them.
 * When a new locale is added to `routing.ts`, add its messages here too.
 */
const messages = { en, es } as const;

export default getRequestConfig(async ({ locale }) => {
  // Next.js 16 exposes the `[locale]` root parameter through next/root-params.
  const candidate = locale ?? (await rootParams.locale());

  if (!hasLocale(routing.locales, candidate)) {
    notFound();
  }

  return {
    locale: candidate,
    messages: messages[candidate],
    // Colombia does not observe daylight saving time; dates render consistently.
    timeZone: "America/Bogota",
  };
});
