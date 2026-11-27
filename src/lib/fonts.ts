import { Inter, JetBrains_Mono, Sora } from "next/font/google";

/**
 * Font loaders shared by the locale layout and the global 404 page.
 * Keeping them in one module prevents the two entry points from drifting.
 */
export const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-sora",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = [
  sora.variable,
  inter.variable,
  jetBrainsMono.variable,
].join(" ");
