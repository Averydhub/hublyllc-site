import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hublyllc.com"),
  title: "Avery Hubert | Understand What You Cannot Explain",
  description:
    "I break down manipulation, mixed signals, and toxic patterns so you can stop overthinking and start seeing clearly. Trusted by 100,000+ people.",
  keywords: [
    "Avery Hubert",
    "relationships",
    "manipulation awareness",
    "red flags",
    "toxic patterns",
    "emotional clarity",
    "Converso",
  ],
  authors: [{ name: "Avery Hubert" }],
  openGraph: {
    type: "website",
    url: "https://hublyllc.com",
    title: "Avery Hubert | Understand What You Cannot Explain",
    description:
      "I break down manipulation, mixed signals, and toxic patterns so you can stop overthinking and start seeing clearly.",
    siteName: "Avery Hubert",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avery Hubert | Understand What You Cannot Explain",
    description:
      "I break down manipulation, mixed signals, and toxic patterns so you can stop overthinking and start seeing clearly.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://hublyllc.com",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Avery Hubert",
  url: "https://hublyllc.com",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
