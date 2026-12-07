import localFont from "next/font/local";

export const inter = localFont({
  src: "../public/fonts/Inter-Variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

export const leagueGothic = localFont({
  src: "../public/fonts/LeagueGothic-Regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-league-gothic",
  display: "swap",
});

export const manrope = localFont({
  src: "../public/fonts/Manrope-Variable.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-manrope",
  display: "swap",
});

export const syneLogo = localFont({
  src: "../public/fonts/Syne-Variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-logo-face",
  display: "swap",
});
