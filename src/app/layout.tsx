import type { Metadata } from "next";
import { Orbitron, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://graphonyx.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Graphonyx — Advanced Graphene & Carbon Nano-Onion Materials",
    template: "%s | Graphonyx",
  },
  description:
    "Graphonyx manufactures research-grade graphene, carbon nano-onions, and functionalized carbon materials for industrial and academic applications.",
  keywords: [
    "graphene",
    "carbon nano onions",
    "CNO",
    "graphene oxide",
    "nanomaterials",
    "industrial graphene",
    "research materials",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Graphonyx — Advanced Graphene & CNO Materials",
    description:
      "High-purity graphene and carbon nano-onion materials for industry and research.",
    siteName: "Graphonyx",
  },
  twitter: {
    card: "summary_large_image",
    title: "Graphonyx — Advanced Graphene & CNO Materials",
    description:
      "High-purity graphene and carbon nano-onion materials for industry and research.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
