import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ApertureCursor } from "@/components/ui/ApertureCursor";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

const editorial = Cormorant_Garamond({ variable: "--font-editorial", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const sans = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: "Ronojoy Das — Graphic Designer & Photographer",
  description: "Selected poster, campaign and identity work by Ronojoy Das, an independent graphic designer and photographer in Kolkata.",
  openGraph: {
    title: "Ronojoy Das — Graphic Designer & Photographer",
    description: "Images with a point of view.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={editorial.variable + " " + sans.variable + " " + mono.variable}>
      <body>
        <div className="canvas-sheet" aria-hidden="true" />
        <SmoothScroll>{children}</SmoothScroll>
        <ApertureCursor />
      </body>
    </html>
  );
}
