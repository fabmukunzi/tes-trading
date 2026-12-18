import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";
import { site } from "@/data/site";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Your products, on the ground in East Africa`,
    template: `%s | ${site.name}`,
  },
  description:
    "A warehouse and product showroom in Kigali, Rwanda. The local business partner and distribution arm of Chinese manufacturers in East Africa.",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans">
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingContact />
          <RevealOnScroll />
        </Providers>
      </body>
    </html>
  );
}
