import { Poppins, Cairo } from "next/font/google";

/**
 * Brand fonts. Poppins for Latin scripts (EN/FR), Cairo for Arabic.
 * Both are sturdier than the previous Manrope / Noto Sans Arabic at body sizes.
 */
export const brand = Poppins({
  subsets: ["latin", "latin-ext"],
  variable: "--font-brand",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const arabic = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const bodyFontClassName = `${brand.variable} ${arabic.variable} min-h-screen antialiased rtl:font-[family-name:var(--font-arabic)]`;
