import localFont from "next/font/local";

export const anybody = localFont({
  src: "../fonts/Anybody-Variable.woff2",
  weight: "100 900",
  variable: "--font-anybody",
  display: "swap",
  // Next would match the normal width, but headings run wide. See "Display Fallback" in tokens.css
  adjustFontFallback: false,
});

export const inter = localFont({
  src: "../fonts/Inter-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
