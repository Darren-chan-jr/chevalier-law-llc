import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/600.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_DESCRIPTION =
  "Chevalier Law LLC is a Singapore boutique law firm advising on corporate, capital markets, commercial litigation, international arbitration and corporate real estate.";

export const metadata: Metadata = {
  // TODO: replace with the production domain once the site goes live
  metadataBase: new URL("https://chevalierlawllc.com"),
  title: {
    default: "Chevalier Law LLC | Singapore Law Firm",
    template: "%s | Chevalier Law LLC",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Chevalier Law LLC",
    title: "Chevalier Law LLC | Singapore Law Firm",
    description: SITE_DESCRIPTION,
    images: [{ url: "/hero.webp", width: 1680, height: 1116, alt: "Chevalier Law LLC" }],
    locale: "en_SG",
  },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#11273C",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-SG">
      <body className="flex min-h-screen flex-col bg-white">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
