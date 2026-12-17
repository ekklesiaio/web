import { Figtree, Newsreader } from "next/font/google";

export const fontSans = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

/**
 * Headings and the "EkklesiaIO" wordmark (`font-logo`, SemiBold 600). Loaded as the
 * variable font (no `weight` list), so every weight and the optical-size axis render.
 */
export const fontDisplay = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

