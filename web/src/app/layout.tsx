import type { Metadata } from "next";
import { Bebas_Neue, Inter, Montserrat } from "next/font/google";
import "./globals.css";

// Display face: closest free match to the SALT wordmark (see brief §3.3).
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Slogan face: closest free match to the "Happy Salting" lettering.
const montserrat = Montserrat({ weight: "800", subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "SALT — Sliders since 2014",
  description:
    "SALT started in an Airstream on Dubai's Kite Beach in 2014. Burger sliders, done simply and greatly, across the UAE, KSA and Qatar.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${bebas.variable} ${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
