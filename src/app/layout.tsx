import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { DemoSwitcher } from "@/components/demo-switcher";
import { SiteChatbot } from "@/components/site-chatbot";
import { PageMotion } from "@/components/page-motion";
import { BRAND } from "@/lib/kaeva-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name} — Contemporary Wardrobe & Considered Essentials (Concept Demo)`,
  description: BRAND.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
        <PageMotion />
        <DemoSwitcher />
        <SiteChatbot />
      </body>
    </html>
  );
}
