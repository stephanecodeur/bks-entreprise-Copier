
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { LanguageProvider } from "../components/LanguageProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BKS ENTREPRISE — Votre partenaire de confiance",
  description:
    "Entreprise multiservices à Abidjan : immobilier, automobile, recrutement, services graphiques et bureautique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
  <body>
    <LanguageProvider>
      <Header />
      {children}
      <Footer />
    </LanguageProvider>
  </body>
</html>
  );
}
