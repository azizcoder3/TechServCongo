import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "TechServ Congo | Excellence en Ingénierie & Services Techniques",
    template: "%s | TechServ Congo"
  },
  description: "Leader de l'ingénierie en Congo-Brazzaville : Maintenance industrielle, Électricité, Climatisation, Génie Civil et Informatique Industrielle. 15 ans d'expertise au service du développement.",
  keywords: ["ingénierie Congo-Brazzaville", "maintenance industrielle Congo", "électricité Brazzaville", "climatisation Brazzaville", "génie civil Congo", "TechServ Congo"],
  authors: [{ name: "TechServ Congo" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://techservcongo.cd",
    siteName: "TechServ Congo",
    title: "TechServ Congo | Excellence en Ingénierie & Services Techniques",
    description: "Solutions industrielles intégrées pour les secteurs de l'énergie, du bâtiment et des infrastructures en Congo-Brazzaville.",
    images: [{ url: "/og-image.jpg" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "TechServ Congo | Excellence en Ingénierie",
    description: "Expertise technique et solutions industrielles sur mesure en Congo-Brazzaville.",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${montserrat.variable} scroll-smooth`}>
      <body className="bg-surface font-inter text-on-surface antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
