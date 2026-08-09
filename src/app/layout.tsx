import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";

import { JsonLd } from "@/components/common/json-ld";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { FARM_NAME } from "@/data/farm";
import { localBusinessJsonLd, organizationJsonLd } from "@/lib/structured-data";

import "./globals.css";

const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `Fresh Organic Dragon Fruit, Grown on Our Farm | ${FARM_NAME}`,
    template: `%s · ${FARM_NAME}`,
  },
  description: siteConfig.description,
  applicationName: FARM_NAME,
  keywords: [
    "dragon fruit",
    "organic dragon fruit",
    "dragon fruit farm",
    "fresh dragon fruit",
    "buy dragon fruit online",
    "dragon fruit farm visit",
    "bulk dragon fruit supplier",
  ],
  authors: [{ name: FARM_NAME }],
  creator: FARM_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: FARM_NAME,
    title: `Fresh Organic Dragon Fruit, Grown on Our Farm | ${FARM_NAME}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Fresh Organic Dragon Fruit | ${FARM_NAME}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: "/favicon.ico" },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#faf6ee",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusiness = localBusinessJsonLd();

  return (
    <html lang="en" className={`${display.variable} ${sans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100"
        >
          Skip to content
        </a>

        <SiteHeader />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter />

        {/* Reserves room for the mobile action bar so it never covers content. */}
        <div aria-hidden className="h-16 lg:hidden" />
        <FloatingActions />

        <JsonLd data={organizationJsonLd()} />
        {localBusiness ? <JsonLd data={localBusiness} /> : null}
      </body>
    </html>
  );
}
