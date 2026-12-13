import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { DemoBanner } from "@/components/site/demo-banner";

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  variable: "--font-jakarta",
  weight: "400 700",
  display: "swap",
});

const newsreader = localFont({
  src: [
    { path: "./fonts/Newsreader.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/Newsreader-Italic.woff2", weight: "400 500", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TRUSTTRIP — Explore the reality before you go",
    template: "%s · TRUSTTRIP",
  },
  description:
    "Independent, dated visitor evidence for stays around Tashkent, Uzbekistan. Search stays, compare advertised photos with recent visits, and read facility-level reports.",
  keywords: [
    "Uzbekistan travel",
    "Charvak",
    "Chimgan",
    "Beldersay",
    "destination reviews",
    "hotel evidence",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <DemoBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
