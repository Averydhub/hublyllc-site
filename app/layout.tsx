import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hublyllc.com"),
  title: "Hubly LLC — Creator, Builder, Founder",
  description:
    "Hubly LLC is Avery Hubert's creative and software entity — home to brand partnerships, digital content, and apps built from the ground up.",
  keywords: ["Hubly LLC", "Avery Hubert", "Converso", "influencer", "software", "apps"],
  authors: [{ name: "Avery Hubert" }],
  openGraph: {
    type: "website",
    url: "https://hublyllc.com",
    title: "Hubly LLC — Creator, Builder, Founder",
    description:
      "Hubly LLC is Avery Hubert's creative and software entity — home to brand partnerships, digital content, and apps built from the ground up.",
    siteName: "Hubly LLC",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hubly LLC — Creator, Builder, Founder",
    description:
      "Hubly LLC is Avery Hubert's creative and software entity — home to brand partnerships, digital content, and apps built from the ground up.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
