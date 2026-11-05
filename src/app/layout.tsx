import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import Navbar from "@/components/navbar";
import SiteFooter from "@/components/site-footer";
import Reveal from "@/components/reveal";
import { siteConfig } from "@/data/portfolio";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Edwin Odhiambo — Design engineer & product builder";
const description =
  "Independent design engineer in Nairobi building considered websites, booking platforms, and internal systems for real businesses. Selected work includes Flevie's Beauty, Matatu OS, and Adhis Beauty Inn.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s — Edwin Odhiambo",
  },
  description,
  keywords: [
    "Edwin Odhiambo",
    "design engineer Nairobi",
    "Next.js developer Kenya",
    "product designer",
    "booking platform",
    "Flevie's Beauty",
    "Matatu OS",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_KE",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  url: "https://edwinodhiambo.com",
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  knowsAbout: [
    "Product design",
    "Design engineering",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <SiteFooter />
        <Reveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
