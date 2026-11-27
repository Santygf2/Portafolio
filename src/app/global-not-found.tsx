import type { Metadata } from "next";
import Link from "next/link";

import { profile } from "@/data/profile";
import { fontVariables } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: `404 — Página no encontrada | ${profile.name}`,
  description:
    "La página que buscas no existe o cambió de lugar. The page you are looking for does not exist or has moved.",
};

/**
 * Applies the stored theme before paint. `global-not-found.tsx` bypasses the
 * locale layout, so next-themes never runs here and the page would otherwise
 * ignore the user's choice.
 */
const themeScript = `try{var t=localStorage.getItem('sg-theme');var d=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light'}catch(e){}`;

/**
 * Global 404 for URLs that match no route at all (for example `/fr` or
 * `/foo.bar`, which the locale proxy never sees). It must render the whole
 * document because no root layout wraps it.
 */
export default function GlobalNotFound() {
  return (
    <html lang="es" suppressHydrationWarning className={fontVariables}>
      <body className="min-h-dvh bg-canvas font-sans text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <main
          id="main-content"
          className="container-page flex min-h-dvh flex-col items-start justify-center gap-4 py-24"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-accent uppercase">
            404
          </p>
          <h1 className="text-3xl font-semibold">Página no encontrada</h1>
          <p className="max-w-md text-muted">
            La página que buscas no existe o cambió de lugar.
          </p>
          <p className="max-w-md text-sm text-muted">
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <Link
              href="/es"
              className="inline-flex items-center gap-2 text-accent transition-colors hover:text-fg"
            >
              ← Volver al inicio
            </Link>
            <Link
              href="/en"
              className="text-accent transition-colors hover:text-fg"
            >
              Go to the English site →
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
