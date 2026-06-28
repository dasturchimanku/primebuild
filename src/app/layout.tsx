import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://primebuildprojects.nl"),
  title: {
    default: "PrimeBuild Projects | Premium Renovation Zoetermeer",
    template: "%s | PrimeBuild Projects",
  },
  description:
    "PrimeBuild Projects — premium renovation specialists in Zoetermeer and the Netherlands. Kitchen, bathroom, complete home renovations. 15+ years experience. Free quote.",
  keywords: [
    "renovatie Zoetermeer",
    "aannemer Zoetermeer",
    "keuken renovatie",
    "badkamer renovatie",
    "verbouwing Nederland",
    "renovation company Netherlands",
    "premium renovation",
    "PrimeBuild Projects",
  ],
  authors: [{ name: "PrimeBuild Projects" }],
  creator: "PrimeBuild Projects",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    alternateLocale: "en_GB",
    url: "https://primebuildprojects.nl",
    siteName: "PrimeBuild Projects",
    title: "PrimeBuild Projects | Premium Renovation Zoetermeer",
    description:
      "Premium renovation specialists in Zoetermeer. Kitchen, bathroom, complete renovations. 15+ years. Free quote.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "PrimeBuild Projects" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PrimeBuild Projects | Premium Renovation",
    description: "Premium renovation specialists in the Netherlands. Free quote.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: {
    canonical: "https://primebuildprojects.nl",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "PrimeBuild Projects",
  image: "https://primebuildprojects.nl/og-image.jpg",
  "@id": "https://primebuildprojects.nl",
  url: "https://primebuildprojects.nl",
  telephone: "+31645992201",
  email: "Info@primebuildprojects.nl",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Wattstraat 52",
    addressLocality: "Zoetermeer",
    postalCode: "2723RD",
    addressCountry: "NL",
  },
  geo: { "@type": "GeoCoordinates", latitude: 52.0571, longitude: 4.4944 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "16:00",
    },
  ],
  priceRange: "€€€",
  areaServed: { "@type": "Country", name: "Netherlands" },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "87" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="nl"
      className={`${dmSans.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <meta name="theme-color" content="#1A1917" />
      </head>
      <body className="min-h-screen antialiased bg-background text-foreground overflow-x-hidden">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
