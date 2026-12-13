import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { DemoBanner } from "@/components/site/demo-banner";

const manrope = localFont({
  src: "./fonts/Manrope.woff2",
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = localFont({
  src: [
    { path: "./fonts/Fraunces.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Fraunces-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TRUSTTRIP — Know the reality before you go",
    template: "%s · TRUSTTRIP",
  },
  description:
    "Independent, dated visitor evidence for stays around Tashkent, Uzbekistan. Compare what venues advertise with what recent guests actually found.",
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
      className={`${manrope.variable} ${fraunces.variable} h-full antialiased`}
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
