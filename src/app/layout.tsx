import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edwin Odhiambo — Web Developer & Product Builder",
  description:
    "I build thoughtful websites and digital systems that help real businesses do better work. Independent web developer based in Kenya.",
  keywords: [
    "Edwin Odhiambo",
    "web developer Kenya",
    "Next.js developer",
    "React developer",
    "business software",
  ],
  authors: [{ name: "Edwin Odhiambo" }],
  creator: "Edwin Odhiambo",
  publisher: "Edwin Odhiambo",
  openGraph: {
    title: "Edwin Odhiambo — Web Developer & Product Builder",
    description:
      "Thoughtful websites and digital systems for people doing meaningful work.",
    type: "website",
    locale: "en_KE",
    siteName: "Edwin Odhiambo",
  },
  twitter: {
    card: "summary",
    title: "Edwin Odhiambo — Web Developer & Product Builder",
    description:
      "Thoughtful websites and digital systems for people doing meaningful work.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
