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

const title = "Edwin Odhiambo — Full Stack Developer";
const description =
  "Full Stack Developer in Nairobi, Kenya. Edwin Odhiambo designs and develops maintainable digital systems, web applications and software solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s — Edwin Odhiambo",
  },
  description,
  keywords: [
    "Edwin Odhiambo",
    "full stack developer Nairobi",
    "Next.js developer Kenya",
    "software developer Kenya",
    "TypeScript",
    "React",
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
    images: [
      {
        url: "/images/edwin-hero.jpg",
        width: 800,
        height: 1067,
        alt: "Edwin Odhiambo, Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/edwin-hero.jpg"],
  },
  alternates: { canonical: "/" },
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
  url: siteConfig.url,
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  knowsAbout: [
    "Full Stack Development",
    "Product design",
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
