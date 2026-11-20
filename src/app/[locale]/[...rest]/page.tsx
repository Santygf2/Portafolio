import { notFound } from "next/navigation";

/**
 * Any unknown path inside a locale falls through here so that the localized
 * `not-found.tsx` is rendered instead of the default Next.js 404.
 */
export default function CatchAllPage() {
  notFound();
}
