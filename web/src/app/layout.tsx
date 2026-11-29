import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { client } from "@/sanity/client";
import { footerPageSlugsQuery, siteSettingsQuery } from "@/sanity/queries";
import type { SiteSettings } from "@/sanity/types";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter, { OPTIONAL_FOOTER_PAGES } from "@/components/layout/SiteFooter";
import JsonLd from "@/components/ui/JsonLd";
import { LOCAL_AREA, SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Dog Boarding near Wisbech`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `Family-run dog boarding kennels in ${LOCAL_AREA}. Heated kennels, a secure exercise paddock and a personal touch, serving Wisbech, March and King's Lynn.`,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: SITE_NAME,
  },
};

/* Builds schema.org LocalBusiness data so search engines can show the
   address, phone number and opening hours for local searches. */
function localBusinessData(settings: SiteSettings | null) {
  const address = settings?.address?.replace(/\s+/g, " ").trim();
  const postcode = address?.match(/[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}/i)?.[0];

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: settings?.title ?? SITE_NAME,
    description: `Family-run dog boarding kennels in ${LOCAL_AREA}.`,
    url: SITE_URL,
    ...(settings?.telephone && { telephone: settings.telephone }),
    ...(settings?.email && { email: settings.email }),
    ...(address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address,
        addressLocality: "Wisbech",
        addressRegion: "Cambridgeshire",
        ...(postcode && { postalCode: postcode.toUpperCase() }),
        addressCountry: "GB",
      },
    }),
    ...(settings?.latitude &&
      settings?.longitude && {
        geo: { "@type": "GeoCoordinates", latitude: settings.latitude, longitude: settings.longitude },
      }),
    areaServed: ["Wisbech", "Elm", "March", "King's Lynn", "Outwell", "Downham Market"],
    sameAs: [settings?.facebookLink, settings?.instagramLink, settings?.twitterLink].filter(Boolean),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, footerSlugs] = await Promise.all([
    client.fetch<SiteSettings | null>(siteSettingsQuery).catch(() => null),
    client
      .fetch<string[]>(footerPageSlugsQuery, { slugs: OPTIONAL_FOOTER_PAGES.map((p) => p.slug) })
      .catch(() => []),
  ]);

  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col bg-elk-cream font-body text-elk-body"
        suppressHydrationWarning
      >
        <JsonLd data={localBusinessData(settings)} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader settings={settings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} existingPages={footerSlugs} />
      </body>
    </html>
  );
}
