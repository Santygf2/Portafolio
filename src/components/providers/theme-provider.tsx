"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = {
  children: React.ReactNode;
};

/**
 * next-themes writes the theme class before paint, so there is no flash of
 * the wrong theme. Dark is the default; "system" remains selectable.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      storageKey="sg-theme"
    >
      {children}
    </NextThemesProvider>
  );
}
