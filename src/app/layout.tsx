import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Glass Corporation | Commercial Glass Contractor — Norfolk, VA",
    template: "%s | Glass Corporation",
  },
  description:
    "Commercial glass contractor serving Virginia and North Carolina for over 60 years. Storefronts, curtain walls, glass walls, and mirror installations for general contractors, developers, and building owners.",
  keywords: [
    "commercial glass contractor",
    "curtain wall installation",
    "storefront glass",
    "glass walls",
    "mirror installation",
    "Norfolk VA glass contractor",
    "Hampton Roads glass",
    "Virginia North Carolina glass",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://glasscorporation.com",
    siteName: "Glass Corporation",
    title: "Glass Corporation | Commercial Glass Contractor",
    description:
      "60+ years of commercial glass excellence in Virginia and North Carolina. Storefronts, curtain walls, glass walls, and mirrors.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glass Corporation | Commercial Glass Contractor",
    description:
      "60+ years of commercial glass excellence in Virginia and North Carolina.",
  },
  metadataBase: new URL("https://glasscorporation.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body style={{ overflow: "hidden auto" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
