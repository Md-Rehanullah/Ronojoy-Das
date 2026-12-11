import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ApertureCursor } from "@/components/ui/ApertureCursor";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { openGraphImage, siteDescription, siteTitle, siteUrl } from "@/lib/siteSeo";

const editorial = Cormorant_Garamond({ variable: "--font-editorial", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const sans = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Ronojoy Das Portfolio",
  icons: { icon: `${siteUrl}favicon.png`, apple: `${siteUrl}favicon.png` },
  authors: [{ name: "Ronojoy Das", url: siteUrl }],
  creator: "Ronojoy Das",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Ronojoy Das",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: openGraphImage, width: 1200, height: 630, alt: "Ronojoy Das, graphic designer and photographer in Kolkata" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [openGraphImage],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}#website`, url: siteUrl, name: "Ronojoy Das", description: siteDescription, inLanguage: "en-IN", publisher: { "@id": `${siteUrl}#person` } },
    { "@type": "Person", "@id": `${siteUrl}#person`, name: "Ronojoy Das", alternateName: "@dr.design0901", url: siteUrl, image: `${siteUrl}public/artwork/ronojoy-portrait.jpg`, jobTitle: "Graphic designer and photographer", description: "Independent graphic designer and photographer based in Kolkata, India.", address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" }, knowsAbout: ["Graphic design", "Poster design", "Brand identity", "Social media design", "Print design", "Photography"], sameAs: ["https://www.instagram.com/dr.design0901/", "https://ronojoy-photography.netlify.app/"] },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={editorial.variable + " " + sans.variable + " " + mono.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <div className="canvas-sheet" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
        <ApertureCursor />
      </body>
    </html>
  );
}
