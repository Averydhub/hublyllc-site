import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hublyllc.com"),
  title: "Avery Hubert: Creator, Builder, Founder",
  description:
    "Avery Hubert is a creator, builder, and founder. Brand partnerships, content, and apps through Hubly LLC.",
  keywords: ["Avery Hubert", "Hubly LLC", "Converso", "influencer", "software", "apps"],
  authors: [{ name: "Avery Hubert" }],
  openGraph: {
    type: "website",
    url: "https://hublyllc.com",
    title: "Avery Hubert: Creator, Builder, Founder",
    description:
      "Avery Hubert is a creator, builder, and founder. Brand partnerships, content, and apps through Hubly LLC.",
    siteName: "Avery Hubert",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Hubert: Creator, Builder, Founder",
    description:
      "Avery Hubert is a creator, builder, and founder. Brand partnerships, content, and apps through Hubly LLC.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://hublyllc.com",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hubly LLC",
  url: "https://hublyllc.com",
  founder: {
    "@type": "Person",
    name: "Avery Hubert",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "avery@hublyllc.com",
    contactType: "general",
  },
  sameAs: [
    "https://instagram.com/notaveryhubert",
    "https://tiktok.com/@notaveryhubert",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
