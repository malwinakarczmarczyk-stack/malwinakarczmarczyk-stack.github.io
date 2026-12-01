import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Psychodietetyk online Warszawa | Malwina Kucharska",
    template: "%s | Malwina Kucharska",
  },
  description:
    "Psychodietetyk online dla kobiet z Warszawy i całej Polski. Wsparcie przy PCOS, insulinooporności, ADHD i trudnej relacji z jedzeniem — bez restrykcyjnych diet.",
  metadataBase: new URL("https://malwinakucharska.pl"),
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Malwina Kucharska — psychodietetyk online",
    title: "Psychodietetyk online Warszawa | Malwina Kucharska",
    description:
      "Psychodietetyk online dla kobiet z Warszawy i całej Polski. Wsparcie przy PCOS, insulinooporności, ADHD i trudnej relacji z jedzeniem.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
