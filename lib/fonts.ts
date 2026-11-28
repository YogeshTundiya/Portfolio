import localFont from "next/font/local";

// Existing portfolio font voices (preserved for Hero, Header, Works, Journey, Contact, Blog)
export const inter = localFont({
  src: "../public/fonts/Inter-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const syne = localFont({
  src: "../public/fonts/Syne-Variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-syne",
  display: "swap",
});

export const leagueGothic = localFont({
  src: "../public/fonts/LeagueGothic-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-league-gothic",
  display: "swap",
});

// Redesigned Philosophy Section two-family pairing (Manrope Display + Inter Editorial Body)
export const manrope = localFont({
  src: "../public/fonts/Manrope-Variable.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-phil-display",
  display: "swap",
});
